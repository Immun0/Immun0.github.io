/* Core Principles site bar.
   One shared bar for every page off the main index, so a reader who arrives
   by a direct link can get home or to a section.

   Use, in each page's <head>, with the path adjusted to the page's depth:
     <script defer src="../js/sitebar.js" data-section="flow"></script>
   data-section is optional: flow, genomics, r-analysis, about or mass.
   It underlines that section in the bar.

   Pages with class "cp-page" on <body> get the full bar; every other page
   gets a slim one that stays in view. Colours and styles are in css/bar.css.

   Links are built from this script's own location, so the bar works on the
   live site, on any other host, and from a local copy opened as a file.
   When the site moves to a static site generator this becomes its shared
   header include and this file goes. */
(function () {
  var script = document.currentScript;
  var base = script.src.replace(/js\/sitebar\.js(\?.*)?$/, '');
  var current = script.getAttribute('data-section');

  // An animation panel shown inside its series page gets that page's bar and logo;
  // only a page opened on its own draws one.
  if (window.self !== window.top) {
    var noBadge = document.createElement('style');
    noBadge.textContent = '.brand-badge{display:none!important}';
    document.head.appendChild(noBadge);
    return;
  }

  // Visitor tracking for any page that doesn't already carry it, so every page
  // with the bar is counted, once, including rebuilt R course chapters. The tag
  // is the one in the other pages' <head>; js/pulse.js explains the events.
  // Panels inside a series page stop above: their series page counts the visit.
  function add(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }
  if (typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', 'G-L0R9PC0Y3Y');
    add('https://www.googletagmanager.com/gtag/js?id=G-L0R9PC0Y3Y');
  }
  if (!document.querySelector('script[src$="pulse.js"]')) add(base + 'js/pulse.js');

  var sections = [
    ['Genomics/index.html', 'Genomics', ['genomics']],
    ['FlowCytometry/index.html', 'Flow cytometry', ['flow', 'r-analysis', 'mass']],
    ['index.html#about', 'StemCore', ['about']],
    ['Find/index.html', 'Find something', []]
  ];

  // Previous and next: each section's pages in the order the main page lists
  // them (Genomics/index.html, FlowCytometry/index.html), with the card titles.
  // A page walks only within its own section. Change both together.
  var series = [
    ['WhatIsFlowCytometry/index.html', 'What is Flow Cytometry?'],
    ['CytometerSubsystems/index.html', 'The cytometer subsystems'],
    ['MarkerToSignal/index.html', 'From marker to signal'],
    ['WhyControlsExist/index.html', 'Why controls exist'],
    ['FlowCytometryVisit/index.html', 'A First Look at Flow Cytometry'],
    ['Cytometry - A Guided Journey/index.html', 'Cytometry: A Guided Journey'],
    ['Fundamentals_of_Flow_Cytometry.html', 'Fundamentals of Flow Cytometry'],
    ['Practically/SamplePrep/index.html', 'Practically... Sample Preparation'],
    ['Practically/PanelDesign/index.html', 'Practically... Panel Design'],
    ['Practically/Titrations/index.html', 'Practically... Titration'],
    ['Practically/Sorting/index.html', 'Practically... Sorting'],
    ['Practically/Data Presentation/index.html', 'Practically... Data Presentation'],
    ['Practically/Pitfalls/index.html', 'Practically... Pitfalls'],
    ['FlowJoTraining1.html', 'Introduction to FlowJo'],
    ['FlowJoTraining2.html', 'High Parameter Analysis in FlowJo'],
    ['SamplePrepGuide/index.html', 'Sample Prep Decision Guide'],
    ['FixAndPerm/index.html', 'Fixation and Permeabilisation'],
    ['AntibodyTitration/index.html', 'Titrate your antibodies'],
    ['ReadyToSort/index.html', 'Ready to sort?'],
    ['FlowControls/index.html', 'Flow Cytometry Controls'],
    ['FluorochromeReference/index.html', 'Fluorochrome Brightness Reference'],
    ['SpectralOverlap/index.html', 'Fluorescence and spectral overlap'],
    ['Fluidics/index.html', 'Flow Cytometry Fluidics'],
    ['LasersOpticsScatter/index.html', 'Lasers, optics and scatter'],
    ['FilterNotation/index.html', 'Reading Filter Notation'],
    ['SignalDetection/index.html', 'Signal detection and electronics'],
    ['DataPlots/index.html', 'Data Plots and When to Use Them'],
    ['PresentingData/index.html', 'Presenting cytometry data'],
    null,
    ['WhatDoesSequencingDo/index.html', 'What does sequencing do?'],
    ['InterrogatingDNA/index.html', 'Interrogating DNA'],
    ['HighSchoolVisit/index.html', 'Taking a Gene Out'],
    ['DNASequencing/index.html', 'DNA Sequencing: The Short and Long of It'],
    ['SangerDecoded/index.html', 'Sanger Decoded'],
    ['OmicsByDesign/index.html', 'Omics by Design'],
    ['ASingularFocus/index.html', 'A Singular Focus'],
    ['LongReads/index.html', 'Long Reads, Long Insights'],
    ['SangerSampleRequirements/index.html', 'Sanger sample requirements'],
    ['SangerTroubleshooting/index.html', 'Sanger troubleshooting guide'],
    ['OmicsLandscape/index.html', 'Omics application landscape'],
    ['BatchEffects/index.html', 'Batch effects start at the bench'],
    ['LibraryComplexity/index.html', 'Library complexity'],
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

  // An address as the list writes it: from the site's root, decoded. Null if it isn't on this site.
  function relative(href) {
    href = href.split('#')[0].split('?')[0];
    if (href.indexOf(base) !== 0) return null;
    var rel;
    try { rel = decodeURIComponent(href.slice(base.length)); } catch (e) { return null; }
    return rel === '' || /\/$/.test(rel) ? rel + 'index.html' : rel;
  }

  // An entry's place in a list of [address, title], or -1.
  function placeIn(list, rel) {
    for (var n = 0; n < list.length; n++) {
      if (list[n] && list[n][0] === rel) return n;
    }
    return -1;
  }

  // "Where are you starting?" on a subject page. Clicking a step remembers that goal's steps for
  // this tab, and every page on the path then says which step it is and leads to the next one.
  function followPaths() {
    document.querySelectorAll('.goal').forEach(function (goal) {
      goal.addEventListener('click', function (e) {
        if (!e.target.closest('.steps a')) return;
        var steps = Array.prototype.map.call(goal.querySelectorAll('.steps a'), function (a) {
          return [relative(a.href), a.querySelector('b').textContent, a.querySelector('small').textContent,
                  relative(a.querySelector('img').src)];
        });
        try {
          sessionStorage.setItem('cp-path', JSON.stringify({
            goal: goal.querySelector('label').textContent, from: relative(location.href), steps: steps
          }));
        } catch (err) {}   // private windows can refuse storage; the links still work
      });
    });
  }

  function currentPath() {
    var path = null;
    try { path = JSON.parse(sessionStorage.getItem('cp-path')); } catch (e) {}
    if (path) path.at = placeIn(path.steps, relative(location.href));
    return path && path.at >= 0 ? path : null;
  }

  // On a page with its own frame: a line above the title, and the yellow card points along the path.
  function showPath(path) {
    var line = document.createElement('p');
    line.className = 'cp-path';
    line.innerHTML = '<a></a> <span></span>';
    line.firstChild.href = base + path.from;
    line.firstChild.textContent = path.goal;
    line.lastChild.textContent = 'Step ' + (path.at + 1) + ' of ' + path.steps.length;
    document.querySelector('main').insertAdjacentElement('beforebegin', line);
    var card = document.querySelector('.next'), step = path.steps[path.at + 1];
    if (!card) return;
    if (!step) {
      card.href = base + path.from;
      card.querySelector('small').textContent = 'Next step';
      card.querySelector('b').textContent = 'Choose another starting point';
      card.querySelector('.txt span').textContent = 'This was step ' + path.steps.length + ' of ' + path.steps.length;
      return;
    }
    card.href = base + step[0].split('/').map(encodeURIComponent).join('/');
    card.querySelector('small').textContent = 'Next, step ' + (path.at + 2) + ' of ' + path.steps.length;
    card.querySelector('b').textContent = step[1];
    card.querySelector('.txt span').textContent = step[2];
    var img = card.querySelector('img');
    img.removeAttribute('width');
    img.removeAttribute('height');
    img.src = base + step[3];
  }

  // The row of section links on a long page: underline the section in view.
  function markSection() {
    var links = document.querySelectorAll('.jump a');
    if (!links.length || !window.IntersectionObserver) return;
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.hash === '#' + e.target.id;
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
          if (on) a.parentNode.scrollTo({ left: a.offsetLeft - 40 });
        });
      });
    }, { rootMargin: '-15% 0px -80% 0px' });
    links.forEach(function (a) { seen.observe(document.querySelector(a.hash)); });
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

  function build() {
    var front = document.body.classList.contains('cp-page');
    var bar = document.createElement('nav');
    bar.className = front ? 'cp-bar' : 'cp-bar cp-slim';
    bar.setAttribute('aria-label', 'Core Principles');

    var home = document.createElement('a');
    home.className = 'cp-home';
    home.href = base;
    home.target = '_top';
    home.innerHTML = '<img src="' + base + 'Images/core-principles-wide.svg" alt="Core Principles home" width="743" height="148">';
    bar.appendChild(home);

    // The same links twice: in a row, and in the Menu that replaces the row on a phone.
    var links = document.createElement('span');
    links.className = 'cp-links';
    var menu = document.createElement('details');
    menu.className = 'cp-menu';
    menu.innerHTML = '<summary>Menu</summary><div></div>';
    sections.forEach(function (s) {
      [links, menu.lastChild].forEach(function (into) {
        var a = document.createElement('a');
        a.href = base + s[0];
        a.target = '_top';
        a.textContent = s[1];
        if (s[2].indexOf(current) >= 0) a.setAttribute('aria-current', 'true');
        into.appendChild(a);
      });
    });
    bar.appendChild(links);
    bar.appendChild(menu);
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu.open = false; });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu.open = false; });

    // Previous and next within this page's section.
    var at = placeIn(series, relative(location.href));
    var path = currentPath();
    if (at >= 0) {
      var prev = series[at - 1], next = series[at + 1];
      if (path) {
        prev = path.steps[path.at - 1];
        next = path.steps[path.at + 1] || [path.from, 'Choose another starting point'];
      }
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
          pa.innerHTML = '\u2039 <span class="cp-word">Previous</span>';
          arrows.appendChild(pa);
        }
        if (next) {
          var na = document.createElement('a');
          na.className = 'cp-arrow';
          na.href = base + next[0].split('/').map(encodeURIComponent).join('/');
          na.target = '_top';
          na.title = 'Next: ' + next[1];
          na.setAttribute('aria-label', na.title);
          na.innerHTML = '<span class="cp-word">Next</span> \u203A';
          arrows.appendChild(na);
        }
        if (prev || next) { links.appendChild(arrows); bar.classList.add('cp-has-arrows'); }
      } else if ((prev || next) && !front) {   // cp-page pages carry their own next step
        var strip = document.createElement('nav');
        strip.className = 'cp-pn';
        strip.setAttribute('aria-label', 'Previous and next');
        if (prev) strip.appendChild(pageLink(prev, 'Previous', 'cp-prev'));
        if (next) strip.appendChild(pageLink(next, path && path.steps[path.at + 1] ?
          'Next, step ' + (path.at + 2) + ' of ' + path.steps.length : 'Next step', 'cp-next'));
        // readthedown pages (the CyTOF guide) keep their text in #content,
        // beside a fixed sidebar; put the strip there so it is not hidden.
        (document.getElementById('content') || document.body).appendChild(strip);
      }
    }

    document.body.insertBefore(bar, document.body.firstChild);
    followPaths();
    markSection();
    if (path && front) showPath(path);

    // Impress decks: Chrome hit-tests the 3D-transformed slides before anything
    // drawn over them, so a click on a bar link, or on the deck's own back,
    // forward or slide-list controls, lands on the slide. Route those by position.
    if (document.getElementById('impress')) {
      window.addEventListener('click', function (e) {
        var targets = bar.querySelectorAll('a, summary');
        var tools = document.querySelectorAll('#impress-toolbar button, #impress-toolbar select');
        targets = Array.prototype.slice.call(targets).concat(Array.prototype.slice.call(tools));
        for (var k = 0; k < targets.length; k++) {
          var t = targets[k];
          if (t === e.target || t.contains(e.target)) return;
          var r = t.getBoundingClientRect();
          if (!r.width) continue;   // in the closed Menu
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

    // Pages that are one full-screen embed (the Canva infographics) would push
    // their bottom edge off screen; shrink those frames by the bar's height.
    var frames = document.querySelectorAll('iframe');
    for (var i = 0; !front && i < frames.length; i++) {
      if (frames[i].offsetHeight >= window.innerHeight - 1) {
        frames[i].style.height = 'calc(100vh - ' + bar.offsetHeight + 'px)';
      }
    }
  }

  // The page layouts below measure the bar, so its styles must be in first.
  function start() {
    if (document.querySelector('link[href$="css/bar.css"]')) return build();
    var fonts = document.createElement('link');
    fonts.rel = 'stylesheet';
    fonts.href = 'https://fonts.googleapis.com/css2?family=Economica:wght@700&family=Hanken+Grotesk:wght@400;500;600;700;800&display=swap';
    var sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = base + 'css/bar.css';
    sheet.onload = sheet.onerror = build;
    document.head.appendChild(fonts);
    document.head.appendChild(sheet);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
