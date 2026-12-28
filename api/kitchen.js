// The order desk (southery.cloud/kitchen). Every request carries the shared PIN in the
// x-kitchen-pin header; the PIN lives only in the Vercel env var KITCHEN_PIN.
//   GET  /api/kitchen?days=30&rev=N                  -> orders from the last N days (1-31), newest first,
//                                                      or { same: true } when nothing changed since rev N
//                                                      (closed: time the store was switched off, or null)
//   GET  /api/kitchen?month=2026-11                  -> every order placed in that month (India time), oldest first,
//                                                      for the Excel export
// A routine check costs one storage read (MGET of the lock counter and the change counter),
// which keeps a desk left open all day well inside Upstash's free plan.
//   POST /api/kitchen { codes: [...], status?, paid?, confirmed? } -> update one or several orders
//                                                      (confirmed: the payment confirmation was sent on WhatsApp)
//                                                      (thanked: the thank-you with the second-order 15% was sent)
//                                                      (details: the order details were sent to the customer on WhatsApp)
//   POST /api/kitchen { stock: { id, on } }       -> switch a dish off (sold out) or back on; the website hides Add for it
//   POST /api/kitchen { store: { on } }           -> switch the whole store off (holiday) or back on; while off the
//                                                      website takes no orders. Normal hours still apply when on.
//   POST /api/kitchen { add: { name, phone, address, zone, items, total, note, source, paid, giveaway } }
//                                                      (giveaway: 'Nisham' or 'Vishnu', who approved a free order)
//                                                   -> an order typed in on the desk (it came straight to WhatsApp or by phone)
var L = require('./_lib');

var IST = 330 * 60000;
var SOURCES = ['whatsapp', 'phone', 'other'];

async function allowed(req) {
  var pin = process.env.KITCHEN_PIN;
  var lock = 'pinfail:' + L.ip(req);
  var got = await L.redis(['MGET', lock, L.REV]);
  var fails = Number(got[0]) || 0;
  if (fails >= 10) return { state: 'locked' };
  if (pin && L.same(req.headers['x-kitchen-pin'] || '', pin)) return { state: 'ok', rev: Number(got[1]) || 0 };
  await L.redis([['INCR', lock], ['EXPIRE', lock, 900]]);
  return { state: 'no' };
}

async function load(from, to) {
  var codes = await L.redis(['ZRANGEBYSCORE', 'orders', from, to]);
  if (!codes.length) return [];
  var raws = await L.redis(['MGET'].concat(codes.map(L.key)));
  return raws.filter(Boolean).map(function (r) { return JSON.parse(r); });
}

// Which deploy is running: a desk left open notices a new one and reloads itself
function version() { return process.env.VERCEL_GIT_COMMIT_SHA || process.env.DESK_VERSION || ''; }

// Delivered orders whose customer has only this one: `thanks` is the last moment of their second-order 15%, and the
// card offers the message that tells them. Worked out on each read, never saved.
function markThanks(orders, all, now) {
  var by = {};
  all.forEach(function (o) { var k = L.phoneKey(o.phone); if (k && L.counts(o)) (by[k] = by[k] || []).push(o); });
  orders.forEach(function (o) {
    var k = L.phoneKey(o.phone), mine = by[k] || [];
    var next = o.status === 'delivered' && mine.length === 1 && mine[0].code === o.code ? L.offerFrom(mine, now) : null;
    o.thanks = next ? next.until : null;
  });
}

var GIVERS = { Nisham: 'Nisham', Vishnu: 'Vishnu' }; // who can approve a giveaway (a free order)

async function add(b) {
  var name = L.str(b.name, 80), phone = L.str(b.phone, 20).replace(/[^\d+ ]/g, '');
  var items = (Array.isArray(b.items) ? b.items : []).slice(0, 40).map(function (i) {
    return { q: Math.max(1, Math.min(99, Math.round(L.num(i.q) || 1))), name: L.str(i.name, 80), opts: L.str(i.opts, 200), amount: L.num(i.amount) };
  }).filter(function (i) { return i.name; });
  if (!name || !items.length) return null;
  var now = Date.now(), total = L.num(b.total);
  if (total == null) total = items.reduce(function (t, i) { return t + (i.amount || 0); }, 0);
  for (var tries = 0; tries < 5; tries++) {
    var code = L.newCode(now);
    var order = {
      code: code, token: L.newToken(), at: now,
      name: name, phone: phone, address: L.str(b.address, 400), note: L.str(b.note, 300),
      zone: ['free', 'porter', 'unsure', 'pickup'].indexOf(b.zone) >= 0 ? b.zone : 'unsure',
      km: null, lat: null, lng: null, items: items, total: total,
      sent: true, status: 'new', paid: b.paid === true && !GIVERS[b.giveaway], giveaway: GIVERS[b.giveaway] || null,
      source: SOURCES.indexOf(b.source) >= 0 ? b.source : 'whatsapp', manual: true,
      log: [{ s: 'new', at: now }]
    };
    var ok = await L.redis(['SET', L.key(code), JSON.stringify(order), 'NX', 'EX', L.KEEP]);
    if (ok === 'OK') { await L.redis([['ZADD', 'orders', now, code], ['ZREMRANGEBYSCORE', 'orders', '-inf', now - L.KEEP * 1000], ['INCR', L.REV]].concat(L.indexCmds(order))); return order; }
  }
  throw new Error('no code');
}

