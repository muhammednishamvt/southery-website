#!/usr/bin/env node
// Builds the policy pages: terms.html, privacy.html, refunds.html, delivery.html, contact.html
// (served as /terms, /privacy, /refunds, /delivery, /contact). Edit the words here, then run:
//   node scripts/policies.js
// Business details below are Nisham's; keep them in step with app.js and index.html.
var fs = require('fs'), path = require('path');
var ROOT = path.join(__dirname, '..');

var BIZ = {
  name: 'Southery', legal: 'Southery Kitchen LLP',
  address: 'SNRA 27, Ground Floor, Sahrdaya Nagar Road, Edappally, Cochin, Keralam 682024',
  phone: '+91 86100 71212', wa: '918610071212', email: 'southerykitchen@gmail.com',
  updated: '28 December 2026'
};
var WA = '<a href="https://wa.me/' + BIZ.wa + '">WhatsApp ' + BIZ.phone + '</a>';
var MAIL = '<a href="mailto:' + BIZ.email + '">' + BIZ.email + '</a>';

var PAGES = [
  { file: 'terms', title: 'Terms of service', desc: 'The terms for ordering from Southery, a Malabar cloud kitchen in Edappally, Kochi.',
    body: [
      ['Who we are', '<p>Southery is a delivery-first Malabar cloud kitchen run by ' + BIZ.legal + ', ' + BIZ.address + '. These terms apply when you order from us through southery.cloud or directly on WhatsApp.</p>'],
      ['Placing an order', '<p>You build your order on southery.cloud and send it to our kitchen on WhatsApp. An order is accepted when we confirm it on WhatsApp. We cook to order, so please check your dishes, address and phone number before you send it.</p><p>We take orders Tuesday to Sunday, 11 am to 11 pm (India time), with last orders at 10:45 pm. We are closed on Mondays.</p>'],
      ['Prices and payment', '<p>Prices are listed on our menu in Indian rupees. Some dishes, such as mutton, fish and prawns biriyani, are priced on request; we confirm the price on WhatsApp before you pay.</p><p>You pay for the food online, in the cart, before we cook it. Payments are taken only through our payment partner Razorpay, by UPI, debit or credit card, or net banking. After paying, you send your order to us on WhatsApp. We do not take cash on delivery.</p><p>Online payments are processed securely by Razorpay. Your order is confirmed once your payment is confirmed. If a payment fails or is cancelled, no order is placed, and you can try again. Any discount or coupon is shown in the cart and taken off before you pay.</p><p>For deliveries by Porter, the delivery fare is separate and is paid to the rider; it is never added to your food bill and is never charged through Razorpay.</p>'],
      ['Availability', '<p>Our dishes are cooked in small batches. If a dish runs out after you order, we will tell you on WhatsApp and offer a replacement or a refund for it.</p>'],
      ['Cancellations and refunds', '<p>See our <a href="/refunds">refund and cancellation policy</a>.</p>'],
      ['Delivery', '<p>See our <a href="/delivery">delivery policy</a>.</p>'],
      ['Allergies and dietary needs', '<p>Our kitchen handles meat, fish, seafood, dairy, nuts and gluten. If you have an allergy, tell us in the order note or on WhatsApp before you pay, and we will tell you honestly what we can and cannot promise.</p>'],
      ['Our responsibility', '<p>We take care with every order. If something goes wrong, our responsibility is limited to the value of the affected order. Nothing in these terms limits any right you have under Indian consumer law.</p>'],
      ['Changes and governing law', '<p>We may update these terms; the date below shows the latest version. These terms are governed by the laws of India, and any dispute is subject to the courts of Kochi, Kerala.</p>'],
      ['Contact', '<p>' + WA + ' &middot; ' + MAIL + '</p>']
    ] },
  { file: 'privacy', title: 'Privacy policy', desc: 'How Southery collects, uses and protects your details when you order.',
    body: [
      ['What we collect', '<p>When you order, we collect your name, phone number, delivery address and the dishes you choose. If you tap “Use my location”, we also receive your approximate location to work out the delivery distance. When you message us on WhatsApp, we see your WhatsApp name and number.</p>'],
      ['Why we use it', '<p>We use your details only to cook and deliver your order, confirm payment, share your order status, answer your questions, and occasionally ask for a review of an order you received. Your phone number also tells us whether an offer for a first or second order applies, and after your first order we may send you one thank-you message with an offer for your next. We do not sell your details, and we do not send you other marketing messages unless you ask for them.</p>'],
      ['Who we share it with', '<p>We share what is needed to complete your order: your name, phone and address with our delivery partner (Porter) when we send your order with them, and payment details with our payment partner (Razorpay) or your UPI app. Card and bank details are handled by the payment partner; we never see or store them.</p>'],
      ['Stored on your phone', '<p>southery.cloud keeps your cart and your name, phone and address in your own browser, so you don’t have to type them again. You can clear them at any time by clearing the site’s data in your browser.</p>'],
      ['How long we keep it', '<p>Order records are kept for about 100 days for our accounts and to help with any issue, then deleted from our order system. WhatsApp chats stay in our WhatsApp Business account.</p>'],
      ['Your choices', '<p>You can ask us what details we hold about you, ask us to correct them, or ask us to delete them, by messaging ' + WA + ' or writing to ' + MAIL + '.</p>'],
      ['Contact', '<p>' + BIZ.legal + ', ' + BIZ.address + '.</p>']
    ] },
  { file: 'refunds', title: 'Refund and cancellation policy', desc: 'When you can cancel a Southery order, and how refunds work.',
    body: [
      ['Cancelling an order', '<p>You can cancel a paid order for a full refund until we start cooking it. Message us on ' + WA + ' as soon as you can. Once your order is being prepared, it can no longer be cancelled, because we cook every order fresh for you.</p>'],
      ['When we cancel', '<p>If we can’t fulfil your order, for example because a dish has run out or your address is beyond our delivery area, we will tell you on WhatsApp and refund you in full for anything we can’t send.</p>'],
      ['If something is wrong', '<p>If a dish is missing, wrong, spilled, or not up to our standard, message us on ' + WA + ' within one hour of delivery, with a photo. We will replace the affected item or refund it.</p>'],
      ['How refunds are paid', '<p>Refunds go back to the original payment method within 5 to 7 working days of our confirming them. Payments made through Razorpay are refunded to the same card, bank account or UPI account you paid with. We refund the amount you actually paid, after any discount.</p>'],
      ['If a payment fails', '<p>If money leaves your account but your payment does not go through, or no order is confirmed, it is usually returned to you automatically by your bank or by Razorpay within 5 to 7 working days. If it is not, message us on ' + WA + ' with your order reference or a screenshot, and we will check and refund it.</p>'],
      ['Delivery fares', '<p>Porter delivery fares are paid directly to the rider and are not refunded by Southery once the order has been delivered.</p>']
    ] },
  { file: 'delivery', title: 'Delivery policy', desc: 'Where Southery delivers in Kochi, delivery charges, and pickup.',
    body: [
      ['Where we deliver', '<p>We cook in Edappally and deliver up to 25 km from our kitchen.</p>'],
      ['Delivery charges', '<p>Delivery is free within 3 km of the kitchen. Further away, up to 25 km, we send your order with Porter, and you pay the delivery fare to the rider when it arrives, by UPI. The fare is set by Porter and is never added to your food bill.</p>'],
      ['When it arrives', '<p>We cook to order, and we share an estimated time on WhatsApp when we confirm your order. For Porter deliveries, we book the rider once your food payment is confirmed. You can follow your order on the tracking link in your WhatsApp message.</p>'],
      ['Pickup', '<p>You can also pick up your order from our kitchen at ' + BIZ.address + '. We will tell you on WhatsApp when it is ready.</p>'],
      ['Hours', '<p>Tuesday to Sunday, 11 am to 11 pm, with last orders at 10:45 pm. Closed on Mondays.</p>'],
      ['If you are not available', '<p>Please keep your phone with you. If the rider cannot reach you, we will try to contact you on WhatsApp; an order that cannot be delivered for this reason cannot be refunded.</p>']
    ] },
  { file: 'contact', title: 'Contact us', desc: 'Reach Southery, the Malabar cloud kitchen in Edappally, Kochi.',
    body: [
      ['Talk to us', '<p>The quickest way to reach us is WhatsApp. We reply during kitchen hours.</p><ul><li>' + WA + '</li><li>Call ' + BIZ.phone + '</li><li>Email ' + MAIL + '</li></ul>'],
      ['Our kitchen', '<p>' + BIZ.legal + '<br>' + BIZ.address + '</p>'],
      ['Hours', '<p>Tuesday to Sunday, 11 am to 11 pm, with last orders at 10:45 pm. Closed on Mondays.</p>']
    ] }
];

