/* Best local SEO companies on the Gulf Coast (/insights/best-local-seo-companies-gulf-coast/)
   Fit Finder: four questions, then the two agencies with the highest score.
   Agency names, labels, and profile links come from the at-a-glance table (data-sr-agencies),
   so edit the table, not this script, when a name or label changes. The scores below follow
   the article plan (project doc claude/30adigitalmarketing-gulf-coast-seo-roundup-plan.md, section 5).
   Without JavaScript the finder stays hidden and the Quick Picks table carries the same advice. */
(function () {
  'use strict';
  var finder = document.querySelector('[data-sr-finder]');
  var table = document.querySelector('[data-sr-agencies]');
  if (!finder || !table) return;

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* List order breaks ties: Mellonstock, Ceemi, Gulf Group Software, Gulf Coast Local, Five Channels, 30A. */
  var ORDER = ['ms', 'ce', 'ggs', 'gcl', 'fc', '30a'];
  var SCORES = {
    need: {
      website:   { ce: 1, ggs: 2, gcl: 3 },
      calls:     { ms: 3, ce: 2 },
      technical: { ce: 1, ggs: 3 },
      ads:       { ms: 1, fc: 3 },
      program:   { fc: 1, '30a': 3 }
    },
    budget: {
      b1: { ms: 2, ce: 2, gcl: 1 },
      b2: { ce: 1, ggs: 2, gcl: 1, fc: 1 },
      b3: { ggs: 1, fc: 2 },
      b4: { fc: 1, '30a': 2 }
    },
    type: {
      premium: { '30a': 2 },
      pro:     { fc: 1, '30a': 1 },
      home:    { ms: 1, fc: 1 },
      retail:  { ms: 1, ce: 1 }
    },
    where: {
      al:  { ms: 1, gcl: 1 },
      pns: { ggs: 1, gcl: 1 },
      ec:  { ce: 1, fc: 1, '30a': 1 },
      out: { '30a': 1 }
    }
  };
  var FIELDS = { need: 'sr-need', budget: 'sr-budget', type: 'sr-type', where: 'sr-where' };

  var agencies = {};
  Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (tr) {
    var cells = tr.querySelectorAll('td');
    var link = cells[0].querySelector('a');
    agencies[tr.getAttribute('data-id')] = {
      name: cells[0].textContent.trim(),
      label: cells[1].textContent.trim(),
      price: cells[3].textContent.trim(),
      href: link ? link.getAttribute('href') : '#'
    };
  });

  var result = finder.querySelector('[data-sr-result]');
  var started = false;

  var read = function () {
    var a = {};
    Object.keys(FIELDS).forEach(function (k) {
      var el = finder.querySelector('input[name="' + FIELDS[k] + '"]:checked');
      a[k] = el ? el.value : null;
    });
    return a;
  };

  var send = function (name, params) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', name, params); } catch (e) { /* ignore */ }
  };

  var render = function () {
    var a = read();
    var answered = Object.keys(a).filter(function (k) { return a[k]; }).length;
    if (!started && answered) { started = true; send('fit_finder_start', { page_path: location.pathname }); }
    if (answered < 4) {
      result.innerHTML = '<p class="pw-chooser-result">Answer all four questions to see your two best matches. ' +
        (4 - answered) + ' to go.</p>';
      return;
    }
    var score = {};
    ORDER.forEach(function (id) { score[id] = 0; });
    Object.keys(a).forEach(function (k) {
      var pts = SCORES[k][a[k]] || {};
      Object.keys(pts).forEach(function (id) { score[id] += pts[id]; });
    });
    var ranked = ORDER.slice().sort(function (x, y) {
      return (score[y] - score[x]) || (ORDER.indexOf(x) - ORDER.indexOf(y));
    });
    var top = ranked.slice(0, 2).filter(function (id) { return agencies[id]; });
    var cards = top.map(function (id, i) {
      var ag = agencies[id];
      return '<div class="mc-card sr-card"><p class="sr-rank">' + (i === 0 ? 'Best match' : 'Also a fit') + '</p>' +
        '<p class="mc-card-name">' + esc(ag.name) + '</p>' +
        '<p class="sr-card-line"><strong>Best for:</strong> ' + esc(ag.label) + '<br><strong>Published price:</strong> ' + esc(ag.price) + '</p>' +
        '<p class="mc-card-links"><a class="link-caps" href="' + esc(ag.href) + '">Read the profile</a></p></div>';
    }).join('');
    var note = '';
    if (a.need === 'program' && a.budget !== 'b4') {
      note = '<p class="pw-chooser-note">Want a full program on a smaller budget? <a href="/plans/diy-seo/">Compass</a> costs $5,000 to set up plus $500 a month, and your team runs the SEO system we build.</p>';
    }
    result.innerHTML = '<div class="sr-cards">' + cards + '</div>' + note;
    send('fit_finder_result', { best_fit: top[0] || '', runner_up: top[1] || '', page_path: location.pathname });
  };

  finder.addEventListener('change', render);
  finder.hidden = false;
})();
