// Static site builder: `node src/build.js` → ./dist
// No dependencies. Edit copy & business data in src/data.js.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { site, services, extraServiceCards, areas, allAreas, homeFaqs } = require('./data');
const tracking = require('./config');

const ROOT = path.join(__dirname, '..');
const SRC = __dirname;
const OUT = path.join(ROOT, 'dist');

// ------------------------------------------------------------------ helpers
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Display text: escape, then highlight [PLACEHOLDERS]
const t = (s = '') => esc(s).replace(/\[([^\]]+)\]/g, '<mark class="todo">[$1]</mark>');
const stripTodo = (s = '') => String(s).replace(/\s*\[[^\]]+\]/g, '').trim();
const tel = `tel:${site.phoneTel}`;
const addrLine = `${site.street}, ${site.locality}, ${site.town}, ${site.county} ${site.postcode}`;

const P = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  wa: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
  droplet: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M11 8.2l1.9 1.9a2.7 2.7 0 1 1-3.8 0z"/>',
  drain: '<path d="M3 5h9a5 5 0 0 1 5 5v11"/><path d="M3 10h7a2 2 0 0 1 2 2v9"/><path d="M3 3v9"/><path d="M10 21h9"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  boiler: '<rect x="5" y="2" width="14" height="16" rx="2"/><path d="M9 6h6"/><circle cx="12" cy="12" r="2.5"/><path d="M9 22v-4M15 22v-4"/>',
  shower: '<path d="M4 21V7a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4v1"/><path d="M9 8h8"/><path d="M10 12v1M13 12v1M16 12v1M11.5 16v1M14.5 16v1M13 20v1"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  star: '<path class="ico-fill" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  tag: '<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  chevr: '<path d="m9 6 6 6-6 6"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  sparkle: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/>',
};
const ico = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const stars = (n = 5) => `<div class="stars" role="img" aria-label="${n} out of 5 stars">${ico('star').repeat(n)}</div>`;
const photo = (label, ratio, extra = '') => `<div class="photo-ph ${extra}" role="img" aria-label="Photo placeholder: ${esc(label)}"${ratio ? ` style="aspect-ratio:${ratio}"` : ''}>${ico('camera')}<b>Photo placeholder</b><span>${esc(label)}</span></div>`;
const logoMark = `<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#0B1F3A"/><path d="M20 8.5c4.6 5.1 7.5 9 7.5 12.7a7.5 7.5 0 0 1-15 0c0-3.7 2.9-7.6 7.5-12.7z" fill="#E8772E"/><path d="M17 22.5a3.3 3.3 0 0 0 3.3 3.3" stroke="#0B1F3A" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const logo = (extra = '') => `<a class="logo ${extra}" href="/">${logoMark}<span class="logo-txt"><b>Ph Plumbing &amp; Heating</b><small>Yealmpton · Plymouth</small></span></a>`;

const callBtn = (loc, cls = 'btn-outline light', label = `Call ${site.phoneDisplay}`) => `<a class="btn ${cls}" href="${tel}" data-loc="${loc}">${ico('phone')}${label}</a>`;
const quoteBtn = (loc, cls = 'btn-cta', label = 'Get a Free Quote') => `<button type="button" class="btn ${cls}" data-quote data-loc="${loc}">${label}${ico('arrow')}</button>`;
const waBtn = (loc, cls = 'btn-wa') => `<a class="btn ${cls}" href="${site.whatsapp}" target="_blank" rel="noopener" data-loc="${loc}">${ico('wa')}WhatsApp us</a>`;

const trustItems = [
  ['shield', 'Fully insured'],
  ['check', 'Free consultation'],
  ['home', 'Domestic &amp; commercial'],
  ['card', 'Card payments accepted'],
];
const trustStrip = () => `<ul class="trust" aria-label="Why customers trust us">${trustItems.map(([i, l]) => `<li>${ico(i)}${l}</li>`).join('')}
  <li><span class="badge-ph">${ico('star', '')} ${t(site.googleRating)}</span></li>
  <li><span class="badge-ph">${t('[GAS SAFE LOGO + REG No.]')}</span></li></ul>`;

// ------------------------------------------------------------------ quote form
const serviceOpts = [
  ['leak', 'Leak / Burst Pipe', 'droplet'],
  ['blocked', 'Blocked Pipe or Drain', 'drain'],
  ['heating', 'Heating / Boiler', 'flame'],
  ['bathroom', 'Taps / Toilet / Shower', 'shower'],
  ['commercial', 'Commercial Job', 'building'],
  ['other', 'Something else', 'help'],
];
function quoteForm(id, { flat = false, title = 'Get your free quote' } = {}) {
  return `<div class="qf-card${flat ? ' flat' : ''}">
