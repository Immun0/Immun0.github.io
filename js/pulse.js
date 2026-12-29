/* Core Principles engagement pulse, version 2 (2026-12-15).
   Replaces the inline pulse that sat in 22 pages. Version 1 counted every
   30 s while a tab was in front, whether or not anyone was there, so tabs
   left open and automated browsers ran it up.

   Use, in each page's <head>, after the gtag snippet, with the path
   adjusted to the page's depth:
     <script defer src="../js/pulse.js"></script>
   Pages that carry the site bar but not this line get both from js/sitebar.js.

   A 30 s tick counts only when:
     - the tab is visible, and
     - there was mouse, key, scroll or touch activity in the last 2 minutes,
       or focus is inside an embedded frame (a Canva deck, an animation).
   Each page stops counting at 30 minutes. Automated browsers
   (navigator.webdriver) send nothing. engagement_total goes once, on
   pagehide. Event names are unchanged; every event carries
   pulse_version: 2 so old and new data can be told apart in Analytics.

   Key events (added 2026-12-15): read_3min, once, at 3 attended minutes on
   a page; deck_open, once, when the reader clicks into an embedded frame;
   guide_open, on the main page and, since December 2026, the three
   pages that list the guides, a click into any guide on this site;
   fundamentals_end, once per page load, on reaching the SUMMARY slide of Fundamentals.
   All four are marked as key events in Analytics (property cytometry github). */
(function () {
  if (typeof gtag !== 'function' || navigator.webdriver) return;

  var PULSE = 30;          // seconds per tick
  var IDLE = 120;          // seconds of no activity before ticks stop counting
  var CAP = 30 * 60;       // most seconds counted on one page
  var READ = 180;          // attended seconds that count as a real read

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
    if (seconds === READ) {
      gtag('event', 'read_3min', { page_title: document.title, pulse_version: 2 });
    }
    if (seconds >= CAP) stop();
  }

  // A reader who clicks into an embedded deck (Canva) or animation moves
  // focus into the frame; Analytics cannot see inside it, so say so once.
  var deckSent = false;
  window.addEventListener('blur', function () {
    setTimeout(function () {
      if (deckSent || !inFrame()) return;
      deckSent = true;
      active();
      gtag('event', 'deck_open', { page_title: document.title, pulse_version: 2 });
    }, 0);
  });

  // Fundamentals of Flow Cytometry, the page readers stay longest on:
  // once per page load, when the reader reaches the SUMMARY slide.
  // It is an Impress.js deck: the page does not scroll, slides change.
  if (/\/Fundamentals_of_Flow_Cytometry\.html$/.test(location.pathname)) {
    var endSent = false;
    var sendEnd = function () {
      if (endSent) return;
      endSent = true;
      gtag('event', 'fundamentals_end', { page_title: document.title, pulse_version: 2 });
    };
    document.addEventListener('impress:stepenter', function (e) {
      if (e.target && e.target.id === 'SUMMARY') sendEnd();
    });
    // A direct link can land on SUMMARY before this script has loaded.
    var summary = document.getElementById('SUMMARY');
    if (summary && summary.classList.contains('present')) sendEnd();
  }

  // On the main page and the pages that list the guides, a click into any guide on this site.
  var path = location.pathname.replace(/index\.html$/, '');
  var LISTS = ['/', '/Genomics/', '/FlowCytometry/', '/Find/'];
  if (LISTS.indexOf(path) >= 0) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.host !== location.host) return;
      if (LISTS.indexOf(a.pathname.replace(/index\.html$/, '')) >= 0) return; // a list, not a guide
      gtag('event', 'guide_open', {
        link_url: a.pathname,
        link_text: (a.textContent || '').trim().slice(0, 100),
        transport_type: 'beacon'
      });
    });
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
