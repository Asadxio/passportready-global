/* PassportReady — privacy-friendly visit counter (GoatCounter). No cookies, no personal data, no fingerprinting.
   Skipped when the visitor has Do Not Track on, and on localhost. */
(function () {
  'use strict';
  try {
    var dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.msDoNotTrack === '1';
    var h = location.hostname;
    if (dnt || h === 'localhost' || h === '127.0.0.1' || h === '' ) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://passport.goatcounter.com/count');
    document.head.appendChild(s);
  } catch (e) { /* analytics must never break the page */ }
})();
