/* Southery storefront — menu data, tabs, cart, WhatsApp checkout.
   To update the menu, edit MENU below. price is in rupees.
   photo: false shows the Southery mark instead of a dish photo.
   Categories with list: true render as simple rows without photos. */

var WHATSAPP = '918610071212';

var CATEGORIES = [
  { id: 'biriyani', name: 'Biriyani',
    note: 'Mutton, fish and prawns biriyani are available only when you order directly from us. Message us on WhatsApp for sizes and prices.' },
  { id: 'malabar', name: 'Malabar Dishes' },
  { id: 'boxes', name: 'Boxes' },
  { id: 'rice', name: 'Extras', list: true },
  { id: 'drinks', name: 'Drinks', list: true }
];

var MENU = [
  { id: 'chicken-dum-biriyani', cat: 'biriyani', name: 'Chicken Dum Biriyani', price: 299, best: true,
    desc: 'Chicken and Kaima rice, sealed and dum cooked in their own steam. Fried onions and cashew on top, raita and pickle on the side.' },
  { id: 'beef-dum-biriyani', cat: 'biriyani', name: 'Beef Dum Biriyani', price: 329, best: true,
    desc: 'Slow-cooked beef layered with Kaima rice and left on dum until every grain carries the masala.' },
  { id: 'mutton-dum-biriyani', cat: 'biriyani', name: 'Mutton Dum Biriyani', price: null,
    desc: 'Tender mutton and Kaima rice, cooked low under a sealed lid. Deep, rich and worth the wait.' },
  { id: 'fish-biriyani', cat: 'biriyani', name: 'Fish Biriyani', price: null,
    desc: 'A masala-fried fish fillet laid over fragrant Kaima rice.' },
  { id: 'prawns-biriyani', cat: 'biriyani', name: 'Prawns Biriyani', price: null,
    desc: 'Prawns cooked in a spiced masala and folded through Kaima rice.' },

  { id: 'chicken-naadan-fry', cat: 'malabar', name: 'Chicken Fry', price: 219, best: true,
    desc: 'Chicken marinated in red chilli and spice, fried until crisp at the edges and juicy inside.' },
  { id: 'beef-naadan-fry', cat: 'malabar', name: 'Beef Naadan Fry', price: 249,
    desc: 'Beef cooked tender, then fried dry with coconut slivers, shallots and curry leaves.' },
  { id: 'chicken-naadan-roast', cat: 'malabar', name: 'Chicken Naadan Roast', price: 239,
    desc: 'Chicken cooked down in a thick onion and tomato masala until it clings to every piece.' },
  { id: 'beef-roast', cat: 'malabar', name: 'Beef Roast', price: 259, best: true,
    desc: 'Beef roasted down slowly until dark at the edges, with coconut slivers and curry leaves.' },
  { id: 'chicken-varutharachathu', cat: 'malabar', name: 'Chicken Varutharachathu', price: 259, best: true,
    desc: 'Coconut and spices roasted slowly, ground fine, and simmered with chicken into a deep, nutty gravy.' },
  { id: 'beef-naadan-curry', cat: 'malabar', name: 'Beef Naadan Curry', price: 289,
    desc: 'Beef in a homestyle Kerala gravy. Made for puttu, neypathal or ghee rice.' },
  { id: 'chicken-stew', cat: 'malabar', name: 'Chicken Stew', price: 269,
    desc: 'Chicken simmered gently in coconut milk with whole spices. Mild, fragrant, and lovely with neypathal.' },
  { id: 'vegetable-stew', cat: 'malabar', name: 'Vegetable Stew', price: 149, veg: true,
    desc: 'Potato, carrot and beans in coconut milk, scented with green chilli and ginger.' },

  { id: 'ghee-rice-chicken-combo', cat: 'boxes', name: 'Ghee Rice Chicken Combo', price: 269,
    desc: 'Fragrant ghee rice (neychoru) with your choice of chicken curry. A full meal in one box.' },
  { id: 'ghee-rice-beef-combo', cat: 'boxes', name: 'Ghee Rice Beef Combo', price: 289,
    desc: 'Fragrant ghee rice (neychoru) with our beef curry. A full meal in one box.' },
  { id: 'biriyani-rice-chicken-combo', cat: 'boxes', name: 'Biriyani Rice Chicken Combo', price: 279,
    desc: 'Spiced biriyani rice paired with our chicken curry, for when you want both in one box.' },
  { id: 'biriyani-rice-beef-combo', cat: 'boxes', name: 'Biriyani Rice Beef Combo', price: 299,
    desc: 'Spiced biriyani rice paired with our beef curry, for when you want both in one box.' },
  { id: 'pathal-chicken-combo', cat: 'boxes', name: 'Neypathal Chicken Combo', price: 239, best: true,
    desc: 'Soft, thin neypathal with Chicken Varutharachathu.' },
  { id: 'pathal-beef-combo', cat: 'boxes', name: 'Neypathal Beef Combo', price: 269,
    desc: 'Soft, thin neypathal with our beef curry.' },
  { id: 'puttu-chicken-combo', cat: 'boxes', name: 'Puttu Chicken Combo', price: 209,
    desc: 'Steamed rice and coconut puttu with your choice of chicken curry to pour over.' },
  { id: 'puttu-beef-combo', cat: 'boxes', name: 'Puttu Beef Combo', price: 239,
    desc: 'Steamed rice and coconut puttu with our beef curry to pour over.' },

  { id: 'ghee-rice', cat: 'rice', name: 'Ghee Rice', price: 189, desc: 'Neychoru: Kaima rice cooked in ghee with whole spices and fried onions.' },
  { id: 'biriyani-rice', cat: 'rice', name: 'Biriyani Rice', price: 199, desc: 'Our dum biriyani rice on its own, to pair with any roast or curry.' },

  { id: 'mint-lemon', cat: 'drinks', name: 'Mint Lemon', price: 60, desc: 'Fresh lime and mint.' },
  { id: 'pineapple-lemon', cat: 'drinks', name: 'Pineapple Lemon', price: 70, desc: 'Pineapple with fresh lime.' }
];


/* ---------- Ordering settings ---------- */

var UPI = { id: 'southerykitch26ms@fbl', name: 'Southery Kitchen LLP' };

// Kitchen location (Southery Kitchen pin on Google Maps), for the free-delivery radius.
var KITCHEN = { lat: 10.0235231, lng: 76.3064128 };
var FREE_KM = 3;
var MAX_KM = 25; // the furthest we deliver (straight-line distance from the kitchen, as the location check measures it)

// Opening hours, Kochi time (IST): 11 am to 11 pm, closed on Mondays (day 1). Also in index.html (visit section,
// FAQ and JSON-LD) and scripts/llms-head.md: keep them in step.
var HOURS = { open: 11 * 60, close: 23 * 60, lastOrder: 22 * 60 + 45, closedDay: 1 }; // lastOrder: no new orders after 10:45 pm

// Season's coupon (Nisham's terms, 26 Dec 2026). One tier applies at a time: the highest the food total is above.
// Direct orders only. It disappears by itself after `until`. The server checks the same rule: keep COUPON in
// api/_lib.js in step. To retire it early or run a new one, change both (a new offer needs a new id).
var COUPON = {
  id: 'festive-2026', name: 'Christmas and New Year coupon',
  fine: 'Christmas and New Year coupon. Direct orders only, till 5 January 2027. 15% off counts on the first ₹6,000.',
  until: Date.UTC(2027, 0, 5, 18, 30), // the end of 5 January, Kochi time
  tiers: [{ above: 1200, pct: 10 }, { above: 3500, pct: 15, cap: 6000 }] // lowest first; the total must be above, not equal; cap: the discount counts on this much of the food total at most
};

// Direct-order offers (Nisham, 28 Dec 2026): 10% off a customer's first direct order, 15% off their second, once, within
// 30 days of the first. The phone number in the cart decides (POST /api/orders { offer }), and the server works it out
// again when the order is saved. The bigger of this and COUPON applies, never both. Same figures as DIRECT in api/_lib.js.
var DIRECT = {
  until: Date.UTC(2027, 0, 31, 18, 30), // no new welcomes after 31 January, Kochi time
  min: 499, cap: 6000, // the smallest food total, and how much of it the discount counts on
  welcome: { id: 'welcome-2026', name: 'Festive welcome', pct: 10 },
  thanks: { id: 'thanks-2026', name: 'Thank you for coming back', pct: 15 }
};

/* Customisation, matching Swiggy / Zomato.
   one: pick exactly one (first choice is selected by default).
   many: optional extras; max = how many of each a customer can add. */
var OPTION_SETS = {
  'chicken-curry': { title: 'Choose your curry', type: 'one', choices: [
    { id: 'chicken-varutharachathu', name: 'Chicken Varutharachathu', price: 0 },
    { id: 'chicken-stew', name: 'Chicken Stew', price: 10 }
  ] },
  'extra-puttu': { title: 'Extra puttu', type: 'many', max: 1, choices: [
    { id: 'extra-chiratta-puttu', name: 'Extra Chiratta Puttu', price: 30 }
  ] },
  'extra-pathal': { title: 'Extra pathal', type: 'many', max: 1, choices: [
    { id: 'extra-neypathal', name: 'Extra Neypathal', price: 21 }
  ] },
  'sides': { title: 'Extra sides', type: 'many', max: 9, choices: [
    { id: 'salad', name: 'Salad', price: 10 },
    { id: 'chammanthi', name: 'Chammanthi', price: 20 }
  ] }
};

// Which dishes get which options. Beef combos come with one fixed curry;
// the Neypathal Chicken Combo is served only with Chicken Varutharachathu.
var DISH_OPTIONS = {
  'puttu-chicken-combo': ['chicken-curry', 'extra-puttu'],
  'puttu-beef-combo': ['extra-puttu'],
  'ghee-rice-chicken-combo': ['chicken-curry'],
  'pathal-chicken-combo': ['extra-pathal'],
  'pathal-beef-combo': ['extra-pathal'],
  'chicken-dum-biriyani': ['sides'],
  'beef-dum-biriyani': ['sides']
};
MENU.forEach(function (d) { if (DISH_OPTIONS[d.id]) d.options = DISH_OPTIONS[d.id]; });

