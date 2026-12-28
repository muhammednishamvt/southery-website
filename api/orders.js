// Customer side of the order desk.
//   GET  /api/orders                 -> { on: true, off: { dishId: since } } when order saving is set up
//                                       (off: dishes the team switched off on the Order Desk;
//                                        closed: time the store was switched off on the desk, or null while it's on)
//   GET  /api/orders?o=CODE&t=TOKEN  -> the order's status, for the tracking page
//   POST /api/orders  { check: 'CODE' } -> is this coupon code good? { ok, pct, above, cap, until }
//   POST /api/orders  { offer: phone } -> the direct-order offer for this phone number: { kind: 'welcome'|'thanks'|null, pct, until }
//   POST /api/orders  { order }      -> save a new order (when "Send order on WhatsApp" is tapped)
//   POST /api/orders  { answer: true|false, code, token } -> the customer's "Did you send it?" answer
//   POST /api/orders  { claim: 'paid', code, token }      -> customer tapped "I've paid. Send the screenshot"
var L = require('./_lib');

var CODE = /^SO-\d{4}-[A-Z0-9]{4,6}$/, TOK = /^[a-z0-9]{16,40}$/;

function publicView(o) {
  return { code: o.code, at: o.at, status: o.status, paid: o.paid, paidOnline: !!(o.payment && o.payment.via === 'razorpay'), payClaim: o.payClaim || null, sent: o.sent, zone: o.zone,
    items: o.items, coupon: o.coupon || null, total: o.total, log: o.log };
}

