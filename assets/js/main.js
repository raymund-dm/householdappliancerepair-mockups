/* Household Appliance Repair Services: site interactions
   - mobile menu and its expandable service groups
   - quote forms (see the form settings below)
   - header shadow on scroll
   - scroll reveal fallback for browsers without scroll-driven animations */
(function () {
  'use strict';

  /* ---------- form settings ----------
     FORM_ENDPOINT: address of your form handler. The form fields are POSTed there.
     While it is empty, the forms open a pre-filled email to FORM_EMAIL instead. */
  var FORM_ENDPOINT = '';
  var FORM_EMAIL = 'info@householdappliancerepairs.com.au';
  var qs = function (s, r) { return (r || document).querySelector(s); };
  var qsa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- mobile menu ---------- */
  var burger = qs('.burger');
  var panel = qs('#mobile-menu');
  function setMenu(open) {
    if (!burger || !panel) return;
    panel.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    // SVG elements have no .hidden property, so set the attribute
    qsa('[data-when="open"]', burger).forEach(function (el) { el.toggleAttribute('hidden', !open); });
    qsa('[data-when="closed"]', burger).forEach(function (el) { el.toggleAttribute('hidden', open); });
  }
  if (burger && panel) {
    burger.addEventListener('click', function () { setMenu(!panel.classList.contains('open')); });
    qsa('a', panel).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) { setMenu(false); burger.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 1100) setMenu(false); });
  }

  /* expandable groups (Dishwashers / Washing Machines / Dryers) */
  qsa('[data-action="group-toggle"]', panel || document).forEach(function (btn) {
    var row = btn.closest('li');
    var subs = [];
    var n = row && row.nextElementSibling;
    while (n && n.classList.contains('msub')) { subs.push(n); n = n.nextElementSibling; }
    var icon = qs('svg', btn);
    var label = btn.getAttribute('aria-label') || '';
    var name = label.replace(/^(Show|Hide) /, '');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      // close the other groups so the menu stays short
      qsa('[data-action="group-toggle"]', panel).forEach(function (other) {
        if (other !== btn && other.getAttribute('aria-expanded') === 'true') other.click();
      });
      subs.forEach(function (li) { li.hidden = !open; });
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', (open ? 'Hide ' : 'Show ') + name);
      if (icon) icon.style.transform = open ? 'rotate(180deg)' : 'none';
    });
  });

  /* ---------- quote forms ---------- */
  qsa('form[data-action="submit"]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var card = form.parentElement;
      var thanks = qs('[data-when="sent"]', card);
      var done = function () {
        form.hidden = true;
        if (thanks) { thanks.hidden = false; thanks.setAttribute('tabindex', '-1'); thanks.focus(); }
      };
      var endpoint = form.getAttribute('data-endpoint') || FORM_ENDPOINT;
      if (endpoint) {
        var btn = qs('button[type="submit"]', form);
        if (btn) btn.disabled = true;
        fetch(endpoint, { method: 'POST', body: new FormData(form) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
          .catch(function () {
            if (btn) btn.disabled = false;
            alert('Sorry, your request could not be sent. Please call us on 0492 070 047.');
          });
      } else {
        var data = new FormData(form);
        var body = [['Name', 'name'], ['Phone', 'phone'], ['Email', 'email'], ['Suburb', 'suburb'], ['Appliance', 'appliance'], ['Details', 'message']]
          .map(function (f) { return f[0] + ': ' + (data.get(f[1]) || ''); }).join('\r\n');
        var link = 'mailto:' + FORM_EMAIL + '?subject=' + encodeURIComponent('Quote request: ' + data.get('appliance')) + '&body=' + encodeURIComponent(body);
        if (thanks) {
          qs('h2', thanks).textContent = 'One more step';
          var note = qs('p', thanks);
          note.textContent = 'Your request is ready in your email app. Press send there to finish. If it did not open, ';
          var a = document.createElement('a');
          a.href = link;
          a.textContent = 'open the email again';
          a.style.textDecoration = 'underline';
          note.appendChild(a);
          note.appendChild(document.createTextNode(' or call us.'));
        }
        done();
        window.location.href = link;
      }
    });
  });

  /* ---------- header shadow on scroll ---------- */
  var host = qs('.hdr-host');
  if (host) {
    var onScroll = function () { host.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- reveal fallback ---------- */
  var supportsTimeline = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = qsa('.rv, .rv-l, .rv-r, .rv-z');
  if (supportsTimeline || reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