<form class="qf" id="${id}" data-qf novalidate action="${tracking.formEndpoint || '#'}" method="post" enctype="multipart/form-data">
  <p class="qf-title">${title}</p>
  <p class="qf-meta"><span>${ico('clock')}Takes 30 seconds</span><span>${ico('check')}Reply the same working day</span></p>
  <div class="qf-progress" aria-hidden="true"><span></span></div>
  <p class="qf-count" aria-live="polite">Step <b data-qf-num>1</b> of 3</p>

  <fieldset class="qf-step is-active" data-step="1">
    <legend>What do you need?</legend>
    <div class="qf-opts">${serviceOpts.map(([v, l, i]) => `
      <div class="qf-opt"><input type="radio" name="service" value="${l}" id="${id}-s-${v}" required><label for="${id}-s-${v}">${ico(i)}${l}</label></div>`).join('')}
    </div>
    <p class="qf-err" data-err="service">Please choose an option to continue.</p>
  </fieldset>

  <fieldset class="qf-step" data-step="2">
    <legend>Where and how soon?</legend>
    <div class="qf-field"><label for="${id}-pc">Your postcode</label>
      <input type="text" id="${id}-pc" name="postcode" autocomplete="postal-code" placeholder="e.g. PL8 2..." maxlength="9" inputmode="text" autocapitalize="characters" required>
      <p class="qf-err" data-err="postcode">Please enter a valid postcode.</p></div>
    <span class="qf-lbl">How urgent is it?</span>
    <div class="qf-pills">${[['Urgent', 'zap', 'Urgent: it needs sorting ASAP'], ['This week', 'calendar', 'This week'], ['Just getting a quote', 'tag', 'Just getting a quote']].map(([v, i, l]) => `
      <div class="qf-opt"><input type="radio" name="urgency" value="${v}" id="${id}-u-${v.split(' ')[0].toLowerCase()}"><label for="${id}-u-${v.split(' ')[0].toLowerCase()}">${ico(i)}${l}</label></div>`).join('')}
    </div>
    <p class="qf-err" data-err="urgency">Please let us know how urgent it is.</p>
    <div class="qf-nav"><button type="button" class="btn qf-back" data-qf-back aria-label="Back">${ico('left')}</button><button type="button" class="btn btn-cta" data-qf-next>Next${ico('arrow')}</button></div>
  </fieldset>

  <fieldset class="qf-step" data-step="3">
    <legend>Where should we send your quote?</legend>
    <div class="qf-urgent" data-qf-urgent>Urgent? Calling is the fastest way to reach us: <a href="${tel}" data-loc="form-urgent">${site.phoneDisplay}</a></div>
    <div class="qf-row">
      <div class="qf-field"><label for="${id}-name">Your name</label><input type="text" id="${id}-name" name="name" autocomplete="name" required><p class="qf-err" data-err="name">Please tell us your name.</p></div>
      <div class="qf-field"><label for="${id}-tel">Phone number</label><input type="tel" id="${id}-tel" name="phone" autocomplete="tel" inputmode="tel" required><p class="qf-err" data-err="phone">Please enter a valid phone number.</p></div>
    </div>
    <div class="qf-field"><label for="${id}-email">Email <small>(optional)</small></label><input type="email" id="${id}-email" name="email" autocomplete="email"><p class="qf-err" data-err="email">That email doesn’t look quite right.</p></div>
    <div class="qf-field"><label for="${id}-msg">Briefly describe the problem <small>(optional)</small></label><textarea id="${id}-msg" name="message" rows="3" placeholder="e.g. Water dripping through the kitchen ceiling under the bathroom"></textarea></div>
    <div class="qf-field"><label class="qf-file">${ico('upload')}<span data-qf-filename>Add photos <small>(optional, helps us quote)</small></span><input type="file" name="attachment" accept="image/*" multiple aria-label="Upload photos (optional)"></label><p class="qf-err" data-err="file">Photos must be under 10MB in total.</p></div>
    <div class="qf-hp" aria-hidden="true"><label for="${id}-web">Leave this field empty</label><input type="text" id="${id}-web" name="_gotcha" tabindex="-1" autocomplete="off"></div>
    <label class="qf-check"><input type="checkbox" name="consent" value="yes" required><span>I agree to Ph Plumbing &amp; Heating contacting me about my enquiry and storing my details as described in the <a href="/privacy-policy/">privacy policy</a>.</span></label>
    <p class="qf-err" data-err="consent">Please tick the box so we can contact you.</p>
    <input type="hidden" name="_subject" value="New quote request: Ph Plumbing website">
    <input type="hidden" name="page" value="">
    <div class="qf-nav"><button type="button" class="btn qf-back" data-qf-back aria-label="Back">${ico('left')}</button><button type="submit" class="btn btn-cta qf-submit">Send my free quote request</button></div>
    <div class="qf-error" role="alert" data-qf-error>Sorry, something went wrong sending your request. Please call us on <a href="${tel}" data-loc="form-error">${site.phoneDisplay}</a> or <a href="${site.whatsapp}" target="_blank" rel="noopener">WhatsApp us</a>.</div>
    <p class="qf-small">Protected by reCAPTCHA. No spam, no sharing your details.</p>
  </fieldset>

  <div class="qf-done" data-qf-done hidden tabindex="-1">
    <div class="tick">${ico('check')}</div>
    <h3>Thanks<span data-qf-thanksname></span>! We’ve got your request.</h3>
    <p>We’ll get back to you <strong>the same working day</strong> (Mon–Fri, 9am–7pm) with next steps and a clear, no-obligation price.</p>
    <div class="urgent-box"><p>Need us urgently?</p>
      <div class="btn-row" style="justify-content:center">${callBtn('thankyou', 'btn-cta')}${waBtn('thankyou')}</div></div>
  </div>
</form></div>`;
}

// ------------------------------------------------------------------ layout
const navServices = services.map(s => `<a href="/services/${s.slug}/">${ico(s.icon)}${esc(s.name)}</a>`).join('');
const navAreas = areas.map(a => `<a href="/areas/${a.slug}/">${ico('pin')}${esc(a.name)}</a>`).join('');

function header(cur) {
  const cl = p => cur === p ? ' aria-current="page"' : '';
  return `${site.showTopBanner ? `<div class="topbar" data-topbar><div class="wrap"><span>Leak or no heating?</span><a href="${tel}" data-loc="topbar">Call <span class="tb-now">now on </span>${site.phoneDisplay}</a><button class="topbar-x" type="button" aria-label="Dismiss banner" data-topbar-x>${ico('x')}</button></div></div>` : ''}
<header class="hdr"><div class="wrap">
  ${logo()}
  <ul class="nav" aria-label="Main">
    <li><a href="/services/"${cl('/services/')}>Services ${ico('chev')}</a><div class="dd">${navServices}<hr><a href="/services/">${ico('arrow')}All services</a></div></li>
    <li><a href="/areas/"${cl('/areas/')}>Areas ${ico('chev')}</a><div class="dd">${navAreas}<hr><a href="/areas/">${ico('arrow')}All areas we cover</a></div></li>
    <li><a href="/reviews/"${cl('/reviews/')}>Reviews</a></li>
    <li><a href="/projects/"${cl('/projects/')}>Projects</a></li>
    <li><a href="/about/"${cl('/about/')}>About</a></li>
    <li><a href="/contact/"${cl('/contact/')}>Contact</a></li>
  </ul>
  <div class="hdr-actions">
    <a class="hdr-call" href="${tel}" data-loc="header" aria-label="Call ${site.phoneDisplay}"><span class="ico-wrap">${ico('phone')}</span><span class="num"><small>Call for a free quote</small><b>${site.phoneDisplay}</b></span></a>
    ${quoteBtn('header', 'btn-cta hdr-quote', 'Free Quote')}
    <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer" data-menu>${ico('menu')}</button>
  </div>
</div></header>
<div class="drawer" id="drawer" data-drawer aria-hidden="true">
  <div class="drawer-bg" data-menu-close></div>
  <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer-top">${logo()}<button class="menu-btn" type="button" aria-label="Close menu" data-menu-close>${ico('x')}</button></div>
    <nav aria-label="Mobile">
      <a href="/">Home</a>
      <details><summary>Services ${ico('chev')}</summary>${services.map(s => `<a href="/services/${s.slug}/">${esc(s.name)}</a>`).join('')}<a href="/services/">All services</a></details>
      <details><summary>Areas we cover ${ico('chev')}</summary>${areas.map(a => `<a href="/areas/${a.slug}/">${esc(a.name)}</a>`).join('')}<a href="/areas/">All areas</a></details>
      <a href="/reviews/">Reviews</a><a href="/projects/">Projects</a><a href="/about/">About</a><a href="/contact/">Contact</a>
    </nav>
    <div class="drawer-cta">${callBtn('drawer', 'btn-cta btn-block')}${waBtn('drawer', 'btn-wa btn-block')}${quoteBtn('drawer', 'btn-navy btn-block')}</div>
  </div>
