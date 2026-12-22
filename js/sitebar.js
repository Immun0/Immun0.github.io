/* Core Principles site bar.
   One shared bar for every page off the main index, so a reader who arrives
   by a direct link can get home or to a section.

   Use, in each page's <head>, with the path adjusted to the page's depth:
     <script defer src="../js/sitebar.js" data-section="flow"></script>
   data-section is optional: flow, genomics, r-analysis, about or mass.
   It underlines that section in the bar.

   Links are built from this script's own location, so the bar works on the
   live site, on any other host, and from a local copy opened as a file.
   The sections and colours mirror the nav in index.html; change both together.
   When the site moves to a static site generator this becomes its shared
   header include and this file goes. */
(function () {
  var script = document.currentScript;
  var base = script.src.replace(/js\/sitebar\.js(\?.*)?$/, '');
  var current = script.getAttribute('data-section');

  // An animation panel shown inside its series page gets that page's bar;
  // only a page opened on its own draws one.
  if (window.self !== window.top) return;

  var sections = [
    ['flow', 'Flow Cytometry', '#4ABCCC'],
    ['genomics', 'Genomics', '#3267B0'],
    ['r-analysis', 'R Analysis', '#1B3A70'],
    ['about', 'About', '#CBD5E1'],
    ['mass', 'Mass Cytometry', '#7CB26A']
  ];

  // Previous and next: each section's pages in the order the main page lists
  // them (index.html, #flow, #genomics, #about, #mass), with the card titles.
  // A page walks only within its own section. Change both together.
  var series = [
    ['WhatIsFlowCytometry/index.html', 'What is Flow Cytometry?'],
    ['Cytometry - A Guided Journey/index.html', 'Cytometry: A Guided Journey'],
    ['Fundamentals_of_Flow_Cytometry.html', 'Fundamentals of Flow Cytometry'],
    ['Practically/SamplePrep/index.html', 'Practically... Sample Preparation'],
    ['Practically/Titrations/index.html', 'Practically... Titration'],
    ['Practically/PanelDesign/index.html', 'Practically... Panel Design'],
    ['Practically/Sorting/index.html', 'Practically... Sorting'],
    ['Practically/Pitfalls/index.html', 'Practically... Pitfalls'],
    ['Practically/Data Presentation/index.html', 'Practically... Data Presentation'],
    ['FlowControls/index.html', 'Flow Cytometry Controls'],
    ['FilterNotation/index.html', 'Reading Filter Notation'],
    ['SamplePrepGuide/index.html', 'Sample Prep Decision Guide'],
    ['FixAndPerm/index.html', 'Fixation and Permeabilisation'],
    ['FluorochromeReference/index.html', 'Fluorochrome Brightness Reference'],
    ['DataPlots/index.html', 'Data Plots and When to Use Them'],
    ['Fluidics/index.html', 'Flow Cytometry Fluidics'],
    ['FlowCytometryVisit/index.html', 'A First Look at Flow Cytometry'],
    ['FlowJoTraining1.html', 'Introduction to FlowJo'],
    ['FlowJoTraining2.html', 'High Parameter Analysis in FlowJo'],
    null,
    ['DNASequencing/index.html', 'DNA Sequencing: The Short and Long of It'],
    ['SangerDecoded/index.html', 'Sanger Decoded'],
    ['OmicsByDesign/index.html', 'Omics by Design'],
    ['ASingularFocus/index.html', 'A Singular Focus'],
    ['LongReads/index.html', 'Long Reads, Long Insights'],
    ['HighSchoolVisit/index.html', 'Taking a Gene Out'],
    ['InterrogatingDNA/index.html', 'Interrogating DNA'],
    ['RNAFixation/index.html', 'RNA Fixation for Sequencing'],
    ['IlluminaSequencing/index.html', 'How Illumina Sequencing Works'],
    ['SangerSequencing/index.html', 'How Sanger Sequencing Works'],
    ['NanoporeSequencing/index.html', 'How Nanopore Sequencing Works'],
    ['SingleCell/index.html', 'How Droplet-based Single Cell RNA Sequencing Works'],
    null,
    ['StemCore/index.html', 'StemCore: An Introduction'],
    ['Core Adverts/index.html', 'OHRI Core Facilities 2025'],
    null,
    ['How To CyToF - The OHRI guide to mass cytometry.html', 'The OHRI Guide to Mass Cytometry Projects'],
    ['How_it_works_All_in_One_xaringan.html', 'How the Helios Works'],
    ['Sample_Preparation_All_in_One_xaringan.html', 'Preparing Samples for the Helios'],
    ['How-to_Pamphlets/Choosing Mass Cytometry Antibodies.html', 'Choosing Antibodies'],
    ['How-to_Pamphlets/Planning Mass Cytometry Projects.html', 'Planning Your Project'],
    ['How-to_Pamphlets/Preparing Mass Cytometry Samples.html', 'Preparing Your Samples'],
    ['How-to_Pamphlets/Spotlight-on-Barcoding.html', 'Spotlight on Barcoding'],
    ['How-to_Pamphlets/Gating Mass Cytometry Data.html', 'Gating Your Data'],
    ['OHRI Research Day 2021/index.html', 'Mass Cytometry Service, Research Day 2021']
  ];

  // This page's place in the list, or -1.
  function findPage() {
    var here = location.href.split('#')[0].split('?')[0];
    if (here.indexOf(base) !== 0) return -1;
    var rel;
    try { rel = decodeURIComponent(here.slice(base.length)); } catch (e) { return -1; }
    if (rel === '' || /\/$/.test(rel)) rel += 'index.html';
    for (var n = 0; n < series.length; n++) {
      if (series[n] && series[n][0] === rel) return n;
    }
    return -1;
  }

  function pageLink(entry, label, cls) {
    var a = document.createElement('a');
    a.href = base + entry[0].split('/').map(encodeURIComponent).join('/');
    a.target = '_top';
    a.className = cls;
    a.innerHTML = '<span class="cp-pn-label">' + label + '</span><span class="cp-pn-title"></span>';
    a.lastChild.textContent = entry[1];
    return a;
  }

  var css =
    '.cp-bar{position:sticky;top:0;z-index:1000;display:flex;align-items:center;' +
    'height:48px;padding:0 16px;background:#fff;border-bottom:1px solid #E0E5ED;' +
    'font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;' +
    'overflow-x:auto;white-space:nowrap;box-sizing:border-box}' +
    '.cp-bar a{display:flex;align-items:center;gap:8px;height:100%;padding:0 14px;' +
    'font-size:13px;font-weight:500;color:#64748B;text-decoration:none;' +
    'border-bottom:2px solid transparent;box-sizing:border-box;' +
    // The Impress decks style every <a> as a grey button; undo that here.
    'background:none;text-shadow:none;border-radius:0;border-top:0;border-left:0;' +
    'border-right:0;transition:none;transform:none}' +
    '.cp-bar a:hover,.cp-bar a:focus{background:none;text-shadow:none;transform:none}' +
    '.cp-bar a:hover{color:#1B3A70}' +
    '.cp-bar a.cp-active{color:#1B3A70;border-bottom-color:#4ABCCC}' +
    '.cp-bar a.cp-home{padding-left:0;margin-right:8px;font-weight:600;color:#1B3A70}' +
    '.cp-bar img{width:24px;height:24px}' +
    '.cp-bar .cp-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}' +
    // Phones: the six links do not fit in one row, so the name drops to the
    // logo alone and the sections wrap onto a second row instead of running
    // off the right edge.
    '@media (max-width:640px){' +
    '.cp-bar{flex-wrap:wrap;height:auto;padding:4px 10px;overflow:visible;white-space:normal}' +
    '.cp-bar a{height:32px;padding:0 7px;font-size:12px;gap:5px;white-space:nowrap}' +
    '.cp-bar a.cp-home{margin-right:2px}' +
    '.cp-bar .cp-name{display:none}}' +
    // Previous and next strip at the foot of the page.
    '.cp-pn{display:flex;justify-content:space-between;gap:16px;max-width:960px;' +
    'margin:40px auto 24px;padding:16px;border-top:1px solid #E0E5ED;box-sizing:border-box;' +
    'font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;clear:both}' +
    '.cp-pn a{display:flex;flex-direction:column;gap:2px;max-width:45%;color:#1B3A70;' +
    'text-decoration:none;font-size:15px;font-weight:600;line-height:1.3}' +
    '.cp-pn a:hover .cp-pn-title{text-decoration:underline}' +
    '.cp-pn .cp-next{margin-left:auto;text-align:right}' +
    '.cp-pn .cp-pn-label{font-size:12px;font-weight:500;color:#64748B}' +
    // On a slide deck the strip would sit under the deck, so the two links
    // go at the right-hand end of the bar instead, as arrows.
    '.cp-bar a.cp-arrow{padding:0 10px}' +
    '.cp-bar .cp-arrows{display:flex;height:100%;margin-left:auto}' +
    '@media (max-width:640px){.cp-pn{flex-direction:column}.cp-pn a{max-width:100%}' +
    '.cp-bar .cp-arrows{height:32px}}';

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var bar = document.createElement('nav');
    bar.className = 'cp-bar';
    bar.setAttribute('aria-label', 'Core Principles');

    var home = document.createElement('a');
    home.className = 'cp-home';
    home.href = base;
    home.target = '_top';
    home.innerHTML = '<img src="' + base + 'Images/favicon.png" alt="Core Principles"><span class="cp-name">Core Principles</span>';
    bar.appendChild(home);

    sections.forEach(function (s) {
      var a = document.createElement('a');
      a.href = base + '#' + s[0];
      a.target = '_top';
      if (s[0] === current) a.className = 'cp-active';
      a.innerHTML = '<span class="cp-dot" style="background:' + s[2] + '"></span>' + s[1];
      bar.appendChild(a);
    });

    // Previous and next within this page's section.
    var at = findPage();
    if (at >= 0) {
      var prev = series[at - 1], next = series[at + 1];
      // Slide decks (impress.js, and remark/xaringan with its #source) fill
      // the screen, so a strip at the foot could never be reached.
      if (document.getElementById('impress') || document.querySelector('textarea#source')) {
        var arrows = document.createElement('span');
        arrows.className = 'cp-arrows';
        if (prev) {
          var pa = document.createElement('a');
          pa.className = 'cp-arrow';
          pa.href = base + prev[0].split('/').map(encodeURIComponent).join('/');
          pa.target = '_top';
          pa.title = 'Previous: ' + prev[1];
          pa.setAttribute('aria-label', pa.title);
          pa.textContent = '\u2039 Previous';
          arrows.appendChild(pa);
        }
        if (next) {
          var na = document.createElement('a');
          na.className = 'cp-arrow';
          na.href = base + next[0].split('/').map(encodeURIComponent).join('/');
          na.target = '_top';
          na.title = 'Next: ' + next[1];
          na.setAttribute('aria-label', na.title);
          na.textContent = 'Next \u203A';
          arrows.appendChild(na);
        }
        if (prev || next) bar.appendChild(arrows);
      } else if (prev || next) {
        var strip = document.createElement('nav');
        strip.className = 'cp-pn';
        strip.setAttribute('aria-label', 'Previous and next');
        if (prev) strip.appendChild(pageLink(prev, 'Previous', 'cp-prev'));
        if (next) strip.appendChild(pageLink(next, 'Next', 'cp-next'));
        // readthedown pages (the CyTOF guide) keep their text in #content,
        // beside a fixed sidebar; put the strip there so it is not hidden.
        (document.getElementById('content') || document.body).appendChild(strip);
      }
    }

    document.body.insertBefore(bar, document.body.firstChild);

    // Impress decks: Chrome hit-tests the 3D-transformed slides before anything
    // drawn over them, so a click on a bar link, or on the deck's own back,
    // forward or slide-list controls, lands on the slide. Route those by position.
    if (document.getElementById('impress')) {
      window.addEventListener('click', function (e) {
        var targets = bar.querySelectorAll('a');
        var tools = document.querySelectorAll('#impress-toolbar button, #impress-toolbar select');
        targets = Array.prototype.slice.call(targets).concat(Array.prototype.slice.call(tools));
        for (var k = 0; k < targets.length; k++) {
          var t = targets[k];
          if (t === e.target || t.contains(e.target)) return;
          var r = t.getBoundingClientRect();
          if (e.clientX >= r.left && e.clientX <= r.right &&
              e.clientY >= r.top && e.clientY <= r.bottom) {
            e.preventDefault();
            e.stopPropagation();
            if (t.tagName === 'A') window.top.location.href = t.href;
            else if (t.tagName === 'SELECT') {
              t.focus();
              if (t.showPicker) { try { t.showPicker(); } catch (err) {} }
            } else t.click();
            return;
          }
        }
      }, true);
    }

    // Remark (xaringan) decks: the slide area is the full window height, so
    // the bar would push its bottom edge off screen. Shrink it by the bar.
    if (document.querySelector('textarea#source')) {
      var rs = document.createElement('style');
      rs.textContent = '.remark-slides-area{height:calc(100% - ' + bar.offsetHeight + 'px)!important}';
      document.head.appendChild(rs);
      window.dispatchEvent(new Event('resize'));
    }

    // readthedown pages: the fixed sidebar starts at the top of the window;
    // start it below the bar instead.
    var side = document.getElementById('sidebar');
    if (side && getComputedStyle(side).position === 'fixed') {
      side.style.top = bar.offsetHeight + 'px';
      // Its body clips overflow, which stops a sticky bar sticking; pin it.
      bar.style.position = 'fixed';
      bar.style.left = '0';
      bar.style.right = '0';
      document.body.style.paddingTop = bar.offsetHeight + 'px';
      // Sidebar links jump to headings; keep them clear of the bar.
      document.documentElement.style.scrollPaddingTop = bar.offsetHeight + 'px';
      document.body.style.scrollPaddingTop = bar.offsetHeight + 'px';
    }

    // The R course (gitbook layout) is one full-height box whose panes scroll
    // inside it; take the bar's height off, again when the bar wraps.
    var book = document.querySelector('.book.with-summary, .book > .book-summary');
    if (book) {
      book = book.closest('.book');
      // Its toolbar (contents, search, text size) is pinned to the window top.
      var bookCss = document.createElement('style');
      document.head.appendChild(bookCss);
      var fitBook = function () {
        book.style.height = 'calc(100% - ' + bar.offsetHeight + 'px)';
        bookCss.textContent = '.book .book-header.fixed,.book .book-body.fixed .book-header,' +
          '.book.fixed .book-header{top:' + bar.offsetHeight + 'px!important}';
      };
      fitBook();
      window.addEventListener('resize', fitBook);
    }

    // The animation panels pin a round logo to the top left; drop it below the bar.
    var badges = document.querySelectorAll('.brand-badge');
    for (var j = 0; j < badges.length; j++) {
      // 'important' because the panels' own rule for it is !important.
      badges[j].style.setProperty('top', (parseFloat(getComputedStyle(badges[j]).top) + bar.offsetHeight) + 'px', 'important');
    }

    // Pages that are one full-screen embed (the Canva infographics) would push
    // their bottom edge off screen; shrink those frames by the bar's height.
    var frames = document.querySelectorAll('iframe');
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].offsetHeight >= window.innerHeight - 1) {
        frames[i].style.height = 'calc(100vh - ' + bar.offsetHeight + 'px)';
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