var NAV = '<nav class="dp-more" aria-label="All policies"><h2>Policies</h2><ul>' +
  PAGES.map(function (p) { return '<li><a href="/' + p.file + '">' + p.title + '</a></li>'; }).join('') + '</ul></nav>';

PAGES.forEach(function (p) {
  var html = '<!doctype html>\n<!-- Built by scripts/policies.js. Edit that, not this file. -->\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">\n' +
    '<title>' + p.title + ' — Southery</title>\n<meta name="description" content="' + p.desc + '">\n' +
    '<link rel="canonical" href="https://southery.cloud/' + p.file + '">\n<meta name="theme-color" content="#132721">\n' +
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="preload" href="/assets/fonts/cabinet-800.woff2" as="font" type="font/woff2" crossorigin>\n' +
    '<link rel="stylesheet" href="/styles.css">\n</head>\n<body class="dp">\n<a class="skip" href="#main">Skip to the content</a>\n' +
    '<header class="dp-top wrap"><a href="/" class="dp-top__logo"><img src="/assets/logo/southery-script-ivory.svg" alt="Southery home" width="150" height="30"></a><a class="btn btn--gold btn--sm" href="/#menu">See the menu</a></header>\n' +
    '<main class="wrap dp-main" id="main">\n<nav class="dp-crumbs" aria-label="Breadcrumb"><a href="/">Southery</a> <span aria-hidden="true">/</span> <span aria-current="page">' + p.title + '</span></nav>\n' +
    '<article class="pane dp-intro dp-policy" aria-labelledby="dp-title"><h1 id="dp-title" class="h2">' + p.title + '</h1>\n' +
    p.body.map(function (s) { return '<h2>' + s[0] + '</h2>' + s[1]; }).join('\n') +
    '\n<p class="dp-policy__date">Last updated ' + BIZ.updated + '.</p></article>\n' + NAV + '\n</main>\n' +
    '<footer class="dp-foot wrap"><p>' + BIZ.legal + '. ' + BIZ.address + '. ' + WA + '</p>' + '<nav aria-label="Policies"><ul class="footer__policies"><li><a href="/terms">Terms</a></li><li><a href="/privacy">Privacy</a></li><li><a href="/refunds">Refunds &amp; Cancellation</a></li><li><a href="/delivery">Delivery</a></li><li><a href="/contact">Contact</a></li></ul></nav>' + '</footer>\n</body>\n</html>\n';
  fs.writeFileSync(path.join(ROOT, p.file + '.html'), html);
});
console.log('Wrote ' + PAGES.map(function (p) { return p.file + '.html'; }).join(', '));