</div>`;
}

function footer() {
  return `<footer class="ftr on-dark"><div class="wrap">
  <div class="ftr-grid">
    <div>
      ${logo()}
      <p><strong style="color:#fff">${esc(site.name)}</strong></p>
      <address>${esc(site.street)}<br>${esc(site.locality)}, ${esc(site.town)}<br>${esc(site.county)} ${t(site.postcode)}</address>
      <a class="ftr-call" href="${tel}" data-loc="footer">${site.phoneDisplay}</a><br>
      <a href="mailto:${site.email}">${site.email}</a>
      <p style="margin-top:16px;font-size:.88rem">Fully insured · Free consultations · Debit &amp; credit cards accepted</p>
    </div>
    <div><h2>Services</h2><ul>${services.map(s => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`).join('')}</ul></div>
    <div><h2>Areas we cover</h2><ul>${areas.map(a => `<li><a href="/areas/${a.slug}/">Plumber in ${esc(a.name)}</a></li>`).join('')}<li><a href="/areas/">+ ${allAreas.filter(x => !areas.find(a => a.name === x)).join(', ')}</a></li></ul></div>
    <div><h2>Opening hours</h2>${hoursTable()}<p style="margin-top:14px;font-size:.88rem">${t('[CONFIRM emergency / out-of-hours policy]')}</p></div>
  </div>
  <div class="ftr-bottom">
    <span>© ${new Date().getFullYear()} ${esc(site.name)}. Registered in England &amp; Wales, company no. ${t(site.companyNumber)}.</span>
    <nav aria-label="Legal"><a href="/privacy-policy/">Privacy policy</a><a href="/cookie-policy/">Cookies</a><button type="button" data-cookie-open style="background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0">Cookie settings</button><a href="/contact/">Contact</a></nav>
  </div>
</div></footer>`;
}
function hoursTable() {
  return `<table class="hours"><tbody>${site.hours.map(([d, h], i) => `<tr data-day="${(i + 1) % 7}"><td>${d}</td><td>${h}</td></tr>`).join('')}</tbody></table>`;
}
const mobileBar = `<nav class="mbar" aria-label="Quick contact">
  <a class="m-call" href="${tel}" data-loc="mobile-bar">${ico('phone')}Call</a>
  <a class="m-wa" href="${site.whatsapp}" target="_blank" rel="noopener" data-loc="mobile-bar">${ico('wa')}WhatsApp</a>
  <button class="m-quote" type="button" data-quote data-loc="mobile-bar">Free Quote</button>
</nav>`;
const cookieBanner = `<div class="cookie" data-cookie role="region" aria-label="Cookie notice">
  <p>We use essential cookies to make this site work, and, with your permission, analytics cookies to understand how it’s used. <a href="/cookie-policy/">Cookie policy</a></p>
  <div class="btn-row"><button class="btn btn-navy" type="button" data-cookie-accept>Accept</button><button class="btn btn-outline" type="button" data-cookie-decline>Essential only</button></div>
</div>`;
const dialog = `<dialog class="qdlg" id="quote-dialog" aria-label="Get a free quote"><button class="qdlg-x" type="button" aria-label="Close" data-dlg-close>${ico('x')}</button>${quoteForm('qf-modal')}</dialog>`;

// ------------------------------------------------------------------ schema
const business = () => {
  const b = {
    '@context': 'https://schema.org', '@type': 'Plumber', '@id': `${site.url}/#business`,
    name: site.name, url: site.url + '/', telephone: site.phoneTel, email: site.email,
    image: `${site.url}/assets/img/og-image.jpg`, logo: `${site.url}/assets/img/logo.svg`,
    description: 'Domestic and commercial plumbing and heating in Yealmpton, Plymouth and the South Hams: leak detection, blocked drains, central heating, boiler servicing and repairs. Fully insured. Free consultations.',
    address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: site.locality, addressRegion: site.county, postalCode: stripTodo(site.postcode) || undefined, addressCountry: 'GB' },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '19:00' }],
    openingHours: 'Mo-Fr 09:00-19:00',
    areaServed: allAreas.map(n => ({ '@type': 'Place', name: n === 'South Hams' ? 'South Hams, Devon' : `${n}, Devon` })),
    paymentAccepted: 'Debit card, Credit card', currenciesAccepted: 'GBP',
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Plumbing & heating services', itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${site.url}/services/${s.slug}/` } })) },
  };
  if (tracking.aggregateRating) b.aggregateRating = { '@type': 'AggregateRating', ...tracking.aggregateRating };
  if (tracking.sameAs && tracking.sameAs.length) b.sameAs = tracking.sameAs;
  return b;
};
const faqSchema = faqs => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.filter(([, a]) => !/\[/.test(a)).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbSchema = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: site.url + u })) });

// ------------------------------------------------------------------ page shell
let CSS = fs.readFileSync(path.join(SRC, 'assets/css/styles.css'), 'utf8');
CSS = CSS.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}');
// restore spaces needed in some values after the ":" squeeze (e.g. "a:hover" kept, media queries fine)
const JS_SRC = fs.readFileSync(path.join(SRC, 'assets/js/main.js'), 'utf8');
const jsHash = crypto.createHash('md5').update(JS_SRC).digest('hex').slice(0, 8);

const pages = [];
function page({ path: p, title, meta, body, schema = [], cur, inlineForm = false, crumbs, noindex = false, ogType = 'website' }) {
  const url = site.url + p;
  const ld = [business(), ...schema, ...(crumbs ? [crumbSchema(crumbs)] : [])].map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const cfg = { ga4: tracking.ga4Id, ads: tracking.adsConversions, form: tracking.formEndpoint, recaptcha: tracking.recaptchaSiteKey, email: site.email, phone: site.phoneDisplay };
  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#0B1F3A">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(site.shortName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/assets/img/og-image.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="GB-DEV"><meta name="geo.placename" content="Yealmpton, Plymouth"><meta name="geo.position" content="${site.geo.lat};${site.geo.lng}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS}</style>
<script>document.documentElement.className+=' js';window.PH=${JSON.stringify(cfg)};window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});</script>
${ld}
</head>
<body class="${site.showPlaceholders ? '' : 'no-todo'}">
<a class="skip" href="#main">Skip to content</a>
${header(cur)}
<main id="main">
${body}
</main>
${footer()}
${mobileBar}
${inlineForm ? '' : dialog}
${cookieBanner}
<script src="/assets/js/main.js?v=${jsHash}" defer></script>
</body>
</html>`;
  pages.push([p, html]);
}

// ------------------------------------------------------------------ shared sections
const ctaBand = (h = 'Plumbing problem? Let’s get it sorted.', sub = `Call ${site.phoneDisplay} or get a free quote in 30 seconds.`) => `<section class="cta-band on-dark" aria-label="Get in touch"><div class="wrap">
  <div><h2>${h}</h2><p>${sub}</p></div>
  <div class="btn-row">${callBtn('cta-band', 'btn-outline light btn-lg')}${quoteBtn('cta-band', 'btn-cta btn-lg')}</div>
