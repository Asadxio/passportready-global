/* PassportReady — "Was this page helpful?" widget. Sends only an anonymous yes/no count (via the visit counter,
   if it is loaded and Do Not Track is off). Nothing typed here leaves the browser. */
(function () {
  'use strict';
  var main = document.getElementById('main-content');
  if (!main || document.getElementById('pageFeedback')) return;
  var box = document.createElement('section');
  box.id = 'pageFeedback';
  box.className = 'page-feedback';
  box.setAttribute('aria-label', 'Page feedback');
  box.innerHTML = '<strong>Was this page helpful?</strong> ' +
    '<button type="button" class="btn btn-outline" data-v="yes">Yes</button> ' +
    '<button type="button" class="btn btn-outline" data-v="no">No</button>' +
    '<span class="pf-msg" role="status" aria-live="polite"></span>';
  main.appendChild(box);

  function count(v) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({ path: 'feedback-' + v + location.pathname, title: 'Feedback ' + v, event: true });
      }
    } catch (e) { /* never break the page */ }
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-v]');
    if (!b) return;
    var v = b.getAttribute('data-v');
    count(v);
    var msg = box.querySelector('.pf-msg');
    var root = location.pathname.replace(/[^/]+/g, '..').replace(/\/$/, '') || '.';
    msg.innerHTML = v === 'yes'
      ? ' Thank you!'
      : ' Sorry about that. <a href="' + root + '/report/">Tell us what was missing or wrong</a>.';
    box.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
  });
})();
