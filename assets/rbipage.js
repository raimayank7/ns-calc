/* "Find the rate on any day" box of calc.niveshsahayak.in/rbi-rates/ (gov-data, 3 Dec 2026). Reads engine/rbirates.js (NSRbi).
   Designed & Developed by: Nivesh Sahayak (https://www.niveshsahayak.in/) */
(function () {
  'use strict';
  function go() {
    var box = document.querySelector('[data-rbi-on]'); if (!box || !window.NSRbi) return;
    var inp = box.querySelector('[data-rbi-day]'), out = box.querySelector('[data-rbi-out]');
    var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    function day(d) { return +d.slice(8, 10) + ' ' + M[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4); }
    function show() {
      var d = inp.value; if (!d) { out.textContent = ''; return; }
      if (d > new Date().toISOString().slice(0, 10)) { out.textContent = 'Pick a day up to today.'; return; }
      var b = NSRbi.rateOn('bank', d), r = NSRbi.rateOn('repo', d);
      out.textContent = b ? 'On ' + day(d) + ': Bank Rate ' + b.rate + '% (from ' + day(b.from) + ')' + (r ? ', repo ' + r.rate + '% (from ' + day(r.from) + ')' : '') + '. MSME interest: ' + NSRbi.msmeRate(d) + '% a year.' : 'No rate found for that day.';
    }
    inp.value = new Date().toISOString().slice(0, 10); inp.max = inp.value;
    inp.addEventListener('input', show); show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