</div></section>`;

const svcCard = (s, link) => `<a class="card card-hover svc-card reveal" href="${link}"><div class="ico-tile">${ico(s.icon)}</div><h3>${esc(s.name)}</h3><p>${esc(s.card)}</p><span class="link-arrow">Find out more ${ico('arrow')}</span></a>`;
const servicesGrid = () => `<div class="grid g3">${services.map(s => svcCard(s, `/services/${s.slug}/`)).join('')}${extraServiceCards.map(s => svcCard(s, s.link)).join('')}</div>`;

const whyItems = [
  ['check', 'Fixed properly, first time', 'No short-term patch jobs and no surprise bills. We find the real cause and fix it so it stays fixed.'],
  ['award', 'Experienced, highly-trained plumbers', 'You get skilled engineers who have seen it all before and know exactly what they’re doing.'],
  ['gauge', 'Professional-grade equipment', 'The right tools mean faster diagnosis, less disruption and a better finish in your home.'],
  ['shield', 'Fully insured', 'Complete peace of mind every time we’re working in your home or business.'],
  ['tag', 'Free consultation, honest prices', 'Free, no-obligation quotes and competitive, clearly explained prices. No pressure, ever.'],
  ['pin', 'Local to Yealmpton', 'A local business serving local people. Our reputation lives on our neighbours’ recommendations.'],
];
const whySection = () => `<section class="sec sec-navy on-dark" id="why"><div class="wrap">
  <div class="sec-head reveal"><span class="eyebrow">Why choose us</span><h2>Why local people choose Ph Plumbing &amp; Heating</h2><p>We’re the plumber your neighbour recommends, and we work hard to keep it that way.</p></div>
  <div class="why">${whyItems.map(([i, h, p]) => `<div class="why-item reveal"><div class="ico-tile">${ico(i)}</div><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div>
  <div class="sec-foot">${quoteBtn('why')}${callBtn('why')}</div>
</div></section>`;

const howSection = () => `<section class="sec" id="how"><div class="wrap">
  <div class="sec-head center reveal"><span class="eyebrow">How it works</span><h2>Sorted in three simple steps</h2><p>No call centres, no hassle. Just a straightforward local service from start to finish.</p></div>
  <ol class="steps">
    <li class="step reveal"><div class="num">1</div><h3>Call or send a quote request</h3><p>Ring ${site.phoneDisplay}, WhatsApp us a photo, or fill in the 30-second form. We’ll reply the same working day.</p></li>
    <li class="step reveal"><div class="num">2</div><h3>Free consultation &amp; clear price</h3><p>We look at the problem, explain your options in plain English and give you a fixed, honest price before any work starts.</p></li>
    <li class="step reveal"><div class="num">3</div><h3>Job done, tidied up, guaranteed</h3><p>We fix it properly, test everything and leave your home as clean as we found it. ${t('[CONFIRM guarantee / warranty terms]')}</p></li>
  </ol>
  <div class="sec-foot center">${quoteBtn('how')}</div>
</div></section>`;

const reviewCard = i => `<article class="rev"><div style="display:flex;justify-content:space-between;align-items:center">${stars(5)}<span class="rev-g">Google review</span></div>
  <blockquote>${t('[ADD GOOGLE REVIEW: paste the customer’s review text here, word for word.]')}</blockquote>
  <div class="rev-who"><span class="rev-av" aria-hidden="true">${'ABCDEF'[i]}</span><div><strong>${t('[CUSTOMER NAME]')}</strong><small>${t('[TOWN]')} · ${t('[SERVICE]')}</small></div></div></article>`;
const reviewsSection = (n = 6) => `<section class="sec sec-white" id="reviews"><div class="wrap">
  <div class="rev-top"><div class="sec-head reveal"><span class="eyebrow">Reviews</span><h2>What our customers say</h2><p>Real reviews from homeowners and businesses across Yealmpton, Plymouth and the South Hams.</p></div>
    <div class="g-score reveal"><b>${t(site.googleRating)}</b><div>${stars(5)}<small class="muted">${t('[ADD No. OF REVIEWS]')} Google reviews</small></div></div></div>
  <div class="rev-wrap"><div class="rev-track" data-carousel tabindex="0" aria-label="Customer reviews">${Array.from({ length: n }, (_, i) => reviewCard(i)).join('')}</div></div>
  <div class="sec-foot" style="justify-content:space-between"><div class="rev-ctrl"><button type="button" aria-label="Previous reviews" data-car-prev>${ico('left')}</button><button type="button" aria-label="Next reviews" data-car-next>${ico('arrow')}</button></div>
  <a class="link-arrow" href="/reviews/">Read all reviews ${ico('arrow')}</a></div>
</div></section>`;

const projects = [
  ['Leak detection', 'Hidden leak under a kitchen floor', '[EXAMPLE: replace with a real job. Traced and repaired with one small access point. + TOWN]', 'leak'],
  ['Heating', 'Cold radiators brought back to life', '[EXAMPLE: replace with a real job. System cleaned and balanced, with every room heating evenly. + TOWN]', 'heating'],
  ['Bathroom', 'Leaking shower replaced', '[EXAMPLE: replace with a real job. New valve and seals fitted, tested and left spotless. + TOWN]', 'bathroom'],
  ['Commercial', 'Office washroom repairs', '[EXAMPLE: replace with a real job. Completed out of hours with zero disruption to staff. + TOWN]', 'commercial'],
  ['Drains', 'Recurring kitchen blockage', '[EXAMPLE: replace with a real job. Cleared and pipework re-laid with proper fall. + TOWN]', 'drains'],
  ['Boiler', 'Boiler service & repair', '[EXAMPLE: replace with a real job. Fault diagnosed and repaired same visit. + TOWN]', 'heating'],
];
const projectCard = ([cat, h, p, key]) => `<article class="ba-item reveal" data-cat="${key}"><div class="ba-pair">
  <div class="photo-ph" role="img" aria-label="Before photo placeholder: ${esc(h)}"><span class="tag">Before</span>${ico('camera')}<span>${t('[BEFORE PHOTO]')}</span></div>
  <div class="photo-ph" role="img" aria-label="After photo placeholder: ${esc(h)}"><span class="tag after">After</span>${ico('camera')}<span>${t('[AFTER PHOTO]')}</span></div></div>
  <div class="ba-cap"><small class="eyebrow" style="margin-bottom:6px">${cat}</small><h3>${h}</h3><p>${t(p)}</p></div></article>`;
const gallerySection = () => `<section class="sec" id="projects"><div class="wrap">
  <div class="sec-head reveal"><span class="eyebrow">Recent work</span><h2>Before &amp; after: real jobs, done properly</h2><p>A few recent projects from around Yealmpton and Plymouth.</p></div>
  <div class="ba">${projects.slice(0, 3).map(projectCard).join('')}</div>
  <div class="sec-foot"><a class="btn btn-outline" href="/projects/">See more projects${ico('arrow')}</a>${quoteBtn('gallery')}</div>
</div></section>`;

const splitSection = () => `<section class="sec sec-white" id="home-business"><div class="wrap">
  <div class="sec-head center reveal"><span class="eyebrow">Domestic &amp; commercial</span><h2>Plumbing &amp; heating for homes and businesses</h2></div>
  <div class="split">
    <div class="split-card reveal">${photo('Engineer working in a customer’s home (kitchen or bathroom)')}
      <h3>For your home</h3><p>From a dripping tap to a full heating repair, we treat your home with care and leave it spotless.</p>
      <ul class="ticks two">${['Leaks & burst pipes', 'Blocked sinks & toilets', 'Central heating & radiators', 'Boiler servicing & repairs', 'Taps, toilets & showers', 'Leak detection'].map(x => `<li>${ico('check')}${esc(x)}</li>`).join('')}</ul>
      <div class="btn-row">${quoteBtn('split-home', 'btn-cta', 'Get a free home quote')}</div></div>
    <div class="split-card dark on-dark reveal">${photo('Engineer in an office, shop or commercial kitchen')}
      <h3>For your business</h3><p>Reliable plumbing that keeps you trading, with clear quotes, tidy work and minimal disruption.</p>
      <ul class="ticks two">${['Offices & shops', 'Hospitality & kitchens', 'Landlords & letting agents', 'Washrooms & toilets', 'Heating & hot water', 'Card payments & invoices'].map(x => `<li>${ico('check')}${esc(x)}</li>`).join('')}</ul>
      <div class="btn-row">${quoteBtn('split-business', 'btn-cta', 'Get a business quote')}<a class="btn btn-outline" href="/services/commercial-plumbing/">Commercial plumbing</a></div></div>
  </div>
</div></section>`;

const mapBlock = () => `<div class="map" data-map><button class="map-facade" type="button" data-map-load>
  <span class="map-pin">${ico('pin')}</span><b>Based in Yealmpton, near Plymouth</b><span>Tap to load map</span></button></div>`;
const areaLink = n => { const a = areas.find(x => x.name === n); return a ? `<a href="/areas/${a.slug}/">${ico('pin')}${esc(n)}</a>` : `<a href="/areas/#more">${ico('pin')}${esc(n)}</a>`; };
const areasSection = () => `<section class="sec" id="areas"><div class="wrap areas">
  <div class="reveal">${mapBlock()}</div>
  <div class="reveal"><span class="eyebrow">Areas we cover</span><h2>Your local plumber across Plymouth &amp; the South Hams</h2>
    <p class="muted">Based at Orchard Hill in Yealmpton, we’re never far away. We regularly work in:</p>
    <ul class="towns">${allAreas.map(n => `<li>${areaLink(n)}</li>`).join('')}</ul>
    <p class="muted" style="font-size:.95rem">Not sure if we cover you? Just ask, as we’re happy to help wherever we can.</p>
    <div class="btn-row">${quoteBtn('areas')}${callBtn('areas', 'btn-outline')}</div></div>
</div></section>`;

const faqBlock = faqs => `<div class="faq">${faqs.map(([q, a], i) => `<details class="reveal"${i === 0 ? ' open' : ''}><summary>${esc(q)}<span class="pm">${ico('plus')}</span></summary><div class="ans"><p>${t(a)}</p></div></details>`).join('')}</div>`;
const faqSection = (faqs, title = 'Frequently asked questions') => `<section class="sec sec-white" id="faq"><div class="wrap">
  <div class="sec-head center reveal"><span class="eyebrow">FAQ</span><h2>${title}</h2></div>
  ${faqBlock(faqs)}
  <p class="center" style="margin-top:28px">Still got a question? <a href="${tel}" data-loc="faq" style="font-weight:700">Call ${site.phoneDisplay}</a></p>
</div></section>`;

const leakFeature = () => `<section class="sec sec-white" id="leak-detection"><div class="wrap feature">
  <div class="reveal">${photo('Engineer using leak detection equipment, pinpointing a hidden leak')}</div>
  <div class="reveal"><span class="eyebrow">Leak detection specialists</span>
    <h2>Hidden leak? We find it without ripping up your home.</h2>
    <div class="pas">
      <div class="pas-item"><span class="n">01</span><div><h3>The problem</h3><p>A damp patch, dropping boiler pressure or a water bill that keeps climbing, but no obvious leak. Left alone, hidden leaks rot floors, cause mould and get expensive fast.</p></div></div>
      <div class="pas-item"><span class="n">02</span><div><h3>Our approach</h3><p>Instead of guessing and lifting floors, we use professional-grade detection equipment to trace the leak to its exact source.</p></div></div>
      <div class="pas-item res"><span class="n">03</span><div><h3>The result</h3><p>Minimal disruption, a proper repair, and a clear explanation of what happened, so you get your home (and your peace of mind) back.</p></div></div>
    </div>
    <div class="btn-row">${quoteBtn('leak-feature', 'btn-cta', 'Book leak detection')}<a class="btn btn-outline" href="/services/leak-detection/">How it works</a></div>
  </div>
</div></section>`;

const asideCTA = loc => `<aside class="aside">
  <div class="cta-card on-dark"><h3>Get a free, no-obligation quote</h3><p>Tell us what’s wrong and we’ll get back to you the same working day. It takes 30 seconds.</p>
    ${quoteBtn(loc, 'btn-cta')}${callBtn(loc, 'btn-outline light')}${waBtn(loc)}</div>
  <div class="info-card"><h2 class="h3">Why choose us</h2><ul class="ticks" style="margin:0">${['Fixed properly first time', 'Fully insured', 'Free consultation', 'Card payments accepted', 'Local to Yealmpton'].map(x => `<li>${ico('check')}${x}</li>`).join('')}</ul></div>
  <div class="info-card"><h2 class="h3">Opening hours</h2>${hoursTable()}</div>
</aside>`;

const phero = ({ crumbs, h1, lead, eyebrow }) => `<section class="phero on-dark"><div class="wrap">
  <ol class="crumbs">${crumbs.map(([n, u], i) => i === crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${u}">${esc(n)}</a></li>`).join('')}</ol>
  ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}
  <h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}
  <div class="btn-row">${callBtn('page-hero', 'btn-cta')}${quoteBtn('page-hero', 'btn-outline light')}</div>
  ${trustStrip()}
