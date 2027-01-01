/* Preregistered studies since v5.6 (S7 part 2): every estimate of each study file in data/studies/, filterable, paged, downloadable.
 * No number is typed here: each file's rows are printed as the study wrote them (dev/tools/study_files.py). Needs site/findings.js (window.CSF). */
(function (root) {
  'use strict';
  var F = root.CSF, esc = F.esc;
  var STUDIES = [
    ['r2-effects', 'v5.9: the main effects ', 'Five outcomes, each design against no programme, at the main row, in three environments and two horizons, with the erosion share of each wealth figure. Release engine 50bc51d (v5.9.23), seeds 1-500.'],
    ['r2-curves', 'v5.9: how sure we are ', 'Every outcome across the preregistered readings: range, how many keep the sign, robust or fragile; the financed rows are marked.'],
    ['r2-backing', 'v5.9: how much new output backs the payout ', 'Effects at each backed share, the model’s own mechanism’s point and the break-even share.'],
    ['r2-financed', 'v5.9: paid for by a contribution instead ', 'Shown, never led with: the contribution needed, debt and the effects. Fragile across readings.'],
    ['r2-distribution', 'v5.9: who gains ', 'Wealth and income shares, percentiles, families in debt, mobility and labour’s share.'],
    ['r2-work', 'v5.9: work ', 'Employment, hours, participation, leaving the labour force.'],
    ['cp-cost', 'v5.9: against cash of the same cost ', 'Each design minus a basic income and a negative income tax, at the same total cost and at the cost of the Basic Units only, for four ways of paying. Giving cash the same backing is an assumption.'],
    ['cp-parts', 'v5.9: what each of the five parts adds ', 'Alone, added last, the average over all orders, and every pair, from all 32 combinations.'],
    ['cp-children', 'v5.9: children, beside cash of the same cost ', 'Three measures for children under each design and each cash design.'],
    ['cp-means', 'v5.9: averages behind the equal-cost and parts study ', 'Every row and every recorded outcome, with each cash design’s matched payment and realised cost.'],
    ['fee-level', 'v5.9: the conversion fee, how high ', 'Every schedule against no programme and against the example, and each flat rate against no fee and 60%. The fee is a setting for each community to decide; no schedule is named best.'],
    ['fee-shape', 'v5.9: the conversion fee, how it is charged ', 'Schedules that raise the same revenue in different ways, and rising or capped versions of the example.'],
    ['fee-who', 'v5.9: the conversion fee, for whom ', 'Participants, people who would not join, and children, each schedule against the example.'],
    ['fee-means', 'v5.9: averages behind the conversion fee study ', 'Every row and every recorded outcome, with the rate found where revenue was matched.'],
    ['held-main', 'v5.9: held prices for essentials ', 'Food, utilities and public transportation held at their first-year price, against the percentage discount, the same money as cash, and a basic income.'],
    ['held-readings', 'v5.9: held prices, other readings ', 'All transport held, wider reach, half of each rise held, and other ways of paying the subsidy.'],
    ['held-means', 'v5.9: averages behind the held-prices study ', 'Every row and every recorded outcome, with the added subsidy and the held price by year.'],
    ['lag-main', 'v5.9: held prices when pay and benefits lag ', 'Prices rise by the month while pay and payments catch up later: held prices against the same money as cash, a basic income with and without them, and the percentage discount.'],
    ['lag-readings', 'v5.9: lagging pay, other readings ', 'Wider reach, all transport held, pay that swings by month, and new money half matched by output.'],
    ['lag-change', 'v5.9: lagging pay, what the delay changes ', 'How each comparison moves from a model with no delay to payments adjusted monthly, quarterly, yearly, later still, or never.'],
    ['lag-means', 'v5.9: averages behind the lagging-pay study ', 'Every row and every recorded outcome, in every setting, with pay and payments as a share of what they would be without the lag.'],
    ['s36-synergy', 'Synergy of the design’s five parts', 'Shapley shares and interactions, with 95% intervals; a synergy is claimed only where the interaction’s interval excludes zero.'],
    ['s38-layer', 'What the community and zone layer change', 'The layer on against off, and its interactions with the other parts.'],
    ['s5-participation', 'Participation threshold', 'Outcomes at each participation level and each level’s departure from a straight line.'],
    ['s55-open-access', 'Open access to community-owned providers', 'Anyone may buy at their prices, against members only. A conditional model result: see the report for what it rests on.'],
    ['s6-c22-pilot', 'Coverage and adequacy of the tax-financed design (pilot)', 'A 100-seed pilot, not the full study; the frozen full panel is in the release data.'],
    ['s14-lw-pilot', 'Cost-of-living line weighted by where people live (pilot)', 'A pilot, labelled as such.'],
    ['s47-spend', 'The spending share', 'What the earlier share, 0.593, and the share that gives the saving-rate target on the frozen model, 0.877, do to each outcome; the bridge between the published figures and the frozen ones.'],
    ['s34-baseline', 'The no-programme baseline against outside data', 'The model without the programme set beside survey and national-accounts figures.'],
    ['s5-groups', 'Participants and non-participants', 'Each group against its own no-programme figure, from the participation study.'],
    ['s54-levers', 'Policy levers', 'Every lever a policymaker could set, the points that entered confirmation and those that survived; pilot seeds are labelled.'],
    ['s39-crosscheck', 'Outside engine cross-check', 'The same questions put to an outside model (BeforeIT, Austria); its prices follow expected inflation, so it is not a test of the placeholder price rule.'],
    ['s7-spend-groups', 'Saving and spending by income group', 'The frozen no-programme row split into five income groups; the all-adults rate is the calibration target.'],
    ['s7-savings', 'Ordinary and inflation-protected savings', 'Wealth poverty under three readings of what savings do, each against its own no-programme control.'],
    ['s7-pairing', 'Variance reduction from paired seeds', 'How much pairing a programme run with its no-programme run narrows the intervals.']
  ];
  var PAGE = 40;
  function fmt(v) { if (v === null || v === undefined) return ''; if (typeof v !== 'number') return v === 'C2.2' ? 'full coverage' : v === 'release design' ? 'opt-in design' : String(v); var a = Math.abs(v); return a >= 100 ? v.toFixed(1) : a >= 1 ? v.toFixed(2) : a === 0 ? '0' : v.toPrecision(3); }
  function csv(cols, rows) { var q = function (x) { x = x === null ? '' : String(x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }; return [cols.map(q).join(',')].concat(rows.map(function (r) { return r.map(q).join(','); })).join('\n') + '\n'; }
  function render(host, id, d) {
    var cols = d.columns, m = d.meta, flt = {}, page = 0;
    var rows = d.data.length === cols.length && d.data[0].length === m.n ? d.data[0].map(function (_, i) { return d.data.map(function (c) { return c[i]; }); }) : d.data;   /* the files store one list per column */
    var cat = cols.map(function (c, j) { if (typeof rows[0][j] === 'number') return null; var s = {}, k = 0; for (var i = 0; i < rows.length && k <= 40; i++) if (!s['k' + rows[i][j]]) { s['k' + rows[i][j]] = 1; k++; } return k > 40 || k < 2 ? null : Object.keys(s).map(function (x) { return x.slice(1); }); });
    var box = document.createElement('div'); host.appendChild(box);
    box.innerHTML = '<p class="fx-note">Preregistration <code>' + esc(m.prereg) + '</code>; report <code>' + esc(m.report) + '</code>; engine <code>' + esc(String(m.engine).slice(0, 7)) + '</code>; ' +
      (m.seeds ? esc(String(m.seeds)) + ' seeds; ' : '') + esc(m.rows) + '. Results folder: <code>' + esc(m.resultsFolders) + '</code> ' + (m.deposit ? '(' + esc(m.deposit) : 'in compassionism-sim-results (offline since GitHub disabled it; deposited with DOI 10.5281/zenodo.24636474') + '; every figure reproducible from the engine commit with the commands in <code>REPRODUCE.md</code>). Outcome keys are explained in the report.</p>';
    var bar = document.createElement('div'); bar.className = 'fx-strip-bar'; box.appendChild(bar);
    cols.forEach(function (c, j) { if (!cat[j]) return; var l = document.createElement('label'); l.className = 'fx-note'; l.textContent = c + ' ';
      var s = document.createElement('select'); s.innerHTML = '<option value="">all</option>' + cat[j].map(function (k) { return '<option value="' + esc(k) + '">' + esc(fmt(k)) + '</option>'; }).join('');
      s.onchange = function () { flt[j] = s.value; page = 0; draw(); }; l.appendChild(s); bar.appendChild(l); });
    var out = document.createElement('div'); box.appendChild(out);
    function sel() { return rows.filter(function (r) { return Object.keys(flt).every(function (j) { return !flt[j] || String(r[j]) === flt[j]; }); }); }
    function draw() {
      var s = sel(), pg = s.slice(page * PAGE, page * PAGE + PAGE);
      out.innerHTML = '<p class="fx-note">' + s.length + ' of ' + rows.length + ' rows</p><div class="fx-tw" tabindex="0" role="region" aria-label="Study estimates"><table class="fx-table"><caption>Estimates, as the study wrote them</caption><thead><tr>' + cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        pg.map(function (r) { return '<tr>' + r.map(function (v) { return '<td>' + esc(fmt(v)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      var nav = document.createElement('p'), mk = function (t, f, dis) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.disabled = dis; b.onclick = f; nav.appendChild(b); nav.appendChild(document.createTextNode(' ')); };
      mk('Previous', function () { page--; draw(); }, page === 0); mk('Next', function () { page++; draw(); }, (page + 1) * PAGE >= s.length);
      mk('Download these rows (CSV)', function () { F.download(id + '.csv', csv(cols, s), 'text/csv'); }, false);
      mk('Download the whole file (JSON)', function () { F.download(id + '.json', JSON.stringify(d), 'application/json'); }, false); out.appendChild(nav);
    }
    draw();
  }
  function mount(host) {
    STUDIES.forEach(function (s) { var id = s[0], det = document.createElement('details'); det.className = 'fx-more'; det.id = 'study-' + id;
      det.innerHTML = '<summary>' + esc(s[1]) + '</summary>'; var w = document.createElement('div'); w.innerHTML = '<p class="fx-note">' + esc(s[2]) + '</p>'; det.appendChild(w); host.appendChild(det);
      det.addEventListener('toggle', function () { if (!det.open || w.dataset.done) return; w.dataset.done = '1';
        F.fetchJSON('data/studies/' + id + '.json').then(function (d) { if (d.envs && !d.data) { w.insertAdjacentHTML('beforeend', '<p class="fx-note">This study’s numbers are in the data file: <a href="data/studies/' + id + '.json">data/studies/' + id + '.json</a>.</p>'); return; } render(w, id, d); })
          .catch(function (e) { w.insertAdjacentHTML('beforeend', '<p class="fx-banner">Could not load the file (' + esc(e.message) + ').</p>'); }); }); });
  }
  root.CSS_STUDIES = {mount: mount};
})(window);