module.exports = async function (req, res) {
  try {
    if (!L.configured()) return L.send(res, req.method === 'GET' ? 200 : 503, { on: false });

    if (req.method === 'GET') {
      var q = L.query(req);
      if (!q.o) {
        var st = await L.redis([['GET', L.STOCK], ['GET', L.STORE]]);
        return L.send(res, 200, { on: true, off: st[0] ? JSON.parse(st[0]) : {}, closed: st[1] ? Number(st[1]) : null, codes: !!L.privateCode(Date.now()),
          pay: !!(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) }); // pay: online payment by Razorpay is set up
      }
      if (!CODE.test(q.o) || !TOK.test(q.t || '')) return L.send(res, 404, { error: 'not found' });
      var raw = await L.redis(['GET', L.key(q.o)]);
      var o = raw && JSON.parse(raw);
      if (!o || !L.same(o.token, q.t)) return L.send(res, 404, { error: 'not found' });
      return L.send(res, 200, publicView(o));
    }

    if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
    var b = await L.body(req);

    // A coupon code typed in the cart. Wrong tries are counted per visitor, so codes can't be guessed at speed.
    if (typeof b.check === 'string') {
      var tries = 'codefail:' + L.ip(req);
      if (Number(await L.redis(['GET', tries])) >= 20) return L.send(res, 429, { error: 'slow down' });
      var good = L.checkCode(L.str(b.check, 30), Date.now());
      if (good) return L.send(res, 200, { ok: true, pct: good.pct, above: good.above, cap: good.cap, until: good.until });
      await L.redis([['INCR', tries], ['EXPIRE', tries, 3600]]);
      return L.send(res, 200, { ok: false });
    }

    // Which direct-order offer a phone number gets. Counted per visitor (mobile networks share an address), and it says nothing else about the customer.
    if (typeof b.offer === 'string') {
      var asks = 'offerask:' + L.ip(req);
      var asked = await L.redis([['INCR', asks], ['EXPIRE', asks, 3600]]);
      if (asked[0] > 60) return L.send(res, 429, { error: 'slow down' });
      if (!L.phoneKey(b.offer)) return L.send(res, 400, { error: 'phone' });
      var next = await L.offerFor(b.offer, Date.now());
      return L.send(res, 200, next ? { kind: next.kind, pct: next.pct, until: next.until } : { kind: null });
    }

    // The "Did you send your order on WhatsApp?" answer
    if (typeof b.answer === 'boolean') {
      if (!CODE.test(b.code || '') || !TOK.test(b.token || '')) return L.send(res, 404, { error: 'not found' });
      var raw2 = await L.redis(['GET', L.key(b.code)]);
      var o2 = raw2 && JSON.parse(raw2);
      if (!o2 || !L.same(o2.token, b.token)) return L.send(res, 404, { error: 'not found' });
      o2.sent = b.answer;
      await L.redis([['SET', L.key(b.code), JSON.stringify(o2), 'KEEPTTL'], ['INCR', L.REV]]);
      return L.send(res, 200, { ok: true });
    }

    // "I've paid. Send the screenshot" (the kitchen still checks the UPI app before marking it paid)
    if (b.claim === 'paid') {
      if (!CODE.test(b.code || '') || !TOK.test(b.token || '')) return L.send(res, 404, { error: 'not found' });
      var raw3 = await L.redis(['GET', L.key(b.code)]);
      var o3 = raw3 && JSON.parse(raw3);
      if (!o3 || !L.same(o3.token, b.token)) return L.send(res, 404, { error: 'not found' });
      if (!o3.payClaim) { o3.payClaim = Date.now(); await L.redis([['SET', L.key(b.code), JSON.stringify(o3), 'KEEPTTL'], ['INCR', L.REV]]); }
      return L.send(res, 200, { ok: true });
    }

    // A new order. Light limit per visitor so the desk can't be flooded.
    var hour = Math.floor(Date.now() / 3600000);
    var n = await L.redis([['INCR', 'rl:' + L.ip(req) + ':' + hour], ['EXPIRE', 'rl:' + L.ip(req) + ':' + hour, 3600]]);
    if (n[0] > 60) return L.send(res, 429, { error: 'slow down' }); // mobile networks share one address among many people

    var code = L.str(b.code, 20), token = L.str(b.token, 40);
    if (!CODE.test(code) || !TOK.test(token)) return L.send(res, 400, { error: 'bad code' });
    var items = (Array.isArray(b.items) ? b.items : []).slice(0, 40).map(function (i) {
      return { q: Math.max(1, Math.min(99, Math.round(L.num(i.q) || 1))), name: L.str(i.name, 80),
        opts: L.str(i.opts, 200), amount: L.num(i.amount) };
    }).filter(function (i) { return i.name; });
    if (!items.length) return L.send(res, 400, { error: 'no items' });
    var now = Date.now();
    var order = {
      code: code, token: token, at: now,
      name: L.str(b.name, 80), phone: L.str(b.phone, 20).replace(/[^\d+ ]/g, ''), address: L.str(b.address, 400),
      note: L.str(b.note, 300), zone: ['free', 'porter', 'unsure'].indexOf(b.zone) >= 0 ? b.zone : 'unsure',
      km: L.num(b.km), lat: L.num(b.lat), lng: L.num(b.lng),
      items: items, total: L.num(b.total), sent: b.online === true ? false : null, status: 'new', paid: false,
      online: b.online === true, // pay first: it waits under "Not sent" until Razorpay says it's paid
      log: [{ s: 'new', at: now }]
    };
    if (b.coupon) { var cp = L.coupon(b.coupon, items, now, await L.offerFor(order.phone, now, code)); order.coupon = cp.coupon; order.total = cp.total; }
    var ok = await L.redis(['SET', L.key(code), JSON.stringify(order), 'NX', 'EX', L.KEEP]);
    if (ok !== 'OK') return L.send(res, 200, { ok: true, exists: true }); // the safety-net resend of an order already saved
    await L.redis([['ZADD', 'orders', now, code], ['ZREMRANGEBYSCORE', 'orders', '-inf', now - L.KEEP * 1000], ['INCR', L.REV]].concat(L.indexCmds(order)));
    return L.send(res, 200, { ok: true });
  } catch (e) {
    return L.send(res, 500, { error: 'server' });
  }
};
