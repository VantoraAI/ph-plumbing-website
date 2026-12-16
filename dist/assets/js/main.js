/* Ph Plumbing & Heating: site JS (no dependencies, ~6KB min) */
(function () {
  'use strict';
  var PH = window.PH || {};
  var d = document;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------------- Tracking (GA4 / Google Ads / GTM ready) ----------------
     Every event is pushed to dataLayer (use in GTM) and sent via gtag if loaded.
     Events: phone_click, whatsapp_click, quote_open, form_start, form_step, form_submit, generate_lead */
  function track(event, params) {
    params = params || {};
    params.page_path = location.pathname;
    window.dataLayer.push(Object.assign({ event: event }, params));
    if (typeof window.gtag === 'function') {
      gtag('event', event, params);
      var conv = PH.ads && PH.ads[event];
      if (conv) gtag('event', 'conversion', { send_to: conv });
    }
  }
  window.phTrack = track;

  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var loc = a.getAttribute('data-loc') || 'other';
    if (href.indexOf('tel:') === 0) track('phone_click', { link_location: loc });
    else if (href.indexOf('wa.me') > -1) track('whatsapp_click', { link_location: loc });
    else if (href.indexOf('mailto:') === 0) track('email_click', { link_location: loc });
  });

  /* ---------------- Consent + analytics loader ---------------- */
  var cookie = $('[data-cookie]');
  function loadAnalytics() {
    if (!PH.ga4 || window.__ga) return;
    window.__ga = 1;
    gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
    var s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + PH.ga4; d.head.appendChild(s);
    gtag('js', new Date()); gtag('config', PH.ga4);
    var adsIds = {}; Object.keys(PH.ads || {}).forEach(function (k) { adsIds[PH.ads[k].split('/')[0]] = 1; });
    Object.keys(adsIds).forEach(function (id) { gtag('config', id); });
  }
  var choice = LS.get('ph_consent');
  if (choice === 'yes') loadAnalytics();
  else if (!choice && cookie) setTimeout(function () { cookie.classList.add('show'); }, 1200);
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-accept],[data-cookie-decline],[data-cookie-open]');
    if (!t || !cookie) return;
    if (t.hasAttribute('data-cookie-open')) { cookie.classList.add('show'); return; }
    var yes = t.hasAttribute('data-cookie-accept');
    LS.set('ph_consent', yes ? 'yes' : 'no');
    cookie.classList.remove('show');
    if (yes) loadAnalytics();
  });

  /* ---------------- Top banner ---------------- */
  var bar = $('[data-topbar]');
  if (bar) {
    try { if (sessionStorage.getItem('ph_banner') === 'x') bar.classList.add('is-hidden'); } catch (e) {}
    var bx = $('[data-topbar-x]', bar);
    if (bx) bx.addEventListener('click', function () { bar.classList.add('is-hidden'); try { sessionStorage.setItem('ph_banner', 'x'); } catch (e) {} });
  }

  /* ---------------- Mobile drawer ---------------- */
  var drawer = $('[data-drawer]'), menuBtn = $('[data-menu]');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
    d.body.style.overflow = open ? 'hidden' : '';
    if (open) { var f = $('nav a', drawer); if (f) f.focus(); } else if (menuBtn) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setDrawer(true); });
  $$('[data-menu-close]').forEach(function (b) { b.addEventListener('click', function () { setDrawer(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) setDrawer(false); });

  /* ---------------- Quote buttons: inline form or modal ---------------- */
  var dlg = $('#quote-dialog');
  var inline = $('#quote');
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-quote]');
    if (!b) return;
    track('quote_open', { link_location: b.getAttribute('data-loc') || 'other' });
    if (drawer && drawer.classList.contains('is-open')) setDrawer(false);
    if (inline) {
      inline.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var first = $('input:not([type=hidden])', inline);
      setTimeout(function () { if (first) first.focus({ preventScroll: true }); }, 500);
    } else if (dlg && dlg.showModal) {
      dlg.showModal();
    } else {
      location.href = '/contact/#quote';
    }
  });
  if (dlg) {
    $('[data-dlg-close]', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var rv = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* ---------------- Reviews carousel ---------------- */
  $$('[data-carousel]').forEach(function (tr) {
    var sec = tr.closest('section');
    var step = function (dir) { var c = tr.querySelector('.rev'); tr.scrollBy({ left: dir * (c ? c.offsetWidth + 16 : 300), behavior: 'smooth' }); };
    var p = $('[data-car-prev]', sec), n = $('[data-car-next]', sec);
    if (p) p.addEventListener('click', function () { step(-1); });
    if (n) n.addEventListener('click', function () { step(1); });
  });

  /* ---------------- Map facade (loads Google Map on demand) ---------------- */
  $$('[data-map-load]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = d.createElement('iframe');
      f.src = 'https://maps.google.com/maps?q=50.3555558,-3.9752576&z=11&output=embed';
      f.title = 'Map showing Ph Plumbing & Heating in Yealmpton, Plymouth';
      f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      btn.parentNode.replaceChild(f, btn);
    });
  });

  /* ---------------- Projects filter ---------------- */
  var filt = $('[data-filter]');
  if (filt) filt.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var f = b.getAttribute('data-f');
    $$('button', filt).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    $$('.ba-item').forEach(function (it) { it.style.display = (f === 'all' || it.getAttribute('data-cat') === f) ? '' : 'none'; });
  });

  /* ---------------- Today's hours highlight ---------------- */
  var day = new Date().getDay();
  $$('.hours tr[data-day="' + day + '"]').forEach(function (tr) { tr.classList.add('today'); });

  /* ---------------- Multi-step quote form ---------------- */
  var recaptchaLoaded = false;
  function loadRecaptcha() {
    if (!PH.recaptcha || recaptchaLoaded) return;
    recaptchaLoaded = true;
    var s = d.createElement('script'); s.src = 'https://www.google.com/recaptcha/api.js?render=' + PH.recaptcha; s.async = true; d.head.appendChild(s);
  }
  function getToken() {
    return new Promise(function (res) {
      if (!PH.recaptcha || !window.grecaptcha) return res('');
      grecaptcha.ready(function () { grecaptcha.execute(PH.recaptcha, { action: 'quote' }).then(res, function () { res(''); }); });
    });
  }
  var PC = /^[A-Z]{1,2}[0-9][A-Z0-9]?\s*[0-9][A-Z]{2}$/i;

  $$('[data-qf]').forEach(function (form) {
    var steps = $$('.qf-step', form), cur = 1, started = false;
    var bar = $('.qf-progress span', form), num = $('[data-qf-num]', form);
    var startedAt = 0;

    function start() {
      if (started) return; started = true; startedAt = Date.now();
      track('form_start', { form_id: form.id });
      loadRecaptcha();
    }
    form.addEventListener('focusin', start);
    form.addEventListener('change', start);

    function err(name, show) {
      var e = $('[data-err="' + name + '"]', form); if (e) e.classList.toggle('show', !!show);
      var f = form.elements[name];
      if (f && f.classList) f.classList.toggle('is-invalid', !!show);
      return !show;
    }
    function go(n) {
      cur = n;
      form.classList.add('stepped');
      steps.forEach(function (s) { s.classList.toggle('is-active', +s.getAttribute('data-step') === n); });
      bar.style.width = (n / 3 * 100) + '%';
      num.textContent = n;
      track('form_step', { form_id: form.id, step: n });
      var urgent = $('[data-qf-urgent]', form);
      if (urgent) urgent.classList.toggle('show', (form.elements.urgency.value || '') === 'Urgent');
      var f = $('.qf-step.is-active input:not([type=radio]), .qf-step.is-active textarea', form);
      if (f && n > 1 && window.innerWidth > 1023) f.focus({ preventScroll: true });
      var card = form.closest('.qf-card');
      if (card && window.innerWidth < 1024) { var r = card.getBoundingClientRect(); if (r.top < 0) card.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
    function valid(n) {
      var ok = true;
      if (n === 1) ok = err('service', !form.elements.service.value);
      if (n === 2) {
        var pc = form.elements.postcode.value.trim();
        ok = err('postcode', !PC.test(pc)) & err('urgency', !form.elements.urgency.value);
        ok = !!ok;
        if (PC.test(pc)) form.elements.postcode.value = pc.toUpperCase().replace(/\s*(\d[A-Z]{2})$/i, ' $1');
      }
      if (n === 3) {
        var em = form.elements.email.value.trim(), ph = form.elements.phone.value.replace(/[^\d+]/g, '');
        var files = form.elements.attachment.files || [], size = 0;
        for (var i = 0; i < files.length; i++) size += files[i].size;
        ok = [
          err('name', form.elements.name.value.trim().length < 2),
          err('phone', ph.replace(/\D/g, '').length < 10),
          err('email', em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)),
          err('file', size > 10 * 1024 * 1024),
          err('consent', !form.elements.consent.checked),
        ].every(Boolean);
      }
      if (!ok) { var first = $('.is-invalid', form); if (first && first.focus) first.focus(); }
      return ok;
    }

    // Step 1: auto-advance on choice
    $$('input[name=service]', form).forEach(function (r) {
      r.addEventListener('change', function () { err('service', false); setTimeout(function () { go(2); }, 180); });
    });
    $$('input[name=urgency]', form).forEach(function (r) { r.addEventListener('change', function () { err('urgency', false); }); });
    $$('[data-qf-next]', form).forEach(function (b) { b.addEventListener('click', function () { if (valid(cur)) go(cur + 1); }); });
    $$('[data-qf-back]', form).forEach(function (b) { b.addEventListener('click', function () { go(Math.max(1, cur - 1)); }); });
    form.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT' && cur < 3) { e.preventDefault(); if (valid(cur)) go(cur + 1); }
    });
    var fileIn = form.elements.attachment, fileLbl = $('[data-qf-filename]', form);
    if (fileIn) fileIn.addEventListener('change', function () {
      var n = fileIn.files.length;
      fileLbl.textContent = n ? (n === 1 ? fileIn.files[0].name : n + ' photos selected') : 'Add photos (optional)';
    });

    function done() {
      var name = form.elements.name.value.trim().split(' ')[0];
      $('[data-qf-thanksname]', form).textContent = name ? ', ' + name : '';
      steps.forEach(function (s) { s.classList.remove('is-active'); });
      $('.qf-progress', form).style.display = 'none';
      $('.qf-count', form).style.display = 'none';
      $('.qf-meta', form).style.display = 'none';
      $('.qf-title', form).style.display = 'none';
      var dn = $('[data-qf-done]', form); dn.hidden = false; dn.focus();
      if (cookie) cookie.classList.remove('show'); // keep the urgent-call buttons visible
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid(3)) return;
      var errBox = $('[data-qf-error]', form); errBox.classList.remove('show');
      // Honeypot or impossibly fast submission → silently "succeed"
      if (form.elements._gotcha.value || (startedAt && Date.now() - startedAt < 2500)) { done(); return; }
      form.elements.page.value = location.href;
      var meta = { form_id: form.id, service: form.elements.service.value, urgency: form.elements.urgency.value };

      if (!PH.form) {
        // Fallback: no endpoint configured → open email app pre-filled
        var F = form.elements;
        var body = ['Service: ' + F.service.value, 'Urgency: ' + F.urgency.value, 'Postcode: ' + F.postcode.value, 'Name: ' + F.name.value, 'Phone: ' + F.phone.value, 'Email: ' + F.email.value, '', F.message.value, '', '(Sent from ' + location.href + ')'].join('\n');
        location.href = 'mailto:' + PH.email + '?subject=' + encodeURIComponent('Quote request: ' + F.service.value + ' (' + F.postcode.value + ')') + '&body=' + encodeURIComponent(body);
        track('form_submit', meta); track('generate_lead', meta);
        done(); return;
      }

      form.classList.add('is-sending');
      var btn = $('.qf-submit', form), label = btn.textContent; btn.textContent = 'Sending…';
      getToken().then(function (token) {
        var fd = new FormData(form);
        if (token) fd.append('g-recaptcha-response', token);
        fd.delete('_gotcha');
        if (!fd.get('email')) fd.set('email', '');
        fd.set('_replyto', form.elements.email.value || '');
        return fetch(PH.form, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        track('form_submit', meta); track('generate_lead', meta);
        done();
      }).catch(function () {
        errBox.classList.add('show');
        track('form_error', meta);
      }).then(function () { form.classList.remove('is-sending'); btn.textContent = label; });
    });
  });
})();