</div></section>`;

// ================================================================== PAGES
// ---- Home
page({
  path: '/', cur: '/', inlineForm: true,
  title: 'Plumber Yealmpton & Plymouth | Ph Plumbing & Heating Services Ltd',
  meta: 'Trusted local plumbing & heating in Yealmpton, Plymouth & the South Hams. Leaks, blocked drains, heating & boiler repairs. Fully insured. Free quotes. Call 07989 910252.',
  schema: [faqSchema(homeFaqs)],
  body: `
<section class="hero on-dark"><div class="wrap">
  <div>
    <span class="hero-kicker"><span class="dot"></span>Local plumbing &amp; heating, based in Yealmpton</span>
    <h1>Trusted Plumbing &amp; Heating in <em>Yealmpton &amp; Plymouth</em></h1>
    <p class="hero-sub">Leaks, blockages, heating and boiler problems sorted properly the first time. Domestic &amp; commercial. Fully insured. Free, no-obligation quotes.</p>
    <div class="btn-row">${callBtn('hero', 'btn-cta btn-lg')}${quoteBtn('hero', 'btn-outline light btn-lg')}</div>
    ${trustStrip()}
    <p class="hero-photo-note">${t('[Optional: hero background photo of the owner/engineer with branded van, Devon setting]')}</p>
  </div>
  <div id="quote">${quoteForm('qf-hero')}</div>
</div></section>

<section class="sec" id="services"><div class="wrap">
  <div class="sec-head reveal"><span class="eyebrow">Our services</span><h2>Whatever the problem, we’ll put it right</h2><p>From an urgent leak to a full heating repair, one reliable local team for your home or business.</p></div>
  ${servicesGrid()}
  <div class="sec-foot">${quoteBtn('services')}<a class="link-arrow" href="/services/">View all services ${ico('arrow')}</a></div>
</div></section>