module.exports = async function (req, res) {
  try {
    if (!L.configured() || !process.env.KITCHEN_PIN) return L.send(res, 503, { error: 'not set up' });
    var a = await allowed(req);
    if (a.state === 'locked') return L.send(res, 429, { error: 'locked' });
    if (a.state !== 'ok') return L.send(res, 401, { error: 'pin' });

    if (req.method === 'GET') {
      var q = L.query(req);
      if (/^\d{4}-\d{2}$/.test(q.month || '')) {
        var y = Number(q.month.slice(0, 4)), m = Number(q.month.slice(5)) - 1;
        if (m < 0 || m > 11) return L.send(res, 400, { error: 'month' });
        var from = Date.UTC(y, m, 1) - IST, to = Date.UTC(y, m + 1, 1) - IST - 1;
        var month = await load(from, to);
        month.sort(function (x, z) { return x.at - z.at; });
        return L.send(res, 200, { orders: month, month: q.month });
      }
      if (q.rev !== undefined && Number(q.rev) === a.rev) return L.send(res, 200, { same: true, rev: a.rev, v: version() });
      var days = Math.max(1, Math.min(31, Number(q.days) || 2));
      // The range picked on the desk covers finished orders; open ones (New, Preparing, Out for delivery) always come,
      // however old, so every device shows the same open orders and a forgotten one can't hide outside the range.
      var since = Date.now() - days * 86400000;
      var all = await load(Date.now() - L.KEEP * 1000, '+inf');
      var orders = all.filter(function (o) {
        return o.at >= since || (o.sent !== false && ['new', 'preparing', 'out'].indexOf(o.status) >= 0);
      });
      markThanks(orders, all, Date.now());
      orders.sort(function (x, z) { return z.at - x.at; });
      var closed = await L.redis(['GET', L.STORE]);
      return L.send(res, 200, { orders: orders, rev: a.rev, v: version(), closed: closed ? Number(closed) : null });
    }

    if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
    var b = await L.body(req);

    if (b.stock && typeof b.stock === 'object') {
      var id = String(b.stock.id || '');
      if (!/^[a-z0-9-]{2,60}$/.test(id) || typeof b.stock.on !== 'boolean') return L.send(res, 400, { error: 'stock' });
      var cur = await L.redis(['GET', L.STOCK]), off = cur ? JSON.parse(cur) : {};
      if (b.stock.on) delete off[id]; else if (!off[id]) off[id] = Date.now();
      await L.redis(['SET', L.STOCK, JSON.stringify(off)]);
      return L.send(res, 200, { off: off });
    }

    if (b.store && typeof b.store === 'object') {
      if (typeof b.store.on !== 'boolean') return L.send(res, 400, { error: 'store' });
      if (b.store.on) await L.redis([['DEL', L.STORE], ['INCR', L.REV]]);
      else await L.redis([['SET', L.STORE, String(Date.now()), 'NX'], ['INCR', L.REV]]); // REV: other desks pick it up on their next check
      var since2 = await L.redis(['GET', L.STORE]);
      return L.send(res, 200, { closed: since2 ? Number(since2) : null });
    }

    if (b.add && typeof b.add === 'object') {
      var made = await add(b.add);
      if (!made) return L.send(res, 400, { error: 'name and at least one dish are needed' });
      return L.send(res, 200, { orders: [made], added: true });
    }

    var list = (Array.isArray(b.codes) ? b.codes : [b.code]).filter(function (c) { return typeof c === 'string'; }).slice(0, 50);
    var status = L.STATUSES.indexOf(b.status) >= 0 ? b.status : null;
    if (!list.length || (!status && typeof b.paid !== 'boolean' && b.confirmed !== true && b.details !== true && b.thanked !== true)) return L.send(res, 400, { error: 'nothing to do' });
    var raws2 = await L.redis(['MGET'].concat(list.map(L.key)));
    var now = Date.now(), cmds = [], out = [];
    raws2.forEach(function (r, i) {
      if (!r) return;
      var o = JSON.parse(r);
      if (status && o.status !== status) { o.status = status; o.log.push({ s: status, at: now }); }
      if (typeof b.paid === 'boolean') o.paid = b.paid;
      if (b.confirmed === true) o.confirmedAt = now; // set before saving (it used to be set after, so it never stuck)
      if (b.details === true) o.detailsAt = now;
      if (b.thanked === true) o.thankedAt = now;
      cmds.push(['SET', L.key(list[i]), JSON.stringify(o), 'KEEPTTL']);
      out.push(o);
    });
    if (cmds.length) await L.redis(cmds.concat([['INCR', L.REV]]));
    for (var x = 0; x < out.length; x++) {
      var up = out[x].status === 'delivered' && L.counts(out[x]) ? await L.offerFor(out[x].phone, now) : null;
      out[x].thanks = up && up.kind === 'thanks' ? up.until : null;
    }
    return L.send(res, 200, { orders: out });
  } catch (e) {
    return L.send(res, 500, { error: 'server' });
  }
};
