// The Meta ads page (southery.cloud/MetaAds). Every read carries the PIN in the x-ads-pin header:
// ADS_PIN if it is set in Vercel, otherwise the kitchen's KITCHEN_PIN.
//   GET  /api/ads         -> the saved figures: { at, due, days, place, people, reach, live }
//                            (at: when they were last fetched; due: older than an hour, so the page asks for new ones)
//   POST /api/ads         -> fetch new figures from Windsor.ai, save them, and return the same
//   GET  /api/ads?cron=1  -> the daily visit from Vercel Cron (vercel.json): same fetch, returns no figures, needs no PIN
// Windsor.ai (env var WINDSOR_API_KEY) reads the Meta ad account. Its free plan only reaches back 30 days, so every
// fetch replaces the last 28 days in Redis (ads:data) and older days stay there: the page keeps the full history.
var L = require('./_lib');

var DATA = 'ads:data', BUSY = 'ads:busy';
var ACCOUNT = '1290222685026325';
var WINDOW = 28, FRESH = 3600000, DAY = 86400000, IST = 330 * 60000;
var LINK = 'actions_link_click', CHAT = 'actions_onsite_conversion_messaging_conversation_started_7d';

async function allowed(req) {
  var pin = process.env.ADS_PIN || process.env.KITCHEN_PIN;
  var lock = 'adsfail:' + L.ip(req);
  if ((Number(await L.redis(['GET', lock])) || 0) >= 10) return 'locked';
  if (L.same(req.headers['x-ads-pin'] || '', pin)) return 'ok';
  await L.redis([['INCR', lock], ['EXPIRE', lock, 900]]);
  return 'no';
}

// A date in India time, n days before today
function day(n) { return new Date(Date.now() + IST - n * DAY).toISOString().slice(0, 10); }

async function windsor(fields, from) {
  var u = new URL('https://connectors.windsor.ai/facebook');
  u.searchParams.set('api_key', process.env.WINDSOR_API_KEY);
  u.searchParams.set('select_accounts', ACCOUNT);
  u.searchParams.set('fields', fields.join(','));
  u.searchParams.set('date_from', from);
  u.searchParams.set('date_to', day(0));
  var r = await fetch(u, { signal: AbortSignal.timeout(200000) });
  var j = await r.json().catch(function () { return null; });
  // Never put the address in an error: it holds the key
  if (!r.ok || !j || !Array.isArray(j.data)) throw new Error('windsor ' + r.status + ' ' + String((j && j.code) || ''));
  return j.data;
}

function n(v) { return Math.round((Number(v) || 0) * 100) / 100; }
function base(r) { return { d: String(r.date).slice(0, 10), c: String(r.campaign_id), spend: n(r.spend), link: n(r[LINK]), chat: n(r[CHAT]) }; }

// New rows replace the saved ones from the same days; days before the window are kept.
// An empty answer changes nothing, so a hiccup at Windsor.ai can't wipe the figures.
function merge(old, rows, from) {
  if (!rows.length) return old || [];
  return (old || []).filter(function (r) { return r.d < from; }).concat(rows)
    .sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
}

async function saved() { var s = await L.redis(['GET', DATA]); return s ? JSON.parse(s) : null; }

async function refresh() {
  var from = day(WINDOW - 1), old = (await saved()) || {};
  var got = await Promise.all([
    windsor(['date', 'campaign_id', 'campaign', 'spend', 'impressions', 'reach', LINK, CHAT], from),
    windsor(['date', 'campaign_id', 'publisher_platform', 'platform_position', 'spend', LINK, CHAT], from),
    windsor(['date', 'campaign_id', 'age', 'gender', 'spend', LINK, CHAT], from),
    // People reached can't be added up across days (the same person counts on each), so each range is asked for whole
    windsor(['campaign_id', 'reach'], day(6)),
    windsor(['campaign_id', 'reach'], from),
    // Which ads are switched on. The page can do without it, so a failure here doesn't lose the figures
    windsor(['campaign_id', 'campaign_effective_status'], day(6)).catch(function () { return []; })
  ]);
  function reach(rows) { var o = {}; rows.forEach(function (r) { o[String(r.campaign_id)] = n(r.reach); }); return o; }
  var live = {}; got[5].forEach(function (r) { if (r.campaign_effective_status) live[String(r.campaign_id)] = String(r.campaign_effective_status); });
  var data = {
    at: Date.now(), live: live,
    days: merge(old.days, got[0].map(function (r) { var o = base(r); o.name = String(r.campaign || ''); o.shown = n(r.impressions); return o; }), from),
    place: merge(old.place, got[1].map(function (r) { var o = base(r); o.on = String(r.publisher_platform || ''); o.pos = String(r.platform_position || ''); return o; }), from),
    people: merge(old.people, got[2].map(function (r) { var o = base(r); o.age = String(r.age || ''); o.sex = String(r.gender || ''); return o; }), from),
    reach: { from7: day(6), from28: from, d7: reach(got[3]), d28: reach(got[4]) }
  };
  await L.redis(['SET', DATA, JSON.stringify(data)]);
  return data;
}

function due(d) { return !d || Date.now() - d.at > FRESH; }

// One fetch at a time, and at most one an hour, however many people have the page open
async function update() {
  var d = await saved();
  if (!due(d)) return d;
  if (await L.redis(['SET', BUSY, '1', 'NX', 'EX', 240]) !== 'OK') return d;
  try { return await refresh(); } finally { await L.redis(['DEL', BUSY]); }
}

function out(res, d) {
  d = d || { at: null, days: [], place: [], people: [], reach: null };
  return L.send(res, 200, { at: d.at, due: due(d.at ? d : null), today: day(0), days: d.days, place: d.place, people: d.people, reach: d.reach, live: d.live });
}

module.exports = async function (req, res) {
  try {
    if (!L.configured() || !process.env.WINDSOR_API_KEY || !(process.env.ADS_PIN || process.env.KITCHEN_PIN)) return L.send(res, 503, { error: 'not set up' });
    if (req.method === 'GET' && L.query(req).cron) { await update(); return L.send(res, 200, { ok: true }); }
    var a = await allowed(req);
    if (a === 'locked') return L.send(res, 429, { error: 'locked' });
    if (a !== 'ok') return L.send(res, 401, { error: 'pin' });
    if (req.method === 'GET') return out(res, await saved());
    if (req.method === 'POST') return out(res, await update());
    return L.send(res, 405, { error: 'method' });
  } catch (e) {
    console.error('ads:', e && e.message);
    return L.send(res, 500, { error: 'server' });
  }
};