${leakFeature()}
${whySection()}
${howSection()}
${reviewsSection()}
${gallerySection()}
${splitSection()}
${areasSection()}
${faqSection(homeFaqs)}
${ctaBand()}`,
});

// ---- Services index
page({
  path: '/services/', cur: '/services/',
  title: 'Plumbing & Heating Services Plymouth | Ph Plumbing & Heating',
  meta: 'Leak detection, blocked drains, emergency plumbing, central heating, boiler servicing, bathroom and commercial plumbing across Plymouth, Yealmpton & the South Hams.',
  crumbs: [['Home', '/'], ['Services', '/services/']],
  body: `${phero({ crumbs: [['Home', '/'], ['Services', '/services/']], eyebrow: 'Our services', h1: 'Plumbing &amp; Heating Services in Plymouth', lead: 'One trusted local team for leaks, blockages, heating, boilers and everything in between, for homes and businesses across Yealmpton, Plymouth and the South Hams.' })}
<section class="sec"><div class="wrap">${servicesGrid()}</div></section>
${leakFeature()}
${howSection()}
${faqSection(homeFaqs.slice(0, 5))}
${ctaBand()}`,
});

// ---- Service pages
services.forEach(s => {
  const crumbs = [['Home', '/'], ['Services', '/services/'], [s.name, `/services/${s.slug}/`]];
  const others = services.filter(x => x.slug !== s.slug);
  page({
    path: `/services/${s.slug}/`, cur: '/services/', crumbs, title: s.title, meta: s.meta,
    schema: [faqSchema(s.faqs), { '@context': 'https://schema.org', '@type': 'Service', serviceType: s.name, name: `${s.name} in Plymouth & Yealmpton`, description: s.meta, provider: { '@id': `${site.url}/#business` }, areaServed: allAreas.map(n => ({ '@type': 'Place', name: n })), url: `${site.url}/services/${s.slug}/` }],
    body: `${phero({ crumbs, eyebrow: esc(s.name), h1: esc(s.h1), lead: esc(s.lead) })}
<section class="sec"><div class="wrap layout">
  <div class="prose">
    ${s.urgentNote ? `<div class="note urgent"><p>Water escaping right now? Turn off your stopcock and call us.</p>${callBtn('urgent-note', 'btn-cta')}</div>` : ''}
    <h2>Sound familiar?</h2>
    <p>If you’re dealing with any of these, we can help:</p>
    <ul class="ticks two">${s.problems.map(x => `<li>${ico('check')}${esc(x)}</li>`).join('')}</ul>
    ${photo(s.photo)}
    <h2>How we fix it</h2>
    <ol class="numlist">${s.approach.map(([h, p]) => `<li><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
    ${s.gasNote ? `<div class="note">${t('[CONFIRM: Gas Safe registration number. Only state gas/boiler services you are registered to carry out. Add the Gas Safe logo here.]')}</div>` : ''}
    <h2>What you can expect</h2>
    <ul class="ticks two">${s.benefits.map(x => `<li>${ico('check')}${esc(x)}</li>`).join('')}</ul>
    <div class="note"><strong>Free, no-obligation quote.</strong> You’ll always know the price before we start, with no hidden extras and no pressure.</div>
    <div class="btn-row" style="margin:26px 0 10px">${quoteBtn('service-body')}${callBtn('service-body', 'btn-outline')}</div>
    <h2>${esc(s.name)} questions</h2>
    ${faqBlock(s.faqs)}
    <h2>Areas we cover</h2>
    <p>We provide ${esc(s.name.toLowerCase())} across:</p>
    <ul class="chips">${areas.map(a => `<li><a href="/areas/${a.slug}/">${esc(a.name)}</a></li>`).join('')}<li><a href="/areas/">+ more</a></li></ul>
  </div>
  ${asideCTA('service-aside')}
</div></section>
<section class="sec sec-white"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Other services</span><h2>We can also help with</h2></div>
  <div class="grid g3">${others.slice(0, 3).map(o => svcCard(o, `/services/${o.slug}/`)).join('')}</div>
</div></section>
${ctaBand(`Need ${esc(s.name.toLowerCase())}? Let’s get it sorted.`)}`,
  });
});

// ---- Areas index
page({
  path: '/areas/', cur: '/areas/',
  title: 'Areas We Cover | Plumber Plymouth, Yealmpton & South Hams | Ph Plumbing',
  meta: 'Ph Plumbing & Heating covers Yealmpton, Plymouth, Plympton, Plymstock, Ivybridge, Newton Ferrers, Noss Mayo, Brixton, Wembury, Modbury and the South Hams.',
  crumbs: [['Home', '/'], ['Areas', '/areas/']],
  body: `${phero({ crumbs: [['Home', '/'], ['Areas', '/areas/']], eyebrow: 'Areas we cover', h1: 'Local Plumber for Plymouth &amp; the South Hams', lead: 'Based at Orchard Hill in Yealmpton, we cover homes and businesses across Plymouth and the South Hams, usually closer and quicker than the big firms.' })}
<section class="sec"><div class="wrap">
  <div class="grid g3">${areas.map(a => `<a class="card card-hover svc-card reveal" href="/areas/${a.slug}/"><div class="ico-tile">${ico('pin')}</div><h3>Plumber in ${esc(a.name)}</h3><p>${esc(a.intro.split('. ')[0])}.</p><span class="link-arrow">${esc(a.name)} plumbing ${ico('arrow')}</span></a>`).join('')}</div>
  <div id="more" class="info-card reveal" style="margin-top:28px"><h2 class="h3">We also regularly cover</h2><p class="muted" style="margin-bottom:14px">Noss Mayo, Brixton, Wembury, Modbury and villages across the South Hams. ${t('[CONFIRM full service area]')}</p>
    <div class="btn-row">${quoteBtn('areas-more')}${callBtn('areas-more', 'btn-outline')}</div></div>
</div></section>
${areasSection()}
${ctaBand()}`,
});

// ---- Area pages
areas.forEach(a => {
  const crumbs = [['Home', '/'], ['Areas', '/areas/'], [a.name, `/areas/${a.slug}/`]];
  const faqs = [
    [`Do you cover all of ${a.name}?`, `Yes, we work right across ${a.name} and the surrounding area. If you’re unsure, give us a call and we’ll let you know.`],
    ['Do you charge for quotes?', 'No. Consultations and quotes are free, with no obligation.'],
    ['How quickly can you come out?', 'We reply to every enquiry the same working day and will always give you an honest time for a visit. For urgent problems, call us directly.'],
    ['How can I pay?', 'We accept debit and credit cards.'],
  ];
  page({
    path: `/areas/${a.slug}/`, cur: '/areas/', crumbs, title: a.title, meta: a.meta, schema: [faqSchema(faqs)],
    body: `${phero({ crumbs, eyebrow: `Plumbing &amp; heating in ${esc(a.name)}`, h1: esc(a.h1), lead: esc(a.intro) })}
