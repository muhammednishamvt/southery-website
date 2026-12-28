// Shared helpers for the order API. Storage is Upstash Redis over its REST API
// (added to the Vercel project from Storage, which sets the env vars below), so there are no dependencies.
var crypto = require('crypto');

var URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
var TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

function configured() { return !!(URL_ && TOKEN); }

// One command: redis(['GET', 'k']). Several: redis([[...], [...]]) runs them as a pipeline.
async function redis(cmd) {
  var many = Array.isArray(cmd[0]);
  var r = await fetch(URL_ + (many ? '/pipeline' : ''), {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd)
  });
  if (!r.ok) throw new Error('storage ' + r.status);
  var j = await r.json();
  if (many) return j.map(function (x) { if (x.error) throw new Error(x.error); return x.result; });
  if (j.error) throw new Error(j.error);
  return j.result;
}

function send(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

async function body(req) {
  if (req.body !== undefined && req.body !== null && req.body !== '') {
    return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  }
  var chunks = [], size = 0;
  for await (var c of req) { size += c.length; if (size > 20000) throw new Error('too large'); chunks.push(c); }
  var s = Buffer.concat(chunks).toString('utf8');
  return s ? JSON.parse(s) : {};
}

function query(req) {
  var u = new URL(req.url, 'http://x');
  var q = {}; u.searchParams.forEach(function (v, k) { q[k] = v; });
  return q;
}

function ip(req) {
  return String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
}

function str(v, max) { return typeof v === 'string' ? v.trim().slice(0, max) : ''; }
function num(v) { return typeof v === 'number' && isFinite(v) ? v : null; }

function same(a, b) {
  var x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

var STATUSES = ['new', 'preparing', 'out', 'delivered', 'cancelled'];
var KEEP_DAYS = 100; // enough to export last month at any point in this month
function key(code) { return 'order:' + code; }
// Bumped on every change, so the order desk can ask "anything new?" with one cheap read.
var REV = 'orders:rev';
var STOCK = 'stock:off'; // dishes switched off on the Order Desk: { dishId: time it went off }
var STORE = 'store:off'; // set (time it went off) while the team has switched the whole store off, e.g. for a holiday

// Order codes: SO-DDMM-XXXXX, the date in India time
function rand(n, chars) { var b = crypto.randomBytes(n), s = ''; for (var i = 0; i < n; i++) s += chars[b[i] % chars.length]; return s; }
function newCode(now) {
  var d = new Date(now + 330 * 60000), p = function (x) { return (x < 10 ? '0' : '') + x; };
  return 'SO-' + p(d.getUTCDate()) + p(d.getUTCMonth() + 1) + '-' + rand(5, 'ABCDEFGHJKMNPQRSTUVWXYZ23456789');
}
function newToken() { return rand(20, 'abcdefghijkmnpqrstuvwxyz23456789'); }

// Direct-order offers (Nisham, 28 Dec 2026): the same figures as DIRECT in app.js, keep them in step. 10% off a customer's
// first direct order, 15% off their second, once, within `days` of the first. A customer is a phone number, and only
// orders that were paid or delivered count. No new welcomes after `until`; a second order keeps its full 30 days.
var DAY = 86400000;
var DIRECT = { until: Date.UTC(2027, 0, 31, 18, 30), min: 499, cap: 6000, days: 30,
  welcome: { id: 'welcome-2026', pct: 10 }, thanks: { id: 'thanks-2026', pct: 15 } };
function phoneKey(p) { var d = String(p || '').replace(/\D/g, ''); return d.length >= 10 ? d.slice(-10) : ''; }
function counts(o) { return (o.paid || o.status === 'delivered') && o.status !== 'cancelled' && !o.giveaway; }
// The last moment of the 15%: the end of the 30th day after the first order, Kochi time
function thanksUntil(first) { return Math.floor((first.at + 330 * 60000) / DAY + DIRECT.days + 1) * DAY - 330 * 60000; }
// Which offer comes next for a customer with these counted orders: { kind, id, pct, until } or null
function offerFrom(counted, now) {
  if (!counted.length) return now < DIRECT.until ? { kind: 'welcome', id: DIRECT.welcome.id, pct: DIRECT.welcome.pct, until: DIRECT.until } : null;
  if (counted.length > 1 || counted[0].at >= DIRECT.until || now >= thanksUntil(counted[0])) return null;
  return { kind: 'thanks', id: DIRECT.thanks.id, pct: DIRECT.thanks.pct, until: thanksUntil(counted[0]) };
}
// Each phone number's order codes, so a customer's orders can be found without reading them all. Whether an order
// counts is read from the order itself, so Paid and Cancelled on the desk always decide.
function indexCmds(o) {
  var k = phoneKey(o.phone); if (!k) return [];
  return [['ZADD', 'phone:' + k, o.at, o.code], ['EXPIRE', 'phone:' + k, KEEP_DAYS * 86400]];
}
async function offerFor(phone, now, except) {
  var k = phoneKey(phone); if (!k) return null;
  var ask = [['GET', 'phones:v1'], ['ZRANGEBYSCORE', 'phone:' + k, '-inf', '+inf']], got = await redis(ask);
  if (!got[0]) { // once: list the orders saved before this offer existed
    var all = await redis(['ZRANGEBYSCORE', 'orders', '-inf', '+inf']), cmds = [];
    if (all.length) (await redis(['MGET'].concat(all.map(key)))).forEach(function (r) { if (r) cmds = cmds.concat(indexCmds(JSON.parse(r))); });
    await redis(cmds.concat([['SET', 'phones:v1', '1']]));
    got = await redis(ask);
  }
  var codes = got[1].filter(function (c) { return c !== except; });
  var orders = codes.length ? (await redis(['MGET'].concat(codes.map(key)))).filter(Boolean).map(function (r) { return JSON.parse(r); }) : [];
  return offerFrom(orders.filter(counts), now);
}

// The season's coupon: the same rule as COUPON in app.js, keep them in step. Works out the discount again from the
// dishes, so a changed page can't give itself a bigger one. An order sent just before the end can reach us late
// (the safety-net resend), so the server accepts it for one more day.
var COUPON = { id: 'festive-2026', until: Date.UTC(2027, 0, 5, 18, 30), tiers: [{ above: 1200, pct: 10 }, { above: 3500, pct: 15, cap: 6000 }] };
// A private code for a chosen group. This repo is public, so the code lives only in Vercel, as the env var COUPON_CODE:
//   {"code":"...","pct":20,"above":0,"cap":0,"until":"2027-01-05"}   above: food total to pass (0 for none); cap: the discount
// counts on this much of the food total at most (0 for no cap); until: last day in Kochi, or leave it out for no end. Without the variable, the cart shows no code box.
function privateCode(now) {
  try {
    var c = JSON.parse(process.env.COUPON_CODE || 'null');
    if (!c || !c.code || !(c.pct > 0 && c.pct <= 100)) return null;
    var until = c.until ? Date.parse(c.until + 'T00:00:00+05:30') + 86400000 : null;
    if (c.until && !(until > now)) return null; // ended, or a date it can't read
    return { code: String(c.code).toUpperCase(), pct: Number(c.pct), above: Number(c.above) || 0, cap: Number(c.cap) || 0, until: until };
  } catch (e) { return null; }
}
function checkCode(code, now) {
  var c = privateCode(now);
  return c && same(String(code || '').toUpperCase(), c.code) ? c : null;
}
// offer: what offerFor() says this phone number gets. The bigger of it and the season's coupon applies, never both.
function coupon(asked, items, now, offer) {
  var sum = items.reduce(function (t, i) { return t + (i.amount || 0); }, 0), tier = null, id = COUPON.id;
  if (asked && now < COUPON.until + 86400000) COUPON.tiers.forEach(function (t) { if (sum > t.above) tier = t; });
  var own = asked && asked.id === 'code' && checkCode(asked.code, now - 86400000);
  if (asked && offer && sum >= DIRECT.min && (!tier || offer.pct > tier.pct)) { tier = { pct: offer.pct, cap: DIRECT.cap }; id = offer.id; }
  if (own && sum > own.above) { tier = own; id = 'code'; }
  var capped = tier && tier.cap && sum > tier.cap ? tier.cap : 0, off = tier ? Math.round((capped || sum) * tier.pct / 100) : 0;
  return { coupon: tier ? { id: id, pct: tier.pct, off: off, cap: capped || undefined } : null, // cap: only when it held the discount back
    total: sum - off };
}

module.exports = { coupon: coupon, DIRECT: DIRECT, phoneKey: phoneKey, counts: counts, offerFrom: offerFrom, offerFor: offerFor, indexCmds: indexCmds, privateCode: privateCode, checkCode: checkCode, configured: configured, redis: redis, send: send, body: body, query: query, ip: ip,
  str: str, num: num, same: same, REV: REV, STATUSES: STATUSES, KEEP: KEEP_DAYS * 86400, STOCK: STOCK, STORE: STORE, key: key, newCode: newCode, newToken: newToken };
