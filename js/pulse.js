/* Core Principles engagement pulse, version 2 (2026-12-15).
   Replaces the inline pulse that sat in 22 pages. Version 1 counted every
   30 s while a tab was in front, whether or not anyone was there, so tabs
   left open and automated browsers ran it up.

   Use, in each page's <head>, after the gtag snippet, with the path
   adjusted to the page's depth:
     <script defer src="../js/pulse.js"></script>

   A 30 s tick counts only when:
     - the tab is visible, and
     - there was mouse, key, scroll or touch activity in the last 2 minutes,
       or focus is inside an embedded frame (a Canva deck, an animation).
   Each page stops counting at 30 minutes. Automated browsers
   (navigator.webdriver) send nothing. engagement_total goes once, on
   pagehide. Event names are unchanged; every event carries
   pulse_version: 2 so old and new data can be told apart in Analytics. */
(function () {
  if (typeof gtag !== 'function' || navigator.webdriver) return;

  var PULSE = 30;          // seconds per tick
  var IDLE = 120;          // seconds of no activity before ticks stop counting
  var CAP = 30 * 60;       // most seconds counted on one page

  var seconds = 0;
  var lastActive = Date.now();
  var timer = null;
  var sent = false;

  function active() { lastActive = Date.now(); }
  ['mousemove', 'mousedown', 'keydown', 'scroll', 'wheel', 'touchstart', 'pointerdown']
    .forEach(function (e) {
      window.addEventListener(e, active, { passive: true, capture: true });
    });

  function inFrame() {
    var el = document.activeElement;
    return !!el && el.tagName === 'IFRAME';
  }

  function tick() {
    if (document.hidden) return;
    if (!inFrame() && Date.now() - lastActive > IDLE * 1000) return;
    seconds += PULSE;
    gtag('event', 'engagement_pulse', {
      seconds_on_page: seconds,
      page_title: document.title,
      pulse_version: 2
    });
    if (seconds >= CAP) stop();
  }

  function start() {
    if (timer || seconds >= CAP) return;
    timer = setInterval(tick, PULSE * 1000);
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stop(); } else { active(); start(); }
  });

  window.addEventListener('pagehide', function () {
    if (sent || seconds === 0) return;
    sent = true;
    gtag('event', 'engagement_total', {
      total_seconds: seconds,
      page_title: document.title,
      pulse_version: 2,
      transport_type: 'beacon'
    });
  });

  if (!document.hidden) start();
})();