<section class="sec"><div class="wrap layout">
  <div class="prose">
    <h2>A plumber ${esc(a.name)} can rely on</h2>
    <p>${esc(a.local)}</p>
    <p>Every job comes with the same promise: fixed properly first time, no surprise bills, and your home left tidy.</p>
    ${photo(`Branded van or engineer on a job in ${a.name}`)}
    <h2>Our services in ${esc(a.name)}</h2>
    <div class="grid g2" style="margin:18px 0">${services.map(s => `<a class="card card-hover svc-card" href="/services/${s.slug}/" style="padding:20px"><h3 style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${ico(s.icon)}${esc(s.name)}</h3><p style="margin:0;font-size:.95em">${esc(s.card)}</p></a>`).join('')}</div>
    <h2>What ${esc(a.name)} customers say</h2>
    <div class="grid g2" style="margin:18px 0">${reviewCard(0)}${reviewCard(1)}</div>
    <h2>Questions from ${esc(a.name)} customers</h2>
    ${faqBlock(faqs)}
    <h2>Nearby areas</h2>
    <ul class="chips">${a.nearby.map(n => { const x = areas.find(y => y.name === n); return `<li><a href="${x ? `/areas/${x.slug}/` : '/areas/#more'}">${esc(n)}</a></li>`; }).join('')}</ul>
  </div>
  ${asideCTA('area-aside')}
</div></section>
${ctaBand(`Need a plumber in ${esc(a.name)}?`, `Call ${site.phoneDisplay} or get a free quote in 30 seconds.`)}`,
  });
});

// ---- Reviews
page({
  path: '/reviews/', cur: '/reviews/',
  title: 'Customer Reviews | Ph Plumbing & Heating Yealmpton & Plymouth',
  meta: 'Read genuine Google reviews from Ph Plumbing & Heating customers in Yealmpton, Plymouth and the South Hams. Trusted, local and fully insured.',
  crumbs: [['Home', '/'], ['Reviews', '/reviews/']],
  body: `${phero({ crumbs: [['Home', '/'], ['Reviews', '/reviews/']], eyebrow: 'Reviews', h1: 'What Our Customers Say', lead: 'We’re proud of our reputation with local homeowners and businesses. Here’s what they say about us, in their own words.' })}
<section class="sec"><div class="wrap">
  <div class="stat-row">
    <div class="stat"><b>${t(site.googleRating)}</b><span>Google rating</span></div>
    <div class="stat"><b>${t('[No. REVIEWS]')}</b><span>Google reviews</span></div>
    <div class="stat"><b>${t('[CHECKATRADE etc.]')}</b><span>Other review sites</span></div>
    <div class="stat"><b>${t(site.yearsTrading)}</b><span>Years trading</span></div>
  </div>
  <div class="grid g3">${Array.from({ length: 9 }, (_, i) => reviewCard(i % 6)).join('')}</div>
  <div class="info-card center" style="margin-top:32px"><h2 class="h3">Had work done by us?</h2><p class="muted">We’d really appreciate a quick review. It helps other local people find a plumber they can trust.</p>
    <a class="btn btn-navy" href="${site.googleReviewsUrl}" target="_blank" rel="noopener">${ico('star')}Leave a Google review</a> <span class="muted" style="font-size:.85rem">${t('[ADD GOOGLE REVIEW LINK]')}</span></div>
</div></section>
${ctaBand('Join our happy customers', `Call ${site.phoneDisplay} or get a free quote in 30 seconds.`)}`,
});

// ---- Projects
page({
  path: '/projects/', cur: '/projects/',
  title: 'Our Work | Plumbing & Heating Projects Plymouth | Ph Plumbing',
  meta: 'Before and after photos of recent plumbing, heating, leak detection and commercial projects by Ph Plumbing & Heating across Plymouth and the South Hams.',
  crumbs: [['Home', '/'], ['Projects', '/projects/']],
  body: `${phero({ crumbs: [['Home', '/'], ['Projects', '/projects/']], eyebrow: 'Our work', h1: 'Recent Plumbing &amp; Heating Projects', lead: 'Real jobs for real customers around Yealmpton and Plymouth. Here’s the difference doing it properly makes.' })}
