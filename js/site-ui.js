/* PassportReady — site-wide UI helpers: mobile menu + hero country search. No data leaves the browser. */
(function () {
  'use strict';

  // ---- Mobile menu ----
  var toggle = document.getElementById('navToggle');
  var links = document.querySelector('.navlinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- Hero country search ----
  var form = document.getElementById('heroSearch');
  var input = document.getElementById('heroCountry');
  var list = document.getElementById('heroCountryList');
  var msg = document.getElementById('heroSearchMsg');
  var countries = window.PASSPORT_COUNTRIES || [];
  var slugs = window.PASSPORT_GUIDE_SLUGS || {};
  if (!form || !input || !countries.length) return;

  if (list) {
    var frag = document.createDocumentFragment();
    countries.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).forEach(function (c) {
      var o = document.createElement('option');
      o.value = c.name;
      frag.appendChild(o);
    });
    list.appendChild(frag);
  }

  function find(q) {
    var PN = window.PassportNames;
    q = (q || '').trim().toLowerCase();
    if (!q) return null;
    var nq = PN ? PN.norm(q) : q;
    var exact = null, starts = null, alias = null, loose = null;
    for (var i = 0; i < countries.length; i++) {
      var n = countries[i].name.toLowerCase();
      if (n === q || countries[i].alpha2.toLowerCase() === q) { exact = countries[i]; break; }
      if (!starts && n.indexOf(q) === 0) starts = countries[i];
      if (PN && nq.length > 1) {
        var al = PN.aliases(countries[i].alpha2);
        if (!alias && al.indexOf('|' + nq + '|') > -1) alias = countries[i];
        if (!loose && al.indexOf('|' + nq) > -1) loose = countries[i];
      }
    }
    return exact || alias || starts || loose;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var c = find(input.value);
    if (!c) {
      if (msg) msg.textContent = 'Country not found. Try the full list.';
      window.location.href = 'passport/?q=' + encodeURIComponent(input.value.trim()) + '#all';
      return;
    }
    var slug = slugs[c.alpha2];
    window.location.href = slug ? 'passport/' + slug + '/' : 'passport/?q=' + encodeURIComponent(c.name) + '#all';
  });
})();
