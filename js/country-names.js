/* PassportReady — country names in many languages (from the browser's Intl data), for search only. */
(function (root) {
  'use strict';
  var LOCALES = ['hi', 'es', 'ar', 'fr', 'pt', 'de', 'ru', 'zh', 'bn', 'ur', 'id', 'tr'];
  var cache = {};
  var dn = null;
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) { /* old browser */ }
    return s.trim();
  }
  function init() {
    if (dn) return dn;
    dn = [];
    if (typeof Intl === 'undefined' || !Intl.DisplayNames) return dn;
    LOCALES.forEach(function (l) { try { dn.push(new Intl.DisplayNames([l], { type: 'region' })); } catch (e) { /* unsupported locale */ } });
    return dn;
  }
  // All localized names of a country, normalized and joined with "|"
  function aliases(alpha2) {
    if (cache[alpha2] !== undefined) return cache[alpha2];
    var out = [];
    init().forEach(function (d) { try { var n = d.of(alpha2); if (n && n !== alpha2) out.push(norm(n)); } catch (e) { /* ignore */ } });
    return (cache[alpha2] = '|' + out.join('|') + '|');
  }
  function matches(alpha2, query) {
    var q = norm(query);
    return !!q && aliases(alpha2).indexOf(q) > -1;
  }
  root.PassportNames = { norm: norm, aliases: aliases, matches: matches };
})(typeof window !== 'undefined' ? window : this);