<section class="sec"><div class="wrap">
  <div class="filter" role="group" aria-label="Filter projects" data-filter>${[['all', 'All'], ['leak', 'Leaks'], ['heating', 'Heating & boilers'], ['bathroom', 'Bathrooms'], ['drains', 'Drains'], ['commercial', 'Commercial']].map(([k, l], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>
  <div class="ba">${projects.map(projectCard).join('')}</div>
  <p class="muted center" style="margin-top:26px;font-size:.9rem">${t('[Replace with real before/after photos. Ask customers’ permission and avoid showing house numbers.]')}</p>
</div></section>
${ctaBand('Want results like these?')}`,
});

// ---- About
page({
  path: '/about/', cur: '/about/',
  title: 'About Us | Local Plumber in Yealmpton | Ph Plumbing & Heating',
  meta: 'Meet Ph Plumbing & Heating Services Ltd, a local plumbing and heating company based in Yealmpton, serving Plymouth and the South Hams. Fully insured.',
  crumbs: [['Home', '/'], ['About', '/about/']],
  body: `${phero({ crumbs: [['Home', '/'], ['About', '/about/']], eyebrow: 'About us', h1: 'A Local Firm That Does Things Properly', lead: 'Ph Plumbing &amp; Heating is a Yealmpton-based plumbing and heating company built on doing honest work, at a fair price, for people in our own community.' })}
<section class="sec"><div class="wrap feature">
  <div class="reveal">${photo('Portrait of the owner/engineer, ideally with the branded van')}</div>
  <div class="reveal prose">
    <span class="eyebrow">Our story</span>
    <h2>Hi, I’m ${t(site.ownerName)}</h2>
    <p>${t('[ADD OWNER STORY: how you started, your training and experience, and why you set up the business. 2–3 short, personal paragraphs work best.]')}</p>
    <p>Ph Plumbing &amp; Heating is built on a simple idea: fix things properly the first time, be honest about prices, and treat every home like it’s our own. No patch jobs, no surprise bills, no disappearing acts.</p>
    <p>Today we look after homes and businesses right across Plymouth and the South Hams. ${t('[OPTIONAL: add a genuine line about where your work comes from, e.g. recommendations / repeat customers]')}</p>
    <div class="btn-row">${quoteBtn('about')}${callBtn('about', 'btn-outline')}</div>
  </div>
</div></section>
<section class="sec sec-white"><div class="wrap">
  <div class="stat-row">
    <div class="stat"><b>${t(site.yearsTrading)}</b><span>Years trading</span></div>
    <div class="stat"><b>Fully insured</b><span>For your peace of mind</span></div>
    <div class="stat"><b>${t(site.gasSafe)}</b><span>Gas Safe registered</span></div>
    <div class="stat"><b>${t(site.googleRating)}</b><span>Google rating</span></div>
  </div>
  <div class="info-card"><h2 class="h3">Accreditations &amp; memberships</h2><p class="muted" style="margin:0">${t('[ADD: Gas Safe logo & number, manufacturer approvals (e.g. Worcester Bosch, Vaillant), Checkatrade / TrustATrader / Which? Trusted Traders, insurance details]')}</p></div>
</div></section>
${whySection()}
${ctaBand('Let’s get your problem sorted')}`,
});

// ---- Contact
page({
  path: '/contact/', cur: '/contact/', inlineForm: true,
  title: 'Contact Ph Plumbing & Heating | Free Quote | 07989 910252',
  meta: 'Contact Ph Plumbing & Heating in Yealmpton, Plymouth. Call 07989 910252, WhatsApp us, or request a free quote online. Mon–Fri 9am–7pm.',
  crumbs: [['Home', '/'], ['Contact', '/contact/']],
  body: `${phero({ crumbs: [['Home', '/'], ['Contact', '/contact/']], eyebrow: 'Contact us', h1: 'Get Your Free, No-Obligation Quote', lead: 'Call, WhatsApp or send the form. We reply to every enquiry the same working day.' })}
<section class="sec"><div class="wrap layout">
  <div id="quote">${quoteForm('qf-contact', { flat: true, title: 'Tell us what you need' })}</div>
  <aside class="aside">
    <div class="info-card"><h2 class="h3">Contact details</h2><ul class="nap">
      <li>${ico('phone')}<div><a href="${tel}" data-loc="contact-page" style="font-size:1.2rem">${site.phoneDisplay}</a><br><small class="muted">Fastest for urgent jobs</small></div></li>
      <li>${ico('wa')}<div><a href="${site.whatsapp}" target="_blank" rel="noopener" data-loc="contact-page">WhatsApp us</a><br><small class="muted">Send a photo of the problem</small></div></li>
      <li>${ico('mail')}<div><a href="mailto:${site.email}">${site.email}</a></div></li>
      <li>${ico('pin')}<div><address style="font-style:normal">${esc(site.name)}<br>${esc(site.street)}, ${esc(site.locality)}<br>${esc(site.town)}, ${esc(site.county)} ${t(site.postcode)}</address></div></li>
    </ul></div>
    <div class="info-card"><h2 class="h3">Opening hours</h2>${hoursTable()}<p class="muted" style="font-size:.88rem;margin:12px 0 0">${t('[CONFIRM emergency / out-of-hours policy]')}</p></div>
  </aside>
</div></section>
<section class="sec sec-white" style="padding-top:0;background:transparent"><div class="wrap">${mapBlock()}
  <p style="margin-top:14px"><a class="link-arrow" href="https://www.google.com/maps/dir/?api=1&amp;destination=${site.geo.lat},${site.geo.lng}" target="_blank" rel="noopener">Get directions ${ico('arrow')}</a></p></div></section>`,
});

// ---- Legal
const legal = (p, title, h1, body) => page({ path: p, title, meta: `${h1} for ${site.name}.`, crumbs: [['Home', '/'], [h1, p]], body: `${phero({ crumbs: [['Home', '/'], [h1, p]], h1 })}<section class="sec"><div class="wrap legal prose">${body}</div></section>${ctaBand()}` });
legal('/privacy-policy/', `Privacy Policy | ${site.shortName}`, 'Privacy Policy', `
<p><em>Last updated: ${t('[ADD DATE]')}. Please have this reviewed before launch.</em></p>
<p>${esc(site.name)} (“we”, “us”) is committed to protecting your personal data. This policy explains what we collect, why, and your rights under UK GDPR and the Data Protection Act 2018.</p>
<h2>Who we are</h2><p>${esc(site.name)}, ${esc(site.street)}, ${esc(site.locality)}, ${esc(site.town)}, ${esc(site.county)} ${t(site.postcode)}. Company number ${t(site.companyNumber)}. Contact: <a href="mailto:${site.email}">${site.email}</a> / ${site.phoneDisplay}. ${t('[ADD ICO registration number if applicable]')}</p>
<h2>What we collect</h2><ul><li>Details you give us when you request a quote, call, email or message us: name, phone number, email, postcode, address, a description of the job and any photos you send.</li><li>Website usage data (pages visited, device type) via analytics cookies, only if you consent.</li></ul>
<h2>How we use it</h2><ul><li>To respond to your enquiry and provide quotes (legitimate interests / steps prior to a contract).</li><li>To carry out and invoice work (contract).</li><li>To keep records required by law, e.g. tax and safety records (legal obligation).</li><li>To improve our website (consent, for analytics).</li></ul>
<p>We never sell your data or use it for unrelated marketing.</p>
<h2>Who we share it with</h2><p>Only service providers that help us run the business, such as our form/email provider ${t('[e.g. Formspree]')}, Google (analytics and reCAPTCHA spam protection) and our accountant, all under appropriate data protection terms.</p>
<h2>How long we keep it</h2><p>Enquiries that don’t lead to work are deleted after ${t('[12 months]')}. Customer and job records are kept for up to 6 years for tax purposes.</p>
<h2>Your rights</h2><p>You can ask to access, correct or delete your data, object to or restrict processing, and withdraw consent at any time. Email <a href="mailto:${site.email}">${site.email}</a>. You can also complain to the Information Commissioner’s Office (ico.org.uk).</p>
<h2>reCAPTCHA</h2><p>Our forms use Google reCAPTCHA to prevent spam. Use of reCAPTCHA is subject to Google’s Privacy Policy and Terms of Service.</p>`);
legal('/cookie-policy/', `Cookie Policy | ${site.shortName}`, 'Cookie Policy', `
<p>Cookies are small text files stored on your device. We keep them to a minimum.</p>
<h2>Essential cookies</h2><p>Needed for the site to work, for example remembering your cookie choice and protecting forms from spam (Google reCAPTCHA). These can’t be switched off.</p>
<h2>Analytics &amp; advertising cookies (optional)</h2><p>If you click “Accept”, we use Google Analytics and Google Ads conversion tracking to understand which pages are useful and how people find us. These are only set with your consent.</p>
<h2>Changing your mind</h2><p>You can change your choice at any time using “Cookie settings” in the footer, or by clearing cookies in your browser.</p>
<p><button type="button" class="btn btn-navy" data-cookie-open>Cookie settings</button></p>`);

// ---- 404
page({ path: '/404.html', noindex: true, title: `Page not found | ${site.shortName}`, meta: 'Page not found.', body: `<section class="sec"><div class="wrap center"><span class="eyebrow">404</span><h1>Sorry, that page has sprung a leak</h1><p class="muted">The page you’re looking for doesn’t exist. Try the homepage, or get in touch.</p><div class="btn-row" style="justify-content:center">${callBtn('404', 'btn-cta')}<a class="btn btn-outline" href="/">Back to home</a></div></div></section>` });

// ================================================================== WRITE
fs.rmSync(OUT, { recursive: true, force: true });
const copyDir = (from, to) => { fs.mkdirSync(to, { recursive: true }); for (const f of fs.readdirSync(from)) { const s = path.join(from, f), d = path.join(to, f); fs.statSync(s).isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d); } };
copyDir(path.join(SRC, 'assets'), path.join(OUT, 'assets'));
fs.rmSync(path.join(OUT, 'assets/css'), { recursive: true, force: true }); // CSS is inlined
for (const [p, html] of pages) {
  const file = p.endsWith('.html') ? path.join(OUT, p) : path.join(OUT, p, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(([p]) => !p.endsWith('.html')).map(([p]) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : p.split('/').length > 3 ? '0.7' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
fs.copyFileSync(path.join(ROOT, 'vercel.json'), path.join(OUT, 'vercel.json'));
fs.copyFileSync(path.join(ROOT, '_headers'), path.join(OUT, '_headers'));
fs.copyFileSync(path.join(ROOT, '.htaccess'), path.join(OUT, '.htaccess'));
console.log(`Built ${pages.length} pages → dist/`);