(function () {
  var byId = {}; MENU.forEach(function (d) { byId[d.id] = d; });
  var stockOff = {}; // dishes switched off on the Order Desk, from /api/orders
  var storeOff = false; // the team switched the whole store off on the Order Desk (holiday), from /api/orders
  var paintOpen = function () {}; // repaints "Open now / Closed" (set further down)
  var catById = {}; CATEGORIES.forEach(function (c) { catById[c.id] = c; });
  // Touch screens: block pinch zoom on iPhone Safari, which ignores user-scalable=no (see "Touch screens" in styles.css)
  if (matchMedia('(pointer: coarse)').matches) {
    ['gesturestart', 'gesturechange'].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });
  }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var rupee = function (n) { return '₹' + n.toLocaleString('en-IN'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function read(k, fallback) {
    try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? v : fallback; }
    catch (e) { return fallback; }
  }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- Cart model ----------
     cart = { key: { id, q, sel } }  where sel = { setId: { choiceId: qty } }
     key = dish id plus its selections, so different customisations are separate lines. */
  var cart = {};
  var RENAMED = { 'chicken-fry': 'chicken-naadan-fry', 'beef-fry': 'beef-naadan-fry' }; // carts saved before the rename
  (function load() {
    var raw = read('southery-cart', {});
    Object.keys(raw).forEach(function (k) {
      var v = raw[k];
      if (typeof v === 'number') v = { id: k, q: v, sel: defaults(byId[RENAMED[k] || k]) }; // older saved carts
      if (v && RENAMED[v.id]) v.id = RENAMED[v.id];
      if (v && byId[v.id] && byId[v.id].price != null && v.q > 0) cart[keyOf(v.id, v.sel)] = { id: v.id, q: v.q, sel: v.sel || {} };
    });
  })();
  function save() { write('southery-cart', cart); }

  function defaults(d) {
    var sel = {};
    (d && d.options || []).forEach(function (sid) {
      var set = OPTION_SETS[sid]; sel[sid] = {};
      if (set.type === 'one') sel[sid][set.choices[0].id] = 1;
    });
    return sel;
  }
  function keyOf(id, sel) {
    var parts = [id];
    Object.keys(sel || {}).sort().forEach(function (sid) {
      Object.keys(sel[sid]).sort().forEach(function (cid) { if (sel[sid][cid] > 0) parts.push(cid + 'x' + sel[sid][cid]); });
    });
    return parts.join('|');
  }
  function choice(sid, cid) {
    var set = OPTION_SETS[sid]; if (!set) return null;
    for (var i = 0; i < set.choices.length; i++) if (set.choices[i].id === cid) return set.choices[i];
    return null;
  }
  function unitPrice(line) {
    var p = byId[line.id].price;
    Object.keys(line.sel || {}).forEach(function (sid) {
      Object.keys(line.sel[sid]).forEach(function (cid) { var c = choice(sid, cid); if (c) p += c.price * line.sel[sid][cid]; });
    });
    return p;
  }
  function describe(line) {
    var bits = [];
    Object.keys(line.sel || {}).forEach(function (sid) {
      Object.keys(line.sel[sid]).forEach(function (cid) {
        var c = choice(sid, cid), n = line.sel[sid][cid];
        if (c && n > 0) bits.push(c.name + (n > 1 ? ' ×' + n : ''));
      });
    });
    return bits.join(', ');
  }
  function countOf(id) {
    return Object.keys(cart).reduce(function (n, k) { return n + (cart[k].id === id ? cart[k].q : 0); }, 0);
  }
  function addLine(id, sel, q) {
    var k = keyOf(id, sel);
    if (cart[k]) cart[k].q += q; else cart[k] = { id: id, q: q, sel: sel };
    save(); bump();
  }

  /* ---------- Tabs + dishes ---------- */
  var tabsEl = $('[data-tabs]'), dishesEl = $('[data-dishes]'), noteEl = $('[data-note]');
  var active = 'biriyani';

  CATEGORIES.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tab'; b.setAttribute('role', 'tab'); b.id = 'tab-' + c.id;
    b.setAttribute('aria-controls', 'dishes'); b.dataset.cat = c.id; b.textContent = c.name;
    b.addEventListener('click', function () { active = c.id; renderDishes(); });
    tabsEl.appendChild(b);
  });
  dishesEl.id = 'dishes'; dishesEl.setAttribute('role', 'tabpanel');

  function photoSrc(d) { return d.photo === false ? null : '/assets/photos/' + d.id + '.jpg'; }
  function photo(d) {
    if (!photoSrc(d)) return '<div class="dish__photo dish__photo--mark"><img src="/favicon.svg" alt="" width="120" height="120">' + tag(d) + '</div>';
    // WebP at 480 and 720 wide (made from the JPG of the same name); the JPG stays as the fallback
    var base = '/assets/photos/' + d.id;
    return '<div class="dish__photo"><img src="' + photoSrc(d) + '" srcset="' + base + '-480.webp 480w, ' + base + '-720.webp 720w" sizes="(max-width: 560px) 150px, 440px" alt="' + esc(d.name) + '" loading="lazy" decoding="async" width="720" height="720">' + tag(d) + '</div>';
  }
  function tag(d) {
    if (d.best) return '<span class="dish__tag dish__tag--best">Best Seller</span>';
    if (d.veg) return '<span class="dish__tag dish__tag--best">Veg</span>';
    return d.tag ? '<span class="dish__tag">' + d.tag + '</span>' : '';
  }

  function renderDishes() {
    var cat = catById[active];
    $$('.tab', tabsEl).forEach(function (t) {
      var on = t.dataset.cat === active;
      t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
    });
    dishesEl.setAttribute('aria-labelledby', 'tab-' + active);
    dishesEl.className = cat.list ? 'menu-list' : 'dishes';
    dishesEl.innerHTML = MENU.filter(function (d) { return d.cat === active; }).map(function (d) {
      var price = d.price == null ? (d.ask ? '<span class="dish__price dish__price--ask">' + d.ask + '</span>' : '<span class="dish__price dish__price--ask">Price on request<small>Direct orders only</small></span>') : '<span class="dish__price">' + rupee(d.price) + (d.options ? '<small>Customisable</small>' : '') + '</span>';
      var offCls = stockOff[d.id] ? ' is-off' : '';
      if (cat.list) {
        return '<div class="row' + offCls + '" data-dish="' + d.id + '"><div><h3>' + d.name + '</h3><p>' + d.desc + '</p></div>' +
          '<div class="row__buy">' + price + '<span class="dish__ctl" data-ctl="' + d.id + '"></span></div></div>';
      }
      return '<article class="dish' + offCls + '" data-dish="' + d.id + '">' + photo(d) +
        '<div class="dish__info"><h3>' + d.name + '</h3><p>' + d.desc + '</p></div>' +
        '<div class="dish__buy">' + price + '<span class="dish__ctl" data-ctl="' + d.id + '"></span></div></article>';
    }).join('');
    noteEl.hidden = !cat.note; noteEl.textContent = cat.note || '';
    renderControls();
  }

  tabsEl.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var i = CATEGORIES.findIndex(function (c) { return c.id === active; });
    i = (i + (e.key === 'ArrowRight' ? 1 : -1) + CATEGORIES.length) % CATEGORIES.length;
    active = CATEGORIES[i].id; renderDishes(); $('#tab-' + active).focus();
  });

  function stepper(attr, val, label, qty) {
    return '<span class="stepper"><button type="button" data-' + attr + '-dec="' + esc(val) + '" aria-label="Remove one ' + esc(label) + '">−</button>' +
      '<b aria-live="polite">' + qty + '</b><button type="button" data-' + attr + '-inc="' + esc(val) + '" aria-label="Add one more ' + esc(label) + '">+</button></span>';
  }

  // dishes without options: plain stepper on the card. Dishes with options: Add opens the sheet.
  function renderControls() {
    $$('[data-ctl]').forEach(function (slot) {
      var d = byId[slot.dataset.ctl], n = countOf(d.id);
      if (stockOff[d.id]) { slot.innerHTML = '<span class="dish__off">Not available right now</span>'; return; }
      if (d.price == null) {
        slot.innerHTML = '<a class="btn btn--pre btn--sm" href="https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Hi Southery, I’d like to pre-order ' + d.name + '. What sizes and prices do you have, and when can it be ready?') + '" target="_blank" rel="noopener" aria-label="Pre-Order ' + esc(d.name) + ' on WhatsApp">Pre-Order</a>';
        return;
      }
      if (d.options) {
        slot.innerHTML = (n ? '<span class="dish__count">' + n + ' in order</span>' : '') +
          '<button type="button" class="btn btn--ivory btn--sm" data-custom="' + d.id + '" aria-label="Add ' + esc(d.name) + ', choose options">Add</button>';
      } else {
        var k = keyOf(d.id, {});
        slot.innerHTML = n ? stepper('line', k, d.name, n) : '<button type="button" class="btn btn--ivory btn--sm" data-line-inc="' + k + '" data-plain="' + d.id + '" aria-label="Add ' + esc(d.name) + '">Add</button>';
      }
    });
    renderCart();
  }

  function bump() {
    $$('.cart-count, .cart-float').forEach(function (el) {
      el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump');
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-line-inc], [data-line-dec], [data-custom]');
    if (!t) return;
    if (t.dataset.custom) { openSheet(t.dataset.custom, t); return; }
    var inc = t.hasAttribute('data-line-inc'), k = inc ? t.dataset.lineInc : t.dataset.lineDec;
    var onCard = !!t.closest('[data-ctl]');
    if (inc) {
      if (!cart[k] && t.dataset.plain) cart[k] = { id: t.dataset.plain, q: 0, sel: {} };
      if (cart[k]) { cart[k].q += 1; bump(); }
    } else if (cart[k]) { cart[k].q -= 1; if (cart[k].q <= 0) delete cart[k]; }
    save(); renderControls();
    if (onCard) { // keep keyboard focus on the control the person was using
      var slot = $('[data-ctl="' + k.split('|')[0] + '"]');
      var f = slot && (slot.querySelector(inc ? '[data-line-inc]' : '[data-line-dec]') || slot.querySelector('button'));
      if (f) f.focus({ preventScroll: true });
    }
  });

  /* ---------- Customisation sheet ---------- */
  var sheetHideTimer, sheet = $('[data-sheet]'), sheetBody = $('[data-sheet-body]'), sheetDish = null, sheetSel = null, sheetQty = 1, sheetReturn = null;

  function openSheet(id, from) {
    if (stockOff[id]) return;
    sheetDish = byId[id]; sheetSel = defaults(sheetDish); sheetQty = 1; sheetReturn = from;
    var src = photoSrc(sheetDish);
    $('[data-sheet-photo]').innerHTML = src ? '<img src="' + src + '" alt="" width="720" height="720">' : '<img class="mark" src="/favicon.svg" alt="" width="120" height="120">';
    $('[data-sheet-title]').textContent = sheetDish.name;
    $('[data-sheet-desc]').textContent = sheetDish.desc;
    sheetBody.innerHTML = sheetDish.options.map(function (sid) {
      var set = OPTION_SETS[sid];
      var head = '<legend>' + set.title + '<span>' + (set.type === 'one' ? 'Pick one' : set.max === 1 ? 'Optional, up to 1' : 'Optional') + '</span></legend>';
      return '<fieldset class="opt">' + head + set.choices.map(function (c, i) {
        var extra = c.price ? '+' + rupee(c.price) : 'Included';
        if (set.type === 'one') {
          return '<label class="opt__row"><input type="radio" name="' + sid + '" value="' + c.id + '"' + (i === 0 ? ' checked' : '') + '>' +
            '<span class="opt__name">' + c.name + '</span><span class="opt__price">' + extra + '</span></label>';
        }
        return '<div class="opt__row" data-extra="' + sid + ':' + c.id + '"><span class="opt__name">' + c.name + '</span>' +
          '<span class="opt__price">' + extra + '</span><span class="opt__ctl"></span></div>';
      }).join('') + '</fieldset>';
    }).join('');
    renderSheet();
    clearTimeout(sheetHideTimer); sheet.hidden = false; requestAnimationFrame(function () { sheet.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
    var first = sheetBody.querySelector('input, button'); (first || $('[data-sheet-close]')).focus();
  }
  function closeSheet() {
    sheet.classList.remove('is-open'); document.body.style.overflow = '';
    clearTimeout(sheetHideTimer); sheetHideTimer = setTimeout(function () { sheet.hidden = true; }, 250);
    // Adding a dish redraws its card, so go back to the new Add button when the old one is gone
    var back = sheetReturn && (document.body.contains(sheetReturn) ? sheetReturn : $('[data-custom="' + sheetDish.id + '"]'));
    if (back) back.focus({ preventScroll: true });
  }
  function renderSheet() {
    $$('[data-extra]', sheetBody).forEach(function (row) {
      var p = row.dataset.extra.split(':'), n = (sheetSel[p[0]] || {})[p[1]] || 0, c = choice(p[0], p[1]);
      row.querySelector('.opt__ctl').innerHTML = n
        ? '<span class="stepper stepper--sm"><button type="button" data-x-dec="' + row.dataset.extra + '" aria-label="Remove one ' + c.name + '">−</button><b>' + n + '</b><button type="button" data-x-inc="' + row.dataset.extra + '" aria-label="Add one more ' + c.name + '"' + (n >= (OPTION_SETS[p[0]].max || 9) ? ' disabled' : '') + '>+</button></span>'
        : '<button type="button" class="btn btn--ghost btn--xs" data-x-inc="' + row.dataset.extra + '" aria-label="Add ' + c.name + '">Add</button>';
    });
    $('[data-sheet-qty]').textContent = sheetQty;
    $('[data-sheet-add]').textContent = 'Add to order  ' + rupee(unitPrice({ id: sheetDish.id, sel: sheetSel }) * sheetQty);
  }
  sheetBody.addEventListener('change', function (e) {
    if (e.target.type !== 'radio') return;
    var o = {}; o[e.target.value] = 1; sheetSel[e.target.name] = o; renderSheet();
  });
  sheetBody.addEventListener('click', function (e) {
    var b = e.target.closest('[data-x-inc], [data-x-dec]'); if (!b) return;
    var inc = b.hasAttribute('data-x-inc'), p = (inc ? b.dataset.xInc : b.dataset.xDec).split(':');
    var g = sheetSel[p[0]] = sheetSel[p[0]] || {};
    g[p[1]] = Math.max(0, Math.min(OPTION_SETS[p[0]].max || 9, (g[p[1]] || 0) + (inc ? 1 : -1))); if (!g[p[1]]) delete g[p[1]];
    renderSheet();
    var row = sheetBody.querySelector('[data-extra="' + p.join(':') + '"]');
    var f = row.querySelector(inc ? '[data-x-inc]' : '[data-x-dec]') || row.querySelector('button'); if (f) f.focus();
  });
  $('[data-sheet-more]').addEventListener('click', function () { sheetQty = Math.min(20, sheetQty + 1); renderSheet(); });
  $('[data-sheet-less]').addEventListener('click', function () { sheetQty = Math.max(1, sheetQty - 1); renderSheet(); });
  $('[data-sheet-add]').addEventListener('click', function () {
    addLine(sheetDish.id, JSON.parse(JSON.stringify(sheetSel)), sheetQty);
    renderControls(); closeSheet();
  });
  $$('[data-sheet-close]').forEach(function (b) { b.addEventListener('click', closeSheet); });

  /* ---------- Delivery ---------- */
  var where = read('southery-where', {}); // { zone: 'free' | 'porter' | 'unsure', lat, lng, km }
  var form = $('[data-checkout]');

  function km(a, b) {
    var R = 6371, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function renderWhere() {
    var st = $('[data-where-status]');
    $$('input[name=zone]', form).forEach(function (r) { r.checked = r.value === where.zone; });
    if (where.km != null) {
      st.hidden = false;
      st.textContent = where.km > MAX_KM
        ? 'You’re about ' + where.km.toFixed(1) + ' km away. We deliver up to ' + MAX_KM + ' km from our Edappally kitchen, so we can’t reach you this time.'
        : where.zone === 'free'
        ? 'You’re about ' + where.km.toFixed(1) + ' km from our kitchen. Delivery is free.'
        : 'You’re about ' + where.km.toFixed(1) + ' km away. We’ll send it with Porter once your payment comes through, and you pay the delivery fare to the rider by UPI.';
    } else st.hidden = true;
    $('[data-delivery-line]').textContent = where.km > MAX_KM ? 'Beyond our delivery area' : where.zone === 'free' ? 'Free' : where.zone === 'porter' ? 'Paid to the Porter rider' : where.zone ? 'Free within 3 km, or paid to the rider' : 'Not chosen yet';
  }
  $('[data-locate]').addEventListener('click', function () {
    var b = this, st = $('[data-where-status]');
    if (!navigator.geolocation) { st.hidden = false; st.textContent = 'Your browser can’t share location. Choose an option below.'; return; }
    b.disabled = true; b.textContent = 'Finding you…';
    navigator.geolocation.getCurrentPosition(function (p) {
      var me = { lat: p.coords.latitude, lng: p.coords.longitude }, d = km(KITCHEN, me);
      where = { zone: d <= FREE_KM ? 'free' : 'porter', lat: me.lat, lng: me.lng, km: d };
      write('southery-where', where); b.disabled = false; b.textContent = 'Location added'; renderWhere(); renderCart();
    }, function () {
      b.disabled = false; b.textContent = 'Use my location';
      st.hidden = false; st.textContent = 'We couldn’t get your location. Choose an option below.';
    }, { enableHighAccuracy: true, timeout: 10000 });
  });
  form.addEventListener('change', function (e) {
    if (e.target.name !== 'zone') return;
    where = { zone: e.target.value }; write('southery-where', where); renderWhere(); renderCart();
  });

  /* ---------- Coupon ----------
     Redeemed with a tap in the cart, no code to type. The choice is kept with the cart, and the tier follows the
     food total: it moves up at the next limit, and waits if the total drops to the first limit or below. */
  var redeemed = /^(festive|welcome|thanks)-/.test(read('southery-coupon', {}).id);
  // A private code (typed in the cart, checked by /api/orders; the codes themselves are never in this file).
  // While one is on, it takes the place of the season's coupon: { id: 'code', code, pct, above, cap, until }
  var priv = read('southery-coupon', {}); if (priv.id !== 'code' || !priv.code) priv = null;
  function privLive() { return !!priv && (!priv.until || Date.now() < priv.until); }
  function setPriv(p) { priv = p; redeemed = false; write('southery-coupon', p); }
  function couponLive() { return Date.now() < COUPON.until; }
  function setRedeemed(on) { redeemed = on; priv = null; write('southery-coupon', on ? { id: COUPON.id } : null); }
  // The direct-order offer for the phone number in the form. Until a number is typed we show the first-order welcome and
  // say it depends on the number. offer: { key: the number asked about, kind: 'welcome'|'thanks'|null, until, wait }
  var offer = { key: '' }, offerTimer;
  function phoneNow() { // the last 10 digits, once the number is complete
    var v = form.phone.value, d = v.replace(/\D/g, '');
    return d.length < (/^\s*\+/.test(v) ? 12 : 10) ? '' : d.slice(-10);
  }
  function offerKnown() { var k = phoneNow(); return !!k && offer.key === k && offer.kind !== undefined; }
  function askOffer(again) { // resolves either way; an unanswered check leaves it to the server when the order is saved
    var k = phoneNow();
    if (!k || !window.fetch || (!again && offerKnown())) return Promise.resolve();
    if (offer.wait && offer.key === k) return offer.wait;
    var mine = offer = { key: k, kind: offer.key === k ? offer.kind : undefined, until: offer.until };
    mine.wait = fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ offer: k }) })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { mine.at = Date.now(); mine.kind = j.kind || null; mine.until = j.until; }, function () {})
      .then(function () { mine.wait = null; if (offer === mine) renderCart(); });
    return mine.wait;
  }
  function directTier() {
    if (!ordersOn) return null;
    var known = offerKnown(), kind = known ? offer.kind : Date.now() < DIRECT.until ? 'welcome' : null;
    if (!kind || (!known && offer.wait && !redeemed)) return null; // still asking: don't show a guess first
    var o = DIRECT[kind];
    return { id: o.id, name: o.name, pct: o.pct, kind: kind, above: DIRECT.min - 1, cap: DIRECT.cap, sure: known, until: known ? offer.until : DIRECT.until };
  }
  // What the coupon is worth on this food total: the tier it reaches (if any), the rupees off, and the next tier up
  function couponFor(sum) {
    var tier = null, next = null;
    if (couponLive()) COUPON.tiers.forEach(function (t) { if (sum > t.above) tier = t; else if (!next) next = t; });
    var d = directTier();
    if (d && sum > d.above) { if (!tier || d.pct > tier.pct) { tier = d; next = null; } }
    else if (d && !tier) next = d;
    // A private code wins once the total is above its own minimum; until then the season's offer still counts
    if (privLive()) { if (sum > priv.above) { tier = priv; next = null; } else next = priv; }
    return { tier: tier, next: next, off: tier ? Math.round((tier.cap ? Math.min(sum, tier.cap) : sum) * tier.pct / 100) : 0 };
  }

  function tierId(t) { return t === priv ? 'code' : t.id || COUPON.id; }
  function tierName(t) { return t === priv ? 'Coupon' : t.name || COUPON.name; }
  // "15% off", or "15% off the first ₹6,000" once the total has passed the cap
  function pctLabel(s) { var cap = s.coupon.tier && s.coupon.tier.cap; return s.pct + '% off' + (cap && s.sum > cap ? ' the first ' + rupee(cap) : ''); }
  function mostOff(t) { return t.cap ? 'The most you can save is ' + rupee(Math.round(t.cap * t.pct / 100)) + '.' : ''; }

  /* ---------- Cart drawer ---------- */
  // sum: the dishes; off: the coupon, once redeemed; t: what the customer pays for the food
  function totals() {
    var ls = Object.keys(cart).map(function (k) { var l = cart[k]; return { k: k, d: byId[l.id], q: l.q, sel: l.sel, unit: unitPrice(l) }; });
    var n = 0, t = 0;
    ls.forEach(function (l) { n += l.q; t += l.q * l.unit; });
    var c = couponFor(t), on = (redeemed || privLive()) && !!c.tier;
    return { ls: ls, n: n, sum: t, coupon: c, off: on ? c.off : 0, pct: on ? c.tier.pct : 0, t: t - (on ? c.off : 0) };
  }

  // Is the kitchen open right now (India time)? Orders can only be sent while it is.
  function kitchenStatus() {
    if (storeOff) return { open: false, ordering: false, off: true }; // Store OFF on the Order Desk wins over the hours
    var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var ist = new Date(Date.now() + 330 * 60000), day = ist.getUTCDay(), m = ist.getUTCHours() * 60 + ist.getUTCMinutes();
    var open = day !== HOURS.closedDay && m >= HOURS.open && m < HOURS.close;
    if (open && m < HOURS.lastOrder) return { open: true, ordering: true };
    var next;
    if (day !== HOURS.closedDay && m < HOURS.open) next = 'today';
    else { var d = (day + 1) % 7; if (d === HOURS.closedDay) d = (d + 1) % 7; next = d === (day + 1) % 7 ? 'tomorrow' : DAYS[d]; }
    return { open: open, ordering: false, next: next };
  }

  // With Razorpay on, "Pay ₹X now" is the cart's gold action and WhatsApp + UPI the backup below it
  function paintPayFirst(s) {
    var pf = $('[data-pay-first]'), send = $('[data-send]'), on = payOn && ordersOn;
    pf.hidden = !on; if (!on) $('[data-pay-err]').hidden = true; pf.disabled = s.n === 0 || !kitchenStatus().ordering;
    pf.textContent = 'Pay ' + rupee(s.t) + ' now';
    send.hidden = on; // Nisham, 26 Dec 2026: online payment is the only way to pay; WhatsApp + UPI only while Razorpay is off
    $('[data-fine]').textContent = on ? 'Pay online with UPI, a card or net banking. Then send your order to us on WhatsApp.' : 'Pay by UPI once your order is sent.';
  }
  var sentEl = $('[data-sent]'), pendEl = $('[data-pending]'), notice = $('[data-notice]');
  function renderCoupon(s, sent) {
    var box = $('[data-coupon]'), c = s.coupon, ready = c.tier && !s.off, own = privLive(), show = (own || !!(c.tier || c.next)) && s.n > 0 && !sent;
    box.hidden = !show;
    $('[data-coupon-row]').hidden = $('[data-sum-row]').hidden = !show || !s.off;
    $('[data-coupon-ready]').hidden = !show || !ready;
    $('[data-code-box]').hidden = !codesOn || own || s.n === 0 || sent;
    // They redeemed the welcome, then the number turned out to have ordered before: say why the total went up
    $('[data-coupon-lost]').hidden = !(s.n > 0 && !sent && redeemed && !s.off && offerKnown() && offer.kind === null && s.sum >= DIRECT.min && Date.now() < DIRECT.until);
    if (!show) return;
    var shown = c.tier || c.next, short = c.next ? rupee(c.next.above + 1 - s.sum) : '';
    var kind = shown.kind;
    box.classList.toggle('is-on', !!s.off);
    $('[data-coupon-pct]').textContent = shown.pct + '%';
    $('[data-coupon-title]').textContent = s.off ? 'Coupon redeemed. You save ' + rupee(s.off) + '.'
      : ready ? (kind === 'welcome' ? c.tier.pct + '% off your first order.' : kind === 'thanks' ? c.tier.pct + '% off, to thank you for coming back.' : 'Your ' + c.tier.pct + '% off is ready.')
      : 'Add ' + short + ' more for ' + c.next.pct + '% off' + (kind === 'welcome' ? ' your first order.' : '.');
    $('[data-coupon-text]').textContent = own && c.tier === priv ? ('Your coupon code is on this order. ' + mostOff(priv)).trim()
      : kind === 'welcome' ? (shown.sure ? 'A festive welcome from our kitchen.' : 'A festive welcome. We check it with your phone number.')
      : kind === 'thanks' ? 'For your second order, till ' + dayName(shown.until) + '.'
      : !c.tier ? 'On orders above ' + rupee(c.next.above) + '.'
      : c.next ? 'Add ' + short + ' more to get ' + c.next.pct + '% off, on orders above ' + rupee(c.next.above) + '.'
      : mostOff(c.tier) || 'This is the most the coupon gives.';
    $('[data-coupon-bar]').hidden = !c.next;
    if (c.next) $('[data-coupon-bar] i').style.transform = 'scaleX(' + Math.min(1, s.sum / c.next.above) + ')';
    var btn = $('[data-coupon-go]');
    btn.hidden = !c.tier && !own;
    box.setAttribute('aria-label', own ? 'Your coupon' : tierName(shown));
    $('[data-coupon-fine]').textContent = own ? 'Direct orders only. One coupon on each order.' + (priv.cap ? ' ' + priv.pct + '% off counts on the first ' + rupee(priv.cap) + '.' : '')
      : kind ? 'Direct orders of ' + rupee(DIRECT.min) + ' or more' + (kind === 'welcome' ? ', till ' + dayName(DIRECT.until) : ', once') + '. ' + shown.pct + '% off counts on the first ' + rupee(DIRECT.cap) + '.'
      : COUPON.fine;
    btn.textContent = s.off || own ? 'Remove coupon' : 'Redeem and save ' + rupee(c.off);
    btn.className = 'btn btn--sm ' + (s.off || own ? 'btn--ghost' : 'btn--ivory');
    $('[data-coupon-save]').textContent = 'Save ' + rupee(c.off);
    $('[data-sum]').textContent = rupee(s.sum);
    $('[data-coupon-label]').textContent = 'Coupon, ' + pctLabel(s);
    $('[data-coupon-off]').textContent = '−' + rupee(s.off);
  }
  function dayName(until) { return new Date(until - 1).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long' }); }
  function tapCoupon(on) {
    setRedeemed(on); renderCart();
    var s = totals();
    $('[data-coupon-say]').textContent = s.off ? 'Coupon redeemed. You save ' + rupee(s.off) + '. You pay ' + rupee(s.t) + '.' : 'Coupon removed. You pay ' + rupee(s.t) + '.';
  }
  $('[data-coupon-go]').addEventListener('click', function () { tapCoupon(!totals().off && !privLive()); });

  /* Coupon code box: shown only while the server has a live code (`codes` in GET /api/orders) */
  var codesOn = false, codeForm = $('[data-code-form]'), codeErr = $('[data-code-error]');
  function checkCode(code) {
    return fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ check: code }) })
      .then(function (r) { if (r.status === 429) throw 'busy'; if (!r.ok) throw 'net'; return r.json(); });
  }
  function codeProblem(text) { codeErr.textContent = text; codeErr.hidden = !text; codeForm.code.setAttribute('aria-invalid', text ? 'true' : 'false'); if (text) setTimeout(function () { codeErr.scrollIntoView({ block: 'nearest' }); }, 0); }
  $('[data-code-open]').addEventListener('click', function () { this.hidden = true; this.setAttribute('aria-expanded', 'true'); codeForm.hidden = false; codeForm.code.focus(); });
  codeForm.code.addEventListener('input', function () { codeProblem(''); });
  codeForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = codeForm.code.value.replace(/\s/g, '').toUpperCase(), btn = $('button', codeForm);
    if (!code) { codeProblem('Type your coupon code.'); codeForm.code.focus(); return; }
    btn.disabled = true;
    checkCode(code).then(function (j) {
      if (!j.ok) { codeProblem('That code isn’t valid. Check it and try again.'); codeForm.code.focus(); return; }
      setPriv({ id: 'code', code: code, pct: j.pct, above: j.above, cap: j.cap, until: j.until });
      codeForm.reset(); renderCart();
      var s = totals();
      $('[data-coupon-say]').textContent = s.off ? 'Coupon redeemed. You save ' + rupee(s.off) + '. You pay ' + rupee(s.t) + '.' : $('[data-coupon-title]').textContent;
      $('[data-coupon-go]').focus();
    }, function (x) {
      codeProblem(x === 'busy' ? 'Too many tries. Please wait an hour and try again.' : 'We couldn’t check the code. Check your connection and try again.');
    }).then(function () { btn.disabled = false; });
  });
  // The same tap from the footer, for anyone who has scrolled past the coupon to their details
  $('[data-coupon-quick]').addEventListener('click', function () { tapCoupon(true); $(payOn && ordersOn ? '[data-pay-first]' : '[data-send]').focus({ preventScroll: true }); });

  function renderCart() {
    var s = totals(), sent = !sentEl.hidden || !pendEl.hidden;
    if (s.n === 0) notice.hidden = true;
    $$('[data-cart-count]').forEach(function (el) { el.textContent = s.n; });
    $$('[data-cart-total]').forEach(function (el) { el.textContent = rupee(s.t); });
    $$('[data-cart-word]').forEach(function (el) { el.textContent = s.n === 1 ? 'item' : 'items'; });
    $('.cart-float').hidden = s.n === 0;
    var fab = $('[data-menu-fab]'); if (fab) fab.classList.toggle('has-cart', s.n > 0);
    $('[data-empty]').hidden = s.n > 0 || sent;
    form.hidden = s.n === 0 || sent;
    $('.drawer__foot').hidden = sent;
    $('[data-send]').disabled = s.n === 0 || !kitchenStatus().ordering;
    paintPayFirst(s);
    $('[data-lines]').hidden = sent;
    renderCoupon(s, sent);
    $('[data-total-label]').textContent = where.zone === 'free' ? 'Total' : 'Food total';
    // The lines are rebuilt on every change, so note which + or − had keyboard focus and give it back below
    var list = $('[data-lines]'), was = list.contains(document.activeElement) ? document.activeElement : null;
    var wasInc = was && was.hasAttribute('data-line-inc'), wasAt = was ? $$('.line', list).indexOf(was.closest('.line')) : -1;
    list.innerHTML = s.ls.map(function (l) {
      var src = l.d.cat === 'rice' || l.d.cat === 'drinks' ? null : photoSrc(l.d);
      var img = src ? '<img src="' + src + '" alt="" width="64" height="64">' : '<span class="line__mark"><img src="/favicon.svg" alt="" width="40" height="40"></span>';
      var opts = describe(l);
      return '<li class="line">' + img + '<div><p>' + l.d.name + '</p>' + (opts ? '<small class="line__opts">' + esc(opts) + '</small>' : '') +
        '<small>' + rupee(l.unit) + ' each</small></div>' + stepper('line', l.k, l.d.name, l.q) + '</li>';
    }).join('');
    if (was) { // a removed dish passes focus to the one that took its place, and an emptied cart to Close
      var rows = $$('.line', list), row = rows[Math.min(wasAt, rows.length - 1)];
      (row ? row.querySelector(wasInc ? '[data-line-inc]' : '[data-line-dec]') : $('.drawer__head .icon-btn')).focus({ preventScroll: true });
    }
  }

  var who = read('southery-customer', {});
  if (who.name) form.name.value = who.name;
  if (who.address) form.address.value = who.address;
  if (who.phone) form.phone.value = who.phone;

  // The phone number decides the offer: ask once it's complete, a moment after the last digit
  form.phone.addEventListener('input', function () {
    clearTimeout(offerTimer); renderCart();
    offerTimer = setTimeout(function () { if (ordersOn) askOffer(); }, 400);
  });

  var drawer = $('[data-drawer]'), lastFocus = null, drawerHideTimer;
  function openCart() {
    loadDesk(); checkLatePaid(); askOffer(!(Date.now() - offer.at < 300000));
    clearTimeout(drawerHideTimer); // reopened while still closing: keep it open
    if (totals().n > 0) loadQR(); // warm the QR library while they fill in their details
    lastFocus = document.activeElement; drawer.hidden = false;
    requestAnimationFrame(function () { drawer.classList.add('is-open'); });
    document.body.style.overflow = 'hidden'; $('.drawer__head .icon-btn').focus();
  }
  function closeCart(keepPlace) {
    drawer.classList.remove('is-open'); document.body.style.overflow = '';
    clearTimeout(drawerHideTimer); drawerHideTimer = setTimeout(function () { drawer.hidden = true; }, 250);
    if (keepPlace !== true && lastFocus) lastFocus.focus();
  }
  // "Add a dish from the menu" (empty cart) and "Add more from the menu" (not-sent notice)
  // close the cart and take you to the menu
  $$('[data-go-menu]').forEach(function (a) { a.addEventListener('click', function (e) {
    e.preventDefault(); closeCart(true);
    var menu = $('#menu'), title = $('#menu-title');
    menu.scrollIntoView({ behavior: scrollMode(), block: 'start' });
    title.setAttribute('tabindex', '-1'); title.focus({ preventScroll: true });
  }); });
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $$('[data-close-cart]').forEach(function (b) { b.addEventListener('click', function () { closeCart(); }); });

  function trap(e, panel) {
    var f = $$('button:not([disabled]), input, textarea, a[href]', panel).filter(function (el) { return el.offsetParent; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
  /* ---------- Menu download dialog (footer link) ---------- */
  var menuDl = $('[data-menu-dl]'), menuDlFrom = null;
  function openMenuDl(from) {
    menuDlFrom = from; menuDl.hidden = false;
    requestAnimationFrame(function () { menuDl.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
    $('[data-menu-dl-go]').focus();
  }
  function closeMenuDl() {
    menuDl.classList.remove('is-open'); document.body.style.overflow = '';
    setTimeout(function () { menuDl.hidden = true; }, 250);
    if (menuDlFrom) menuDlFrom.focus();
  }
  if (menuDl) {
    $$('[data-menu-open]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); openMenuDl(a); });
    });
    $$('[data-menu-dl-close]', menuDl).forEach(function (b) { b.addEventListener('click', closeMenuDl); });
    // The download starts from the link itself; close the dialog just after.
    $('[data-menu-dl-go]').addEventListener('click', function () { setTimeout(closeMenuDl, 300); });
  }

  document.addEventListener('keydown', function (e) {
    if (menuDl && !menuDl.hidden) { if (e.key === 'Escape') closeMenuDl(); if (e.key === 'Tab') trap(e, $('.sheet__panel', menuDl)); return; }
    if (!sheet.hidden) { if (e.key === 'Escape') closeSheet(); if (e.key === 'Tab') trap(e, $('.sheet__panel')); return; }
    if (drawer.hidden) return;
    if (e.key === 'Escape') closeCart();
    if (e.key === 'Tab') trap(e, $('.drawer__panel'));
  });

  /* ---------- Send + pay ---------- */
  function rand(n, abc) {
    var out = '', a = new Uint32Array(n);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (var i = 0; i < n; i++) a[i] = Math.random() * 4294967296;
    for (var j = 0; j < n; j++) out += abc.charAt(a[j] % abc.length);
    return out;
  }
  function orderCode() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'SO-' + p(d.getDate()) + p(d.getMonth() + 1) + '-' + rand(5, 'ABCDEFGHJKMNPQRSTUVWXYZ23456789');
  }
  function trackUrl(p) { return location.origin + '/track?o=' + p.code + '&t=' + p.token; }

  // Orders are also saved to our order desk (southery.cloud/kitchen) once storage is set up on Vercel.
  // Until then this stays false and checkout works exactly as before (WhatsApp only).
  var ordersOn = false;
  var payOn = false; // online payment by Razorpay is set up (from /api/orders)
  // One call tells us whether the order desk is on and which dishes the team has switched off (out of stock).
  // It runs on load and again whenever the cart is opened, so a dish that sold out meanwhile drops out.
  function loadDesk() {
    if (!window.fetch) return;
    fetch('/api/orders').then(function (r) { return r.json(); }).then(function (j) {
      var stockWas = JSON.stringify(stockOff);
      if (j.on && !ordersOn && phoneNow()) setTimeout(askOffer, 0);
      ordersOn = !!j.on; stockOff = j.off || {}; codesOn = !!j.codes;
      if (payOn !== !!j.pay) { payOn = !!j.pay; paintPayFirst(totals()); var pp = read('southery-pending', null); if (pp && pp.sent && !sentEl.hidden) showPaid(pp.code, pp.free, pp.token); }
      if (priv) { // a code kept from earlier: still good?
        var kept = priv.code;
        checkCode(kept).then(function (c) {
          if (!priv || priv.code !== kept) return;
          setPriv(c.ok ? { id: 'code', code: kept, pct: c.pct, above: c.above, cap: c.cap, until: c.until } : null); renderCart();
        }, function () {});
      }
      if (storeOff !== !!j.closed) { storeOff = !!j.closed; paintOpen(); }
      var gone = [];
      Object.keys(cart).forEach(function (k) { if (stockOff[cart[k].id]) { gone.push(byId[cart[k].id].name); delete cart[k]; } });
      if (gone.length) {
        save();
        var note = $('[data-stock-note]');
        note.textContent = gone.join(', ') + (gone.length === 1 ? ' is' : ' are') + ' not available right now and ' + (gone.length === 1 ? 'was' : 'were') + ' taken out of your order.';
        note.hidden = false;
      }
      // Redraw the dishes only when stock changed: a redraw drops keyboard focus and reloads the photos
      if (JSON.stringify(stockOff) !== stockWas) renderDishes(); else renderCart();
    }, function () {});
  }
  loadDesk();
  // Always try to save (even if the "is the desk on?" check above hasn't answered yet). Resolves either way.
  function api(data) {
    return new Promise(function (done) {
      try {
        fetch('/api/orders', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
          .then(function () { done(); }, function () { done(); });
      } catch (e) { done(); }
    });
  }
  // Safety net for the desk: send the saved order again before any later step (the desk ignores a duplicate),
  // so an order whose first save was lost (WhatsApp took over the screen, a weak network) still arrives.
  function resave(p) { return p && p.order ? api(p.order) : Promise.resolve(); }
  // the order's token: kept inside the saved order, or on its own in orders from before that (and none if never saved)
  function tokenOf(p) { return p && (p.order ? p.order.token : p.token); }
  function upiLink(amount, code) {
    var q = 'pa=' + UPI.id + '&pn=' + encodeURIComponent(UPI.name) + '&cu=INR';
    if (amount) q += '&am=' + amount.toFixed(2) + '&tn=' + encodeURIComponent('Southery ' + code);
    return 'upi://pay?' + q;
  }
  // The QR library (56 KB) loads only when a payment step is about to show, not on every visit
  var qrWait = null;
  function loadQR(cb) {
    if (typeof qrcode === 'function') { if (cb) cb(); return; }
    if (!qrWait) {
      qrWait = [];
      var sc = document.createElement('script'); sc.src = '/vendor/qrcode.js'; sc.async = true;
      sc.onload = function () { var w = qrWait; qrWait = null; w.forEach(function (f) { f(); }); };
      sc.onerror = function () { qrWait = null; };
      document.head.appendChild(sc);
    }
    if (cb && qrWait) qrWait.push(cb);
  }
  function qrSvg(text) {
    if (typeof qrcode !== 'function') return '';
    var qr = qrcode(0, 'M'); qr.addData(text); qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  }

  // What's missing shows right under its field: at the end of the form it sat out of sight behind the total
  var formErr = $('[data-error]');
  function clearProblem() {
    formErr.hidden = true; formErr.textContent = '';
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); });
  }
  function showProblem(text, field) {
    var box = field.closest('label') || $('.where__pick');
    box.parentNode.insertBefore(formErr, box.nextSibling);
    formErr.hidden = false; formErr.textContent = text;
    if (field.matches('input, textarea')) { field.setAttribute('aria-invalid', 'true'); field.setAttribute('aria-describedby', formErr.id); }
    field.focus({ preventScroll: true });
    box.scrollIntoView({ block: 'center' });
  }
  form.addEventListener('input', clearProblem);

  // The checkout form: returns the customer's details, or shows what's missing and returns null
  function readCheckout() {
    clearProblem();
    var name = form.name.value.trim(), phone = form.phone.value.trim(), addr = form.address.value.trim(), note = form.note.value.trim();
    var problem = !name ? ['Add your name so we know who the order is for.', form.name]
      : phone.replace(/\D/g, '').length < 10 ? ['Add a phone number so our rider can reach you.', form.phone]
      : !addr ? ['Add a delivery address so we know where to bring it.', form.address]
      : !where.zone ? ['Tell us roughly where you are, so we can sort delivery.', $('[data-locate]')]
      : where.km > MAX_KM ? ['We deliver up to ' + MAX_KM + ' km from our Edappally kitchen, and you’re about ' + where.km.toFixed(1) + ' km away. We can’t take this order.', $('[data-locate]')] : null;
    if (problem) { showProblem(problem[0], problem[1]); return null; }
    write('southery-customer', { name: name, phone: phone, address: addr });
    return { name: name, phone: phone, address: addr, note: note };
  }
  // The order as saved to the desk, and its WhatsApp message. msg(paid, paymentId) gives the message lines;
  // with paid, the payment line says it's already paid online.
  function buildOrder(c) {
    var s = totals(), code = orderCode(), free = where.zone === 'free', token = rand(20, 'abcdefghijkmnpqrstuvwxyz23456789');
    var track = ordersOn ? trackUrl({ code: code, token: token }) : null;
    var order = { code: code, token: token, name: c.name, phone: c.phone, address: c.address, note: c.note, zone: where.zone,
      km: where.km, lat: where.lat, lng: where.lng, total: s.t, coupon: s.off ? { id: tierId(s.coupon.tier), code: s.coupon.tier === priv ? priv.code : undefined, pct: s.pct, off: s.off } : null,
      items: s.ls.map(function (l) { return { q: l.q, name: l.d.name, opts: describe(l), amount: l.q * l.unit }; }) };
    function msg(paid, pid) {
      var m = ['Hi Southery, I’d like to place an order.', 'Order ' + code, ''];
      s.ls.forEach(function (l) {
        m.push(l.q + ' × ' + l.d.name + ' — ' + rupee(l.q * l.unit));
        var o = describe(l); if (o) m.push('    ' + o);
      });
      m.push('');
      if (s.off) m.push('Dishes: ' + rupee(s.sum), tierName(s.coupon.tier) + ' (' + pctLabel(s) + '): −' + rupee(s.off));
      m.push((free ? 'Total: ' : 'Food total: ') + rupee(s.t));
      m.push('Delivery: ' + (free ? 'Free (within 3 km)' : where.zone === 'porter' ? 'Porter. I’ll pay the fare to the rider' : 'Not sure of the distance (Porter beyond 3 km, fare paid to the rider)'));
      m.push(paid ? 'Payment: Paid online, ' + rupee(paid) + (pid ? ' (Razorpay ' + pid + ')' : '') : 'Payment: UPI', '');
      m.push('Name: ' + c.name, 'Phone: ' + c.phone, 'Address: ' + c.address);
      if (where.lat != null) m.push('Location: https://maps.google.com/?q=' + where.lat.toFixed(6) + ',' + where.lng.toFixed(6));
      if (c.note) m.push('Note: ' + c.note);
      if (track) m.push('', 'Track this order: ' + track);
      return m.join('\n');
    }
    return { code: code, token: token, free: free, track: track, order: order, msg: msg };
  }

  $('[data-send]').addEventListener('click', function () {
    if (!kitchenStatus().ordering) return;
    var c = readCheckout(); if (!c) return;
    if (needOffer()) { askOffer().then(function () { offer.kind = offer.kind || null; renderCart(); showTotalChange(totals().t, $('[data-pay-err]')); }); return; }
    var b = buildOrder(c);
    // Save to the order desk first, then open WhatsApp: on phones the switch to WhatsApp can freeze this page
    api(b.order);
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(b.msg()), '_blank', 'noopener');

    // We can't see whether they pressed send inside WhatsApp, so ask before showing the payment step.
    write('southery-pending', { code: b.code, free: b.free, token: b.track ? b.token : null, order: b.order });
    notice.hidden = true; pendEl.hidden = false; renderCart();
    $('.drawer__body').scrollTop = 0; $('[data-pending-title]').focus({ preventScroll: true });
  });

  function showPaid(code, free, token) {
    // Ask for the amount in the order they sent, even if the coupon has ended or the cart has changed since
    var o = (read('southery-pending', null) || {}).order, t = o && o.code === code && o.total != null ? o.total : totals().t;
    var pay = $('[data-pay]');
    // Everyone pays for the food now. Beyond 3 km we book Porter once that payment comes through,
    // and the customer pays the delivery fare to the rider (UPI on delivery).
    var link = upiLink(t, code);
    $('[data-sent-title]').textContent = 'Your order is in. Now pay ' + rupee(t) + '.';
    var by = payOn && tokenOf(read('southery-pending', null)) ? '' : ' by UPI';
    $('[data-sent-text]').textContent = free
      ? 'Press send in WhatsApp, then pay' + by + '. We start cooking once it comes through.'
      : 'Press send in WhatsApp, then pay for your food' + by + '. We start cooking and book Porter once it comes through. Pay the delivery fare to the rider.';
    var pend = read('southery-pending', null) || {}, online = payOn && tokenOf(pend) && pend.code === code;
    if (pend.paidOnline && pend.code === code) { paidOnlineView(t, code, token); return; }
    // With Razorpay on, its button is the one gold action and direct UPI stays below as the backup
    pay.innerHTML = (online ? '<div class="pay__online"><button type="button" class="btn btn--gold btn--block" data-rzp data-code="' + code + '">Pay ' + rupee(t) + ' now</button>' +
      '<p>UPI, cards or net banking, through Razorpay. We see your payment straight away.</p><p class="pay__err" data-rzp-err role="alert" hidden></p></div>' +
      '<p class="pay__or">Or pay by UPI directly</p>' : '') +
      '<a class="btn ' + (online ? 'btn--ghost' : 'btn--gold') + ' btn--block pay__app" href="' + link + '">Pay ' + rupee(t) + ' with a UPI app</a>' +
      '<div class="pay__qr"><div class="pay__code" data-qr>' + qrSvg(link) + '</div><p>Or scan with GPay, PhonePe, Paytm or any UPI app.</p></div>';
    loadQR(function () { var q = $('[data-qr]'); if (q && !q.firstChild) q.innerHTML = qrSvg(link); });
    pay.insertAdjacentHTML('beforeend', '<p class="pay__id">UPI ID <b>' + UPI.id + '</b> <button type="button" class="btn btn--ghost btn--xs" data-copy-upi>Copy</button></p><p class="pay__ref">Order reference ' + code + '</p>');
    var claimed = (read('southery-pending', null) || {}).claimed;
    pay.insertAdjacentHTML('beforeend', '<div class="pay__proof"><button type="button" class="btn btn--ghost btn--block" data-paid-proof data-code="' + code + '" data-amount="' + t + '"' + (claimed ? ' hidden' : '') + '>I’ve paid. Send the screenshot</button>' +
      '<p data-proof-note' + (claimed ? '' : ' hidden') + '>Thank you. Attach your payment screenshot in WhatsApp and send it. We’ll confirm once the payment reaches us.</p></div>');
    if (token) pay.insertAdjacentHTML('beforeend', '<a class="btn btn--ghost btn--block pay__track" href="' + trackUrl({ code: code, token: token }) + '" target="_blank" rel="noopener">Follow your order</a>');
    pendEl.hidden = true; sentEl.hidden = false; renderCart(); $('.drawer__body').scrollTop = 0; $('[data-sent-title]').focus({ preventScroll: true });
  }

  // Paid through Razorpay: the payment step becomes a thank-you
  function paidOnlineView(t, code, token) {
    $('[data-sent-title]').textContent = 'Payment received. Thank you.';
    $('[data-sent-text]').textContent = 'We have your ' + rupee(t) + ' and start cooking now.' +
      ((read('southery-pending', null) || {}).free ? '' : ' Beyond 3 km we book Porter now. Pay the delivery fare to the rider.');
    $('[data-pay]').innerHTML = '<p class="pay__ref">Order reference ' + code + '</p>' +
      (token ? '<a class="btn btn--ghost btn--block pay__track" href="' + trackUrl({ code: code, token: token }) + '" target="_blank" rel="noopener">Follow your order</a>' : '');
    pendEl.hidden = true; sentEl.hidden = false; renderCart(); $('.drawer__body').scrollTop = 0; $('[data-sent-title]').focus({ preventScroll: true });
  }

  // Razorpay Standard Checkout. Its script loads only when the customer taps Pay. The amount comes from the
  // order saved on our server (api/pay.js), never from this page, and the server checks Razorpay's signature.
  var rzpWait = null;
  function loadRzp(cb, fail) {
    if (window.Razorpay) return cb();
    if (!rzpWait) {
      rzpWait = [];
      var sc = document.createElement('script'); sc.src = 'https://checkout.razorpay.com/v1/checkout.js'; sc.async = true;
      sc.onload = function () { var w = rzpWait; rzpWait = null; w.forEach(function (f) { f[0](); }); };
      sc.onerror = function () { var w = rzpWait; rzpWait = null; sc.remove(); w.forEach(function (f) { f[1](); }); };
      document.head.appendChild(sc);
    }
    rzpWait.push([cb, fail]);
  }
  function postPay(data) {
    return fetch('/api/pay', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }); });
  }
  // Opens Razorpay for a saved order p. onPaid runs once the server has checked the signature.
  // backup: the words for the other way to pay, shown with every problem.
  function openRzp(p, btn, err, onPaid, backup) {
    var label = btn.textContent;
    var say = function (text) { err.textContent = text; err.hidden = false; btn.disabled = false; btn.textContent = label; };
    err.hidden = true; btn.disabled = true; btn.textContent = 'Opening Razorpay…';
    resave(p).then(function () { return postPay({ code: p.code, token: tokenOf(p) }); }).then(function (o) {
      if (o.error === 'paid') return onPaid(p.order && p.order.total != null ? p.order.total : totals().t);
      // The server's total is the one that counts. If it isn't the one shown (an offer used up meanwhile), show it first.
      if (p.online && (o.error === 'coupon' || (o.order_id && o.amount !== Math.round(p.order.total * 100)))) {
        return askOffer(true).then(function () { if (offer.kind === undefined) offer.kind = null; btn.disabled = false; renderCart(); showTotalChange(totals().t, err); });
      }
      if (!o.order_id) return say(o.error === 'upi only' ? 'This order can’t be paid online. ' + backup : 'We couldn’t start the payment. Please try again. ' + backup);
      loadRzp(function () {
        var rzp = new window.Razorpay({
          key: o.key, order_id: o.order_id, amount: o.amount, currency: o.currency,
          name: 'Southery', description: 'Order ' + p.code, image: location.origin + '/assets/icons/app-icon-192.png',
          prefill: { name: o.name || '', contact: (o.phone || '').replace(/[^\d+]/g, '') },
          notes: { code: p.code }, theme: { color: '#132721' },
          handler: function (r) {
            btn.textContent = 'Checking the payment…';
            postPay({ verify: true, code: p.code, token: tokenOf(p), razorpay_order_id: r.razorpay_order_id,
              razorpay_payment_id: r.razorpay_payment_id, razorpay_signature: r.razorpay_signature }).then(function (v) {
              if (!v.ok) return say('We couldn’t confirm that payment. If money left your account, message us on WhatsApp with order ' + p.code + '.');
              onPaid(Number(o.amount) / 100, r.razorpay_payment_id);
            }, function () { say('We couldn’t reach our server to confirm the payment. If money left your account, message us on WhatsApp with order ' + p.code + '.'); });
          },
          modal: { ondismiss: function () { say('Payment cancelled. You can try again. ' + backup); } }
        });
        rzp.on('payment.failed', function (r) {
          var why = r && r.error && r.error.description;
          err.textContent = 'The payment didn’t go through' + (why ? ': ' + why : '') + '. You can try again. ' + backup; err.hidden = false;
        });
        rzp.open();
      }, function () { say('Razorpay didn’t load. Check your connection. ' + backup); });
    }, function () { say('We couldn’t start the payment. Please try again. ' + backup); });
  }
  // The payment step after a WhatsApp order (the UPI way): Razorpay as well
  function payOnline(btn) {
    var p = read('southery-pending', null);
    if (!p || !tokenOf(p)) return;
    openRzp(p, btn, $('[data-rzp-err]'), function (t) {
      p.paidOnline = true; write('southery-pending', p); paidOnlineView(t, p.code, p.token);
    }, 'Or pay by UPI below.');
  }

  // Pay first (Nisham's flow, 26 Dec 2026): Pay in the cart, then a "Payment received" step with
  // "Send order on WhatsApp". The order is saved first and waits on the desk under Not sent until it's paid.
  $('[data-pay-first]').addEventListener('click', function () {
    if (!kitchenStatus().ordering || this.disabled) return;
    var c = readCheckout(); if (!c) return;
    var btn = this, err = $('[data-pay-err]');
    if (needOffer()) { // the number was typed a moment ago: settle the offer before showing Razorpay
      var before = totals().t; err.hidden = true; btn.disabled = true; btn.textContent = 'Checking your offer…';
      askOffer().then(function () { renderCart(); if (totals().t === before) payFirst(c, btn, err); else showTotalChange(totals().t, err); });
      return;
    }
    payFirst(c, btn, err);
  });
  function needOffer() { var s = totals(); return ordersOn && redeemed && s.sum >= DIRECT.min && !privLive() && !offerKnown(); }
  function showTotalChange(t, err) { err.textContent = 'Your total is now ' + rupee(t) + '. Please check it, then tap again.'; err.hidden = false; }
  function payFirst(c, btn, err) {
    var b = buildOrder(c);
    b.order.online = true;
    // at, cart and msg: enough to show "Payment received" later if this page closes before Razorpay reports back
    var p = { code: b.code, free: b.free, token: b.token, order: b.order, online: true, at: Date.now(), cart: JSON.stringify(cart), msg: b.msg(b.order.total) };
    write('southery-pending', p);
    openRzp(p, btn, err, function (t, pid) {
      p.paidOnline = true; p.amount = t; p.msg = b.msg(t, pid); write('southery-pending', p);
      cart = {}; save(); setRedeemed(false); offer = { key: '' }; form.note.value = ''; renderControls();
      paidFirstView(p);
    }, 'If it keeps failing, message us on WhatsApp.');
  }
  // Paid, but the page closed or reloaded before Razorpay reported back (common when a UPI app takes over the phone):
  // the webhook has marked the order Paid, so ask the server. Checked on load and when the cart opens, for a day.
  function checkLatePaid() {
    var p = read('southery-pending', null);
    if (!p || !p.online || p.paidOnline || !p.order || !window.fetch) return;
    if (!(Date.now() - p.at < 86400000)) { try { localStorage.removeItem('southery-pending'); } catch (e) {} return; }
    fetch('/api/orders?o=' + p.code + '&t=' + p.token).then(function (r) { return r.json(); }).then(function (j) {
      var now = read('southery-pending', null);
      if (!j.paidOnline || !now || now.code !== p.code || now.paidOnline) return;
      now.paidOnline = true; now.amount = now.order.total; write('southery-pending', now);
      offer = { key: '' };
      if (JSON.stringify(cart) === now.cart) { cart = {}; save(); setRedeemed(false); } // leave dishes added since
      renderControls(); paidFirstView(now);
    }, function () {});
  }
  function paidFirstView(p) {
    $('[data-sent-title]').textContent = 'Payment received. Thank you.';
    $('[data-sent-text]').textContent = 'We have your ' + rupee(p.amount) + ' for order ' + p.code + '. Now send your order on WhatsApp, so it reaches our chat with your note.' +
      (p.free ? '' : ' Beyond 3 km we book Porter and you pay the fare to the rider.');
    $('[data-pay]').innerHTML = (p.waSent
      ? '<p class="pay__done">Order sent on WhatsApp. <button type="button" class="btn btn--ghost btn--xs" data-wa-after>Send again</button></p>'
      : '<button type="button" class="btn btn--gold btn--block btn--wa" data-wa-after>Send order on WhatsApp</button>') +
      '<p class="pay__ref">Order reference ' + p.code + '</p>' +
      (p.token ? '<a class="btn btn--ghost btn--block pay__track" href="' + trackUrl({ code: p.code, token: p.token }) + '" target="_blank" rel="noopener">Follow your order</a>' : '');
    pendEl.hidden = true; notice.hidden = true; sentEl.hidden = false; renderCart(); $('.drawer__body').scrollTop = 0; $('[data-sent-title]').focus({ preventScroll: true });
  }

  $('[data-pending-yes]').addEventListener('click', function () {
    var p = read('southery-pending', null) || { code: orderCode(), free: where.zone === 'free' };
    p.sent = true; write('southery-pending', p);
    if (tokenOf(p)) resave(p).then(function () { api({ answer: true, code: p.code, token: tokenOf(p) }); });
    showPaid(p.code, p.free, p.token);
  });
  $('[data-pending-no]').addEventListener('click', function () {
    var p = read('southery-pending', null);
    if (tokenOf(p)) resave(p).then(function () { api({ answer: false, code: p.code, token: tokenOf(p) }); });
    try { localStorage.removeItem('southery-pending'); } catch (e) {}
    pendEl.hidden = true; notice.hidden = false; renderCart();
    $('.drawer__body').scrollTop = 0; notice.setAttribute('tabindex', '-1'); notice.focus({ preventScroll: true });
  });
  // Came back later (reload or a new visit) with an unanswered order: ask again when the cart opens
  // (or, if they already said Yes, show the payment step again)
  (function () {
    var p = read('southery-pending', null);
    if (p && !p.resent) { resave(p); p.resent = true; write('southery-pending', p); }
    if (p && p.online) { // pay first: show the paid step again, or ask the server whether the payment went through
      if (p.paidOnline) paidFirstView(p); else checkLatePaid();
      return;
    }
    if (!p || totals().n === 0) return;
    if (p.sent) showPaid(p.code, p.free, p.token); else { pendEl.hidden = false; renderCart(); }
  })();

  sentEl.addEventListener('click', function (e) {
    // "I've paid. Send the screenshot": open our WhatsApp chat ready for the screenshot,
    // and tell the order desk the customer says they've paid
    var wa = e.target.closest('[data-wa-after]');
    if (wa) {
      var pa = read('southery-pending', null); if (!pa || !pa.msg) return;
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(pa.msg), '_blank', 'noopener');
      if (!pa.waSent) { pa.waSent = true; write('southery-pending', pa); api({ answer: true, code: pa.code, token: tokenOf(pa) }); }
      paidFirstView(pa); return;
    }
    var rb = e.target.closest('[data-rzp]');
    if (rb) { if (!rb.disabled) payOnline(rb); return; }
    var pp = e.target.closest('[data-paid-proof]');
    if (pp) {
      var code = pp.dataset.code, amt = pp.dataset.amount;
      var text = 'Hi Southery, I’ve paid ' + (amt ? rupee(Number(amt)) + ' ' : '') + 'for order ' + code + '. Here is the payment screenshot.';
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      var p = read('southery-pending', null);
      if (p) { p.claimed = true; write('southery-pending', p); if (tokenOf(p)) resave(p).then(function () { api({ claim: 'paid', code: p.code, token: tokenOf(p) }); }); }
      pp.hidden = true; var note = $('[data-proof-note]'); note.hidden = false; note.setAttribute('tabindex', '-1'); note.focus({ preventScroll: true });
      return;
    }
    var b = e.target.closest('[data-copy-upi]'); if (!b) return;
    var done = function () { b.textContent = 'Copied'; };
    if (navigator.clipboard) navigator.clipboard.writeText(UPI.id).then(done, function () {}); else done();
  });

  $('[data-restart]').addEventListener('click', function () {
    // Pay first empties the cart when the payment comes through, so anything in it now was added for the next order
    var was = read('southery-pending', null), next = !!(was && was.online) && totals().n > 0;
    if (!next) { cart = {}; save(); setRedeemed(false); }
    form.note.value = ''; sentEl.hidden = true; $('[data-pay]').innerHTML = '';
    try { localStorage.removeItem('southery-pending'); } catch (e) {}
    renderControls(); if (next) { $('.drawer__head .icon-btn').focus(); return; }
    closeCart();
    document.getElementById('menu').scrollIntoView({ behavior: scrollMode() });
  });

  /* ---------- Floating Menu button ---------- */
  var fab = $('[data-menu-fab]'), pop = $('[data-menu-pop]'), tog = $('[data-menu-toggle]');
  $('[data-menu-list]').innerHTML = CATEGORIES.map(function (c) {
    var n = MENU.filter(function (d) { return d.cat === c.id; }).length;
    return '<li><button type="button" data-jump="' + c.id + '">' + c.name + '<small>' + n + '</small></button></li>';
  }).join('');
  function setPop(open) {
    pop.hidden = !open; tog.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) pop.querySelector('button').focus();
  }
  tog.addEventListener('click', function () { setPop(pop.hidden); });
  pop.addEventListener('click', function (e) {
    var b = e.target.closest('[data-jump]'); if (!b) return;
    active = b.dataset.jump; renderDishes(); setPop(false);
    document.getElementById('menu').scrollIntoView({ behavior: scrollMode() });
    $('#tab-' + active).focus({ preventScroll: true });
  });
  document.addEventListener('click', function (e) { if (!pop.hidden && !fab.contains(e.target)) setPop(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { setPop(false); tog.focus(); } });
  // show the button once the visitor has scrolled past the hero
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { fab.hidden = es[0].isIntersecting; if (!fab.hidden) return; setPop(false); })
      .observe(document.querySelector('.hero'));
  } else fab.hidden = false;

  // fill the Google rating stars the first time the card is seen
  var rating = document.querySelector('[data-rating]');
  if (rating && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; rating.classList.add('is-in'); ro.disconnect(); }, { threshold: 0.6 });
    ro.observe(rating);
  } else if (rating) rating.classList.add('is-in');

  renderWhere();
  // Links like southery.cloud/#menu-biriyani (from the dish pages) open that tab and go straight to the menu.
  // The greeting curtain is skipped for these links (see the inline script in index.html).
  function openFromHash(scroll) {
    var m = /^#menu-([a-z]+)$/.exec(location.hash);
    if (!m || !catById[m[1]]) return false;
    active = m[1]; renderDishes();
    if (scroll) {
      var go = function () { document.getElementById('menu').scrollIntoView(); };
      setTimeout(go, 0);
      if (document.readyState !== 'complete') window.addEventListener('load', go, { once: true }); // again once photos and fonts settle
    }
    return true;
  }
  if (!openFromHash(true)) renderDishes();
  window.addEventListener('hashchange', function () { if (openFromHash(true)) $('#tab-' + active).focus({ preventScroll: true }); });

  /* ---------- Phones and tablets: ☰ menu, dish search, optional bottom bar ----------
     The ☰ button opens a side menu with the page sections and the menu categories. The search bar under the
     header lists matching dishes; choosing one opens its tab, scrolls to it and outlines it briefly.
     BOTTOM_NAV shows the Home / Menu / Cart bar at the bottom of phones and tablets, in place of the floating
     Menu button and the View order bar (desktop keeps those). */
  var BOTTOM_NAV = true; // Nisham chose the bottom bar (option B) on 1 Dec 2026
  if (BOTTOM_NAV) { document.documentElement.classList.add('has-bnav'); $('[data-bnav]').hidden = false; }

  // Motion follows the visitor's setting: smooth scrolling only when reduced motion is off.
  function scrollMode() { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }
  var sStatus = $('[data-search-status]'), foundTimer;
  function say(t) { if (sStatus) { sStatus.textContent = ''; setTimeout(function () { sStatus.textContent = t; }, 50); } }

  // The chosen dish gets a still gold outline (not motion alone), keyboard focus, and a spoken line.
  function jumpToDish(id) {
    var d = byId[id]; if (!d) return;
    active = d.cat; renderDishes();
    var el = dishesEl.querySelector('[data-dish="' + id + '"]');
    if (!el) return;
    el.scrollIntoView({ behavior: scrollMode(), block: 'center' });
    clearTimeout(foundTimer);
    $$('.is-found', dishesEl).forEach(function (x) { x.classList.remove('is-found'); });
    el.classList.add('is-found');
    foundTimer = setTimeout(function () { el.classList.remove('is-found'); }, 2400);
    var b = el.querySelector('button, a'); if (b) b.focus({ preventScroll: true });
    say('Showing ' + d.name + ' in ' + catById[d.cat].name + '.');
  }

  // Search
  var sIn = $('[data-search]'), sOut = $('[data-search-results]'), sEmpty = $('[data-search-empty]'), sHits = [], sOn = -1;
  function searchHide() { sOut.hidden = true; sEmpty.hidden = true; sIn.setAttribute('aria-expanded', 'false'); sIn.removeAttribute('aria-activedescendant'); }
  // Other spellings and Malayalam names people type, and the word our menu uses
  var SAME = { biryani: 'biriyani', briyani: 'biriyani', biriani: 'biriyani', briani: 'biriyani',
    chiken: 'chicken', chikken: 'chicken', kozhi: 'chicken', meen: 'fish', chemmeen: 'prawn', shrimp: 'prawn', porichathu: 'fry',
    pathiri: 'pathal', neypathiri: 'neypathal', neychor: 'neychoru', neichoru: 'neychoru', neichor: 'neychoru', vegetarian: 'veg' };
  function norm(t) {
    return String(t).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/[a-z]+/g, function (w) { return SAME.hasOwnProperty(w) ? SAME[w] : w; });
  }
  function searchRender() {
    var q = norm(sIn.value).trim();
    if (!q) { searchHide(); sHits = []; return; }
    var words = q.split(/\s+/);
    sHits = MENU.filter(function (d) {
      var hay = norm(d.name + ' ' + d.desc + ' ' + (catById[d.cat] ? catById[d.cat].name : ''));
      return words.every(function (w) { return hay.indexOf(w) > -1; });
    }).sort(function (a, b) { return (norm(b.name).indexOf(words[0]) > -1) - (norm(a.name).indexOf(words[0]) > -1); }).slice(0, 8);
    sOn = -1;
    if (!sHits.length) {
      // Empty result: say what happened and offer a way out (see the full menu, or clear the search).
      $('[data-search-q]', sEmpty).textContent = sIn.value.trim();
      sOut.hidden = true; sEmpty.hidden = false; sIn.setAttribute('aria-expanded', 'false');
      say('No dishes match. See the full menu or clear the search.');
      return;
    }
    sOut.innerHTML = sHits.map(function (d, i) {
      return '<li role="option" id="sr-' + i + '" aria-selected="false"><button type="button" tabindex="-1" data-hit="' + d.id + '"><span>' + esc(d.name) + '<small>' + esc(catById[d.cat].name) + '</small></span><b>' + (stockOff[d.id] ? 'Not available' : d.price == null ? 'Ask' : rupee(d.price)) + '</b></button></li>';
    }).join('');
    sEmpty.hidden = true; sOut.hidden = false; sIn.setAttribute('aria-expanded', 'true');
    say(sHits.length + (sHits.length === 1 ? ' dish' : ' dishes') + ' found.');
  }
  function searchPick(id) { searchHide(); sIn.value = ''; sIn.blur(); jumpToDish(id); }
  function searchMark(i) {
    $$('li', sOut).forEach(function (li, k) { li.classList.toggle('is-on', k === i); li.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    if (i > -1) sIn.setAttribute('aria-activedescendant', 'sr-' + i); else sIn.removeAttribute('aria-activedescendant');
  }
  if (sIn) {
    sIn.addEventListener('input', searchRender);
    sIn.addEventListener('focus', function () { document.documentElement.classList.add('is-typing'); if (sIn.value) searchRender(); });
    sIn.addEventListener('blur', function () { document.documentElement.classList.remove('is-typing'); });
    sEmpty.addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
    $('[data-search-clear]').addEventListener('click', function () { sIn.value = ''; searchHide(); sIn.focus(); });
    $('[data-search-all]').addEventListener('click', function () {
      sIn.value = ''; searchHide(); sIn.blur();
      document.getElementById('menu').scrollIntoView({ behavior: scrollMode() });
      $('#tab-' + active).focus({ preventScroll: true });
    });
    sIn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && sHits.length) { e.preventDefault(); sOn = (sOn + 1) % sHits.length; searchMark(sOn); }
      else if (e.key === 'ArrowUp' && sHits.length) { e.preventDefault(); sOn = (sOn - 1 + sHits.length) % sHits.length; searchMark(sOn); }
      else if (e.key === 'Enter' && sHits.length) { e.preventDefault(); searchPick(sHits[Math.max(sOn, 0)].id); }
      else if (e.key === 'Escape') { sIn.value = ''; searchRender(); }
    });
    sOut.addEventListener('mousedown', function (e) { e.preventDefault(); }); // keep focus while choosing
    sOut.addEventListener('click', function (e) { var b = e.target.closest('[data-hit]'); if (b) searchPick(b.dataset.hit); });
    document.addEventListener('click', function (e) { if ((!sOut.hidden || !sEmpty.hidden) && !e.target.closest('[data-search-box]')) searchHide(); });
  }

  // ☰ side menu
  var navSheet = $('[data-navsheet]'), navBtn = $('[data-nav-open]');
  if (navSheet && navBtn) {
    $('[data-nav-cats]').innerHTML = CATEGORIES.map(function (c) { return '<li><button type="button" data-nav-cat="' + c.id + '">' + c.name + '</button></li>'; }).join('');
    // Enters in 200 ms, leaves in 150 ms. Escape works at any moment, even mid-animation, and reopening
    // during the exit cancels the pending hide.
    var navHideTimer;
    var navOpen = function () {
      clearTimeout(navHideTimer);
      navSheet.hidden = false; navBtn.setAttribute('aria-expanded', 'true');
      void navSheet.offsetWidth; navSheet.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      $('.navsheet__main a', navSheet).focus();
    };
    var navClose = function (refocus) {
      navSheet.classList.remove('is-open'); navBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
      clearTimeout(navHideTimer);
      navHideTimer = setTimeout(function () { navSheet.hidden = true; }, 150);
      if (refocus !== false) navBtn.focus();
    };
    navBtn.addEventListener('click', navOpen);
    $$('[data-nav-close]', navSheet).forEach(function (b) { b.addEventListener('click', navClose); });
    $$('[data-nav-go]', navSheet).forEach(function (a) { a.addEventListener('click', function () { navClose(false); }); });
    navSheet.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nav-cat]'); if (!b) return;
      navClose(false); active = b.dataset.navCat; renderDishes();
      document.getElementById('menu').scrollIntoView({ behavior: scrollMode() });
      $('#tab-' + active).focus({ preventScroll: true });
    });
    var dl = $('[data-nav-menu-dl]');
    if (dl) dl.addEventListener('click', function () { navClose(false); var m = $('[data-menu-open]'); if (m) setTimeout(function () { m.click(); }, 160); });
    document.addEventListener('keydown', function (e) {
      if (navSheet.hidden || !navSheet.classList.contains('is-open')) return;
      if (e.key === 'Escape') navClose();
      if (e.key === 'Tab') trap(e, $('.navsheet__panel', navSheet));
    });
  }

  // Bottom bar: Home goes to the top
  var bHome = $('[data-bnav-home]');
  if (bHome) bHome.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: scrollMode() }); });

  /* Background music: "Spice Garden Morning" (forest edition), an original 120 s loop: breeze, leaves, a distant stream, songbirds, a far koel, celesta, soft pads at low volume. Off by default; the header button turns it on.
     Browsers only allow sound after the visitor's first tap or key press, so it starts then.
     The header button turns it off or on; the choice is remembered ('southery-music').
     Web Audio loops the 3 s to 93 s region of the file, which is exactly one seamless cycle. */
  (function () {
    var btn = $('[data-music]'), AC = window.AudioContext || window.webkitAudioContext;
    if (!btn || !AC) { if (btn) btn.hidden = true; return; }
    var SRC = '/assets/audio/southery-spice-garden-v2.mp3', LOOP_START = 3, LOOP_END = 123, VOL = 0.055; /* fixed volume, set here only (halved again on 20 Nov 2026, from 0.11) */
    var ctx, gain, buffer, source, loading = false, playing = false, armed = true;
    var on = false; try { on = localStorage.getItem('southery-music') === 'on'; } catch (e) {}
    function show() { btn.setAttribute('aria-pressed', on ? 'true' : 'false'); btn.classList.toggle('is-playing', playing); btn.title = on ? 'Turn music off' : 'Play music'; }
    function fade(to, secs) { var t = ctx.currentTime; gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(gain.gain.value, t); gain.gain.linearRampToValueAtTime(to, t + secs); }
    function begin() {
      if (!buffer || !on || document.hidden) return;
      if (!source) {
        source = ctx.createBufferSource(); source.buffer = buffer; source.loop = true;
        source.loopStart = LOOP_START; source.loopEnd = LOOP_END; source.connect(gain); source.start(0, LOOP_START);
      }
      if (ctx.state !== 'running') ctx.resume();
      playing = true; fade(VOL, 2.5); show();
    }
    function start() {
      if (!ctx) { ctx = new AC(); gain = ctx.createGain(); gain.gain.value = 0; gain.connect(ctx.destination); }
      if (ctx.state !== 'running') ctx.resume();
      if (buffer) { begin(); return; }
      if (loading) return; loading = true;
      fetch(SRC).then(function (r) { return r.arrayBuffer(); }).then(function (data) {
        return new Promise(function (ok, bad) { ctx.decodeAudioData(data, ok, bad); });
      }).then(function (b) { buffer = b; begin(); }).catch(function () { btn.hidden = true; });
    }
    function stop() {
      playing = false; show();
      if (!ctx) return;
      fade(0, 0.6); setTimeout(function () { if (!playing && ctx.state === 'running') ctx.suspend(); }, 700);
    }
    function firstTouch(e) {
      if (!armed) return; armed = false;
      document.removeEventListener('pointerdown', firstTouch, true); document.removeEventListener('keydown', firstTouch, true);
      if (on && !btn.contains(e.target)) start();
    }
    document.addEventListener('pointerdown', firstTouch, true); document.addEventListener('keydown', firstTouch, true);
    btn.addEventListener('click', function () {
      armed = false; on = !playing;
      try { localStorage.setItem('southery-music', on ? 'on' : 'off'); } catch (e) {}
      if (on) start(); else stop();
      show();
    });
    document.addEventListener('visibilitychange', function () {
      if (!ctx || !on || !buffer) return;
      if (document.hidden) { fade(0, 0.3); setTimeout(function () { if (document.hidden) ctx.suspend(); }, 350); }
      else begin();
    });
    show();
  })();

  /* Phones and tablets: load the story and promise backgrounds only as they come near */
  (function () {
    var secs = document.querySelectorAll('.story, .promise');
    if (!('IntersectionObserver' in window)) { for (var k = 0; k < secs.length; k++) secs[k].classList.add('is-near'); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-near'); io.unobserve(e.target); } });
    }, { rootMargin: '800px 0px' });
    for (var k = 0; k < secs.length; k++) io.observe(secs[k]);
  })();

  /* Open now / closed: shown in Find the kitchen, and in the cart when the kitchen is closed */
  (function () {
    var status = kitchenStatus;
    var now = $('[data-open-now]'), note = $('[data-closed-note]');
    function paint() {
      var s = status(), when = s.next === 'today' ? 'at 11 am' : s.next === 'tomorrow' ? 'tomorrow at 11 am' : s.next + ' at 11 am';
      if (s.off) { // Store OFF on the Order Desk (a holiday): no reopening time, since the team switches it back on
        if (now) { now.hidden = false; now.textContent = ' Closed today for a holiday. We’ll be back soon.'; now.classList.remove('is-open'); }
        if (note) { note.hidden = false; note.textContent = 'We’re closed today for a holiday and can’t take orders right now. Your dishes stay in your cart, so you can send the order when we’re back.'; }
        $('[data-send]').disabled = true; $('[data-pay-first]').disabled = true;
        return;
      }
      if (now) { now.hidden = false; now.textContent = s.open ? ' Open now, until 11 pm. Last orders at 10:45 pm.' : ' Closed now. We open ' + when + '.'; now.classList.toggle('is-open', s.open); }
      if (note) {
        note.hidden = s.ordering;
        note.textContent = s.ordering ? '' : (s.open ? 'We take the last orders at 10:45 pm, and open again ' : 'We’re closed now and open ') + when + '. Your dishes stay in your cart, so you can send the order then.';
      }
      $('[data-send]').disabled = !s.ordering || totals().n === 0; // no orders while closed or after last orders
      $('[data-pay-first]').disabled = !s.ordering || totals().n === 0;
    }
    paintOpen = paint;
    paint(); setInterval(paint, 60000);
  })();

  /* Google Map (about 180 KB and many requests): load it only when the visitor nears the Find us section */
  (function () {
    var f = $('[data-map-src]'); if (!f) return;
    function go() { if (!f.src) f.src = f.getAttribute('data-map-src'); }
    if (!('IntersectionObserver' in window)) { go(); return; }
    var mo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { go(); mo.disconnect(); } }, { rootMargin: '600px 0px' });
    mo.observe(f);
  })();

  /* Greeting curtain on every page load: Introducing, logo (mango leaf), ക്ലൗഡ് കിച്ചൺ, Ordering App (green leaf), then lift. Tap to skip.
     html.greet is set in <head>; the CSS has a failsafe lift if this never runs. */
  (function () {
    var h = document.documentElement, c = $('[data-curtain]');
    if (!c || !/(^| )greet( |$)/.test(h.className)) return;
    var items = c.querySelectorAll('.curtain__word > *'), HOLD = [300, 400, 300, 400], i = 0, t, started = false, lifted = false;
    function lift() {
      if (lifted) return; lifted = true; clearTimeout(t);
      h.classList.add('greet-done');
      setTimeout(function () { h.classList.remove('greet'); h.classList.remove('greet-done'); if (c.parentNode) c.parentNode.removeChild(c); }, 400);
    }
    function next() {
      if (i >= items.length - 1) { lift(); return; }
      items[i].classList.remove('is-on'); i++; items[i].classList.add('is-on');
      c.setAttribute('data-step', i);
      t = setTimeout(next, HOLD[i]);
    }
    function start() { if (started) return; started = true; t = setTimeout(next, HOLD[0]); }
    var logo = c.querySelector('.curtain__logo');
    if (logo.complete) start(); else { logo.addEventListener('load', start); logo.addEventListener('error', start); setTimeout(start, 300); }
    c.addEventListener('click', lift);
  })();

  /* ---------- Add to Home Screen ----------
     Shown once per visit when the visitor reaches the end of the menu (Nisham's choice): every new visit, but not again on a refresh
     (sessionStorage). Never when Southery is already running as an installed app. Chrome and Edge hand us a native install prompt (beforeinstallprompt); there the gold
     button installs. iPhone Safari has no prompt, so the dialog shows the Share > Add to Home Screen steps instead,
     and other browsers get their menu steps. Browsers that can't install at all (Firefox on desktop, in-app browsers)
     never see it. */
  (function () {
    var box = $('[data-install]');
    if (!box) return;
    var ua = navigator.userAgent || '';
    var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    var inApp = /FBAN|FBAV|Instagram|Line\/|; wv\)/i.test(ua);
    var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var android = /Android/i.test(ua);
    var macSafari = /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg\//.test(ua) && !ios;
    var desktopFirefox = /Firefox/.test(ua) && !android;
    var deferred = null, shown = false, from = null;
    // Installed once = never asked again on this device. We know because the browser said so (appinstalled, or the
    // install box was accepted), because Southery was opened from the home screen, or because Chrome lists it
    // (getInstalledRelatedApps, using related_applications in the manifest). iPhone tells us only the second way.
    function installedBefore() { return !!read('southery-installed', null); }
    function markInstalled() { write('southery-installed', { at: Date.now() }); }
    if (standalone) markInstalled();
    function seenThisVisit() { try { return sessionStorage.getItem('southery-install-seen') === '1'; } catch (e) { return false; } }
    var go = $('[data-install-go]'), how = $('[data-install-how]');
    var SHARE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg>';
    var DOTS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="19" r="1.8" fill="currentColor"/></svg>';

    function steps() {
      if (ios) return 'Tap the Share button ' + SHARE + ' at the bottom of Safari, then choose <b>Add to Home Screen</b>.';
      if (android) return 'Tap the menu ' + DOTS + ' in your browser, then choose <b>Add to Home screen</b> or <b>Install app</b>.';
      if (macSafari) return 'In the Safari menu bar, choose <b>File</b>, then <b>Add to Dock</b>.';
      return 'Click the install icon at the right of the address bar, or open the browser menu and choose <b>Install Southery</b>.';
    }
    // One gold "Install now" button everywhere. With the browser's install prompt it installs in one tap;
    // without one (iPhone, or before Chrome/Brave allow it) the tap shows the two steps instead.
    var showSteps = false;
    function render() {
      var steps_ = showSteps && !deferred;
      go.hidden = steps_;
      how.hidden = !steps_;
      if (steps_) how.innerHTML = steps();
      $('[data-install-later]').textContent = steps_ ? 'Got it' : 'Not now';
    }
    function busy() { return (drawer && !drawer.hidden) || !sheet.hidden || (menuDl && !menuDl.hidden) || /(^| )greet( |$)/.test(document.documentElement.className); }
    function open() {
      if (shown || standalone || installedBefore()) return;
      if (busy()) { setTimeout(open, 1500); return; }
      shown = true; from = document.activeElement; render();
      try { sessionStorage.setItem('southery-install-seen', '1'); } catch (e) {}   // once per visit: not again on refresh
      box.hidden = false; requestAnimationFrame(function () { box.classList.add('is-open'); });
      document.body.style.overflow = 'hidden';
      go.focus();
    }
    function close() {
      if (box.hidden) return;
      box.classList.remove('is-open'); document.body.style.overflow = '';
      setTimeout(function () { box.hidden = true; }, 250);
      if (from && from.focus && document.body.contains(from)) from.focus();
    }
    $$('[data-install-close]', box).forEach(function (b) { b.addEventListener('click', close); });
    // Chrome and Brave send their install prompt a little after the page loads (on a first visit, only once the
    // visitor has used the page for a short while). If "Install now" is tapped before it arrives, wait a few seconds
    // for it ("Getting ready…") and install the moment it comes. Only if it doesn't come do the steps show; if it
    // arrives later, the pop-up comes back with a working "Install now". iPhone never sends one, so it goes straight to the steps.
    var waiting = null, wanted = false;
    function install() {
      var p = deferred, r; deferred = null;
      try { r = p.prompt(); } catch (e) { r = Promise.reject(e); }
      // If the browser refuses (too long after the tap), keep the prompt so the next tap on "Install now" works.
      if (r && r.then) r.then(null, function () { deferred = p; showSteps = false; render(); go.focus(); });
      if (p.userChoice) p.userChoice.then(function (c) { if (c && c.outcome === 'accepted') markInstalled(); close(); }, function () {});
    }
    function stopWaiting() { clearTimeout(waiting); waiting = null; go.disabled = false; go.textContent = 'Install now'; }
    go.addEventListener('click', function () {
      wanted = true;
      if (deferred) { install(); return; }
      if (ios || waiting) { if (!waiting) { showSteps = true; render(); $('[data-install-later]').focus(); } return; }
      go.disabled = true; go.textContent = 'Getting ready…';
      waiting = setTimeout(function () { stopWaiting(); showSteps = true; render(); $('[data-install-later]').focus(); }, 4000);
    });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') trap(e, $('.sheet__panel', box));
    });
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault(); deferred = e;
      if (waiting) { stopWaiting(); install(); return; }   // still within the tap, so the browser allows it
      if (!box.hidden) { render(); go.focus(); return; }
      if (wanted) { shown = false; open(); }               // they asked to install earlier; offer it again now it works
    });
    window.addEventListener('appinstalled', function () { deferred = null; markInstalled(); close(); });

    if (standalone || inApp || desktopFirefox || seenThisVisit() || installedBefore()) return;
    if (navigator.getInstalledRelatedApps) {
      navigator.getInstalledRelatedApps().then(function (apps) { if (apps && apps.length) { markInstalled(); shown = true; close(); } }, function () {});
    }
    // Offer it once the visitor has scrolled to the end of the menu (Nisham's choice, 9 Dec 2026): by then they've
    // seen the food, so the offer lands as a convenience rather than an interruption.
    var store = document.getElementById('menu');
    if (!store) return;
    var end = document.createElement('div');
    end.setAttribute('aria-hidden', 'true'); end.style.height = '1px';
    store.appendChild(end);
    function reached() { if (io) io.disconnect(); window.removeEventListener('scroll', onScroll); setTimeout(open, 400); }
    function onScroll() { if (end.getBoundingClientRect().top <= window.innerHeight) reached(); }
    var io = null;
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) reached(); });
      io.observe(end);
    } else window.addEventListener('scroll', onScroll, { passive: true });
  })();
})();
