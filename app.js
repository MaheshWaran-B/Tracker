(function () {
  'use strict';

  var PLAN = window.PLAN, WEEKS = window.WEEKS, N = 90;
  var LS_KEY = 'plan90.v1';
  var COMPANIES = { 1: 'TCS, Infosys', 2: 'Zoho, Freshworks', 3: 'Accenture, Cognizant', 4: 'Amazon, Walmart', 5: 'HCLTech, Wipro', 6: 'Tiger Analytics, LatentView' };
  var CATS = ['DSA', 'Full Stack', 'Data Science', 'SQL & DBMS', 'Aptitude', 'Project', 'CS core', 'Review & apply'];

  // ---------- helpers ----------
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var toIso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var fromIso = function (s) { var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  var fmt = function (d) { return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); };
  var fmtLong = function (d) { return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  // ---------- state ----------
  var S = loadLocal() || { start: toIso(new Date()), days: {} };
  var view = 'day';
  var cur = clamp(todayIdx(), 1, N);
  if (!S.apps) S.apps = {};
  if (!S.topics) S.topics = {};
  if (!S.custom) S.custom = {};
  if (typeof S.dsa !== 'number') S.dsa = 0;
  var STATUSES = ['Saved', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected', 'No response'];
  var db = null, base = '', cloud = false;

  function loadLocal() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (o && typeof o.start === 'string' && o.days) return o;
    } catch (e) {}
    return null;
  }
  function saveLocal() { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) {} }

  function dateOf(n) { var d = fromIso(S.start); d.setDate(d.getDate() + n - 1); return d; }
  function todayIdx() {
    var t = new Date(), a = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    return Math.round((a - fromIso(S.start)) / 864e5) + 1;
  }

  // ---------- plan -> daily checklist ----------
  function itemsFor(n) {
    var r = PLAN[n - 1], fs = r[0], ds = r[1], code = r[2], proj = r[3];
    var wd = dateOf(n).getDay(), co = COMPANIES[wd];
    var applySub = co ? 'Company research today: ' + co + '. Apply only to verified fresher roles.'
      : 'Sunday: take a mock assessment, review the week\u2019s applications and mistakes.';
    var a = [
      { k: 'recall', t: '6:00', c: 'Review & apply', title: 'Revision + active recall from yesterday', sub: 'Recall from memory first, then check your notes.' },
      { k: 'dsa', t: '6:30', c: 'DSA', title: 'DSA: ' + code, sub: 'At least 2 problems in Python or Java, written yourself.' },
      { k: 'fs', t: '9:00', c: 'Full Stack', title: 'Full Stack: ' + fs, sub: 'Learn the concept, then write the code yourself.' },
      { k: 'fsq', t: '10:30', c: 'Full Stack', title: 'Full Stack interview questions + mini assessment', sub: 'Explain it aloud first, then answer interview-style questions.' },
      { k: 'ds', t: '11:15', c: 'Data Science', title: 'Data Science: ' + ds, sub: 'Learn the concept, then run the code on data.' },
      { k: 'dsq', t: '12:45', c: 'Data Science', title: 'Data Science interview questions + mini assessment', sub: 'Together with Full Stack, aim for 10 technical questions today.' },
      { k: 'sql', t: '2:00', c: 'SQL & DBMS', title: 'SQL + DBMS timed query practice', sub: 'At least 5 queries, no copying.' },
      { k: 'apt', t: '3:15', c: 'Aptitude', title: 'Aptitude + timed placement questions', sub: '10 questions against the clock.' },
      { k: 'proj', t: '4:00', c: 'Project', title: 'Project: ' + proj, sub: 'Implement, test, commit to GitHub, add a short README note.' },
      { k: 'core', t: '6:00', c: 'CS core', title: 'OOP + OS + Computer Networks', sub: '45 minutes of fundamentals.' },
      { k: 'mock', t: '6:45', c: 'DSA', title: 'Company-specific coding / technical mock', sub: '45 minutes, timed.' },
      { k: 'apply', t: '7:30', c: 'Review & apply', title: 'Relevant job applications + daily review', sub: applySub },
      { k: 'explain', t: 'Night', c: 'Review & apply', title: 'I can explain today\u2019s learning aloud without notes', sub: 'End-of-day self-check. Add wrong answers to your mistake notebook.' }
    ];
    if (n % 7 === 0 || n === N) {
      a.push({ k: 'weekly', t: 'Check', c: 'Review & apply', title: 'Weekly checkpoint', sub: '1 Full Stack mock, 1 Data Science mock, 1 timed DSA / SQL / aptitude test, then update your application tracker.' });
    }
    return a;
  }

  function dayStat(n) {
    var it = itemsFor(n), d = S.days[n] || {}, done = 0;
    it.forEach(function (i) { if (d[i.k]) done++; });
    return { done: done, total: it.length, pct: done / it.length };
  }

  function totals() {
    var done = 0, total = 0, past = 0, pastDone = 0, full = 0, cat = {}, t = todayIdx();
    CATS.forEach(function (c) { cat[c] = [0, 0]; });
    var pcts = [];
    for (var n = 1; n <= N; n++) {
      var it = itemsFor(n), d = S.days[n] || {}, dd = 0;
      it.forEach(function (i) {
        total++; cat[i.c][1]++;
        if (d[i.k]) { done++; dd++; cat[i.c][0]++; }
      });
      pcts[n] = dd / it.length;
      if (dd === it.length) full++;
      if (n < t) { past += it.length; pastDone += dd; }
    }
    // streak: consecutive days at 80%+ ending today (or yesterday if today is below 80%)
    var streak = 0, from = clamp(t, 0, N);
    if (from >= 1 && pcts[from] < 0.8) from--;
    for (var k = from; k >= 1 && pcts[k] >= 0.8; k--) streak++;
    return { done: done, total: total, past: past, pastDone: pastDone, full: full, cat: cat, streak: streak, t: t };
  }

  // ---------- rendering ----------
  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function renderHero() {
    var T = totals(), pct = Math.round(T.done / T.total * 100);
    var dayTile, paceVal, paceSub;
    if (T.t < 1) { dayTile = '\u2013 / 90'; }
    else if (T.t > N) { dayTile = '90 / 90'; }
    else { dayTile = T.t + ' / 90'; }
    if (T.t < 1) { paceVal = 'Not started'; paceSub = 'Day 1 is ' + fmt(dateOf(1)); }
    else if (T.past === 0) { paceVal = 'Day 1'; paceSub = 'in progress'; }
    else {
      var behind = T.past - T.pastDone;
      paceVal = behind <= 0 ? 'On track' : behind + ' behind';
      paceSub = behind <= 0 ? 'all earlier days done' : 'tasks from earlier days';
    }
    $('#hero').innerHTML =
      '<div class="hero-top"><div><div class="big">' + pct + '<span>%</span></div><div class="muted">of the 90-day plan done</div></div>' +
      '<div class="muted tnum right">' + T.done.toLocaleString() + ' of ' + T.total.toLocaleString() + '<br>tasks checked</div></div>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="Overall progress"><i style="width:' + pct + '%"></i></div>' +
      '<div class="tiles">' +
      tile('Today', dayTile, T.t > N ? 'plan window over' : 'day of the plan') +
      tile('Days fully done', T.full, 'of 90') +
      tile('Streak', T.streak + (T.streak === 1 ? ' day' : ' days'), 'days at 80%+') +
      tile('Pace', paceVal, paceSub) + '</div>';
  }
  function tile(l, v, s) { return '<div class="tile"><div class="tl">' + esc(l) + '</div><div class="tv tnum">' + esc(v) + '</div><div class="ts">' + esc(s) + '</div></div>'; }

  function renderTabs() {
    ['day', 'progress', 'topics', 'apps'].forEach(function (v) {
      var b = $('#tab-' + v);
      b.setAttribute('aria-selected', view === v ? 'true' : 'false');
    });
  }

  function renderDay() {
    var n = cur, it = itemsFor(n), d = S.days[n] || {}, st = dayStat(n), t = todayIdx();
    var wk = Math.ceil(n / 7), isToday = n === t;
    var banner = '';
    if (t < 1 && n === 1) banner = '<div class="note">Your plan starts on ' + esc(fmtLong(dateOf(1))) + '. You can tick things off early or change Day 1 under Settings.</div>';
    if (t > N) banner = '<div class="note">The 90-day window is over. Check the Progress tab for the full picture.</div>';
    var rows = it.map(function (i) {
      var on = !!d[i.k];
      return '<li><button type="button" class="row' + (on ? ' on' : '') + '" role="checkbox" aria-checked="' + on + '" data-k="' + i.k + '">' +
        '<span class="box">' + CHECK + '</span>' +
        '<span class="txt"><span class="ttl">' + esc(i.title) + '</span><span class="sub">' + esc(i.sub) + '</span></span>' +
        '<span class="time">' + esc(i.t) + '</span></button></li>';
    }).join('');
    $('#view').innerHTML =
      banner +
      '<div class="daynav">' +
      '<button type="button" class="ghost" data-act="prev" aria-label="Previous day"' + (n <= 1 ? ' disabled' : '') + '>\u2039</button>' +
      '<div class="daytitle"><div class="dt">Day ' + n + (isToday ? ' <em>Today</em>' : '') + '</div>' +
      '<div class="muted">' + esc(fmt(dateOf(n))) + ' \u00b7 Week ' + wk + ': ' + esc(WEEKS[wk - 1]) + '</div></div>' +
      '<button type="button" class="ghost" data-act="next" aria-label="Next day"' + (n >= N ? ' disabled' : '') + '>\u203a</button></div>' +
      (isToday || t < 1 || t > N ? '' : '<button type="button" class="link" data-act="today">Jump to today (Day ' + clamp(t, 1, N) + ')</button>') +
      '<div class="dayprog"><div class="bar sm"><i id="dayfill" style="width:' + Math.round(st.pct * 100) + '%"></i></div>' +
      '<div class="muted tnum" id="daycount">' + st.done + ' / ' + st.total + ' done</div></div>' +
      '<ul class="list">' + rows + '</ul>' +
      '<div class="actions"><button type="button" class="ghost sm" data-act="all">Mark all done</button>' +
      '<button type="button" class="ghost sm" data-act="none">Clear day</button></div>';
  }

  function levelOf(p) { return p >= 1 ? 4 : p >= 0.67 ? 3 : p >= 0.34 ? 2 : p > 0 ? 1 : 0; }

  function renderProgress() {
    var T = totals(), t = todayIdx(), html = '';
    html += '<h2>90 days at a glance</h2><div class="grid" role="list">';
    for (var w = 1; w <= 13; w++) {
      var wDone = 0, wTotal = 0, cells = '';
      for (var c = 0; c < 7; c++) {
        var n = (w - 1) * 7 + c + 1;
        if (n > N) { cells += '<span class="cell empty"></span>'; continue; }
        var st = dayStat(n); wDone += st.done; wTotal += st.total;
        cells += '<button type="button" role="listitem" class="cell l' + levelOf(st.pct) + (n === t ? ' today' : '') + '" data-day="' + n + '" ' +
          'title="Day ' + n + ' \u00b7 ' + esc(fmt(dateOf(n))) + ' \u00b7 ' + st.done + '/' + st.total + ' done" aria-label="Day ' + n + ', ' + Math.round(st.pct * 100) + ' percent done">' + n + '</button>';
      }
      html += '<div class="wk"><div class="wl" title="' + esc(WEEKS[w - 1]) + '">Wk ' + w + '</div><div class="cells">' + cells + '</div>' +
        '<div class="wp tnum">' + Math.round(wDone / wTotal * 100) + '%</div></div>';
    }
    html += '</div><div class="legend muted"><span>None</span>' +
      [0, 1, 2, 3, 4].map(function (l) { return '<i class="sw l' + l + '"></i>'; }).join('') + '<span>All done</span><span class="gap">Outlined = today</span></div>';
    html += '<h2>By subject</h2><div class="cats">';
    CATS.forEach(function (c) {
      var a = T.cat[c], p = Math.round(a[0] / a[1] * 100);
      html += '<div class="crow"><div class="cn">' + esc(c) + '</div><div class="bar sm"><i style="width:' + p + '%"></i></div>' +
        '<div class="cp tnum">' + p + '%</div><div class="cc muted tnum">' + a[0] + '/' + a[1] + '</div></div>';
    });
    html += '</div>';
    html += '<details class="settings"><summary>Settings</summary><label for="start">Day 1 date</label>' +
      '<input type="date" id="start" value="' + esc(S.start) + '">' +
      '<p class="muted">Changing this shifts every date. Your ticks stay on the same day numbers.</p>' +
      '<div class="bk"><button type="button" class="ghost sm" data-act="export">Export backup</button>' +
      '<label class="ghost sm filebtn">Import backup<input type="file" id="import" accept="application/json,.json" hidden></label></div>' +
      '<p class="muted">A backup is one .json file with your ticks and applications. Export it now and then, especially before clearing browser data.</p></details>';
    $('#view').innerHTML = html;
  }

  function render() {
    renderHero(); renderTabs();
    if (view === 'day') renderDay(); else if (view === 'progress') renderProgress(); else if (view === 'topics') renderTopics(); else renderApps();
    renderSync();
  }


  // ---------- topics / syllabus ----------
  var SYL = window.SYLLABUS || [];
  var openSecs = {}, tflt = 'all', tq = '';
  function tkey(sec, g, t) { return sec.id + '|' + g.name + '|' + t; }
  function customFor(sid) {
    return Object.keys(S.custom).map(function (k) { return S.custom[k]; })
      .filter(function (c) { return c.sec === sid; }).sort(function (x, y) { return x.created - y.created; });
  }
  function secStats(sec) {
    var d = 0, t = 0;
    sec.groups.forEach(function (g) { g.items.forEach(function (x) { t++; if (S.topics[tkey(sec, g, x)]) d++; }); });
    customFor(sec.id).forEach(function (c) { t++; if (c.done) d++; });
    return [d, t];
  }
  function topicTotals() {
    var d = 0, t = 0;
    SYL.forEach(function (s) { var a = secStats(s); d += a[0]; t += a[1]; });
    return [d, t];
  }
  function tsumHtml() {
    var a = topicTotals(), p = a[1] ? Math.round(a[0] / a[1] * 100) : 0;
    return '<div class="hero-top"><div><div class="big sm2 tnum">' + a[0] + '<span> / ' + a[1] + '</span></div><div class="muted">topics covered</div></div>' +
      '<div class="big sm2 tnum">' + p + '<span>%</span></div></div>' +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '" aria-label="Topics covered"><i style="width:' + p + '%"></i></div>';
  }
  function trow(key, text, on, cid) {
    return '<div class="trw' + (on ? ' on' : '') + '" data-text="' + esc(text.toLowerCase()) + '">' +
      '<button type="button" class="trow" role="checkbox" aria-checked="' + on + '" data-t="' + esc(key) + '"><span class="box">' + CHECK + '</span><span class="ttx">' + esc(text) + '</span></button>' +
      (cid ? '<button type="button" class="tdel" data-tdel="' + esc(cid) + '" aria-label="Remove this topic">\u00d7</button>' : '') + '</div>';
  }
  function dsaHtml() {
    var n = S.dsa || 0, p = Math.min(100, Math.round(n / 180 * 100));
    return '<div class="dsac"><div><div class="tnum"><b id="dsan">' + n + '</b> <span class="muted">/ 180\u2013200 well-understood problems</span></div>' +
      '<div class="bar sm"><i id="dsab" style="width:' + p + '%"></i></div></div>' +
      '<div class="dsabtn"><button type="button" class="ghost sm" data-act="dsa-1" aria-label="Minus one problem">\u22121</button>' +
      '<button type="button" class="ghost sm" data-act="dsa+1" aria-label="Plus one problem">+1</button>' +
      '<button type="button" class="ghost sm" data-act="dsa+5" aria-label="Plus five problems">+5</button></div></div>';
  }
  function renderTopics() {
    var labels = { all: 'All', pending: 'Pending', done: 'Done' };
    var html = '<div class="tsumcard" id="tsum">' + tsumHtml() + '</div>' +
      '<div class="tbar"><input type="search" id="tq" placeholder="Search topics" aria-label="Search topics" value="' + esc(tq) + '">' +
      '<div class="flt">' + ['all', 'pending', 'done'].map(function (f) {
        return '<button type="button" class="chip' + (tflt === f ? ' ok' : '') + '" data-flt="' + f + '" aria-pressed="' + (tflt === f) + '">' + labels[f] + '</button>';
      }).join('') + '</div></div><div id="tlist" class="fl-' + tflt + '">';
    SYL.forEach(function (sec) {
      var st = secStats(sec), p = st[1] ? Math.round(st[0] / st[1] * 100) : 0;
      html += '<details class="tsec" data-sec="' + esc(sec.id) + '"' + (openSecs[sec.id] ? ' open' : '') + '><summary><span class="stt">' + esc(sec.title) +
        '</span><span class="scnt tnum muted" data-sc="' + esc(sec.id) + '">' + st[0] + '/' + st[1] + '</span></summary>' +
        '<div class="bar sm"><i data-sb="' + esc(sec.id) + '" style="width:' + p + '%"></i></div>';
      if (sec.note) html += '<p class="muted tnote">' + esc(sec.note) + '</p>';
      if (sec.id === 'dsa') html += dsaHtml();
      sec.groups.forEach(function (g) {
        if (g.name) html += '<h3>' + esc(g.name) + '</h3>';
        if (g.sub) html += '<p class="muted tnote">' + esc(g.sub) + '</p>';
        html += g.items.map(function (x) { var k = tkey(sec, g, x); return trow(k, x, !!S.topics[k]); }).join('');
      });
      var cu = customFor(sec.id);
      if (cu.length) html += '<h3>My topics</h3>' + cu.map(function (c) { return trow('c|' + c.id, c.text, !!c.done, c.id); }).join('');
      html += '<form class="addt" data-sec="' + esc(sec.id) + '" autocomplete="off"><input maxlength="100" placeholder="Add your own topic" aria-label="Add a topic to this section">' +
        '<button type="submit" class="ghost sm">Add</button></form></details>';
    });
    html += '</div>';
    $('#view').innerHTML = html;
    if (tq) applySearch();
  }
  function applySearch() {
    document.querySelectorAll('.tsec').forEach(function (d) {
      var n = 0;
      d.querySelectorAll('.trw').forEach(function (r) {
        var m = !tq || r.dataset.text.indexOf(tq) > -1;
        r.hidden = !m; if (m) n++;
      });
      d.hidden = !!tq && n === 0;
      d.open = tq ? n > 0 : !!openSecs[d.dataset.sec];
    });
  }
  function refreshTopicBits() {
    var s = $('#tsum'); if (s) s.innerHTML = tsumHtml();
    SYL.forEach(function (sec) {
      var st = secStats(sec), p = st[1] ? Math.round(st[0] / st[1] * 100) : 0;
      var c = document.querySelector('[data-sc="' + sec.id + '"]'), b = document.querySelector('[data-sb="' + sec.id + '"]');
      if (c) c.textContent = st[0] + '/' + st[1];
      if (b) b.style.width = p + '%';
    });
  }
  function bumpDsa(delta) {
    S.dsa = Math.max(0, (S.dsa || 0) + delta); saveLocal(); queueSettings();
    var n = $('#dsan'), b = $('#dsab');
    if (n) n.textContent = S.dsa;
    if (b) b.style.width = Math.min(100, Math.round(S.dsa / 180 * 100)) + '%';
  }

  // ---------- applications tracker ----------
  function newId() { return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function appList() {
    return Object.keys(S.apps).map(function (k) { return S.apps[k]; }).sort(function (a, b) { return b.created - a.created; });
  }
  function appSummary() {
    var list = appList(), today = toIso(new Date());
    var wk = new Date(); wk.setDate(wk.getDate() - 6);
    var weekIso = toIso(wk), inWeek = 0, interviews = 0, due = 0;
    list.forEach(function (a) {
      if (a.status !== 'Saved' && a.date >= weekIso && a.date <= today) inWeek++;
      if (a.status === 'Interview' || a.status === 'Offer') interviews++;
      if (a.follow && a.follow <= today && (a.status === 'Applied' || a.status === 'Assessment' || a.status === 'Interview')) due++;
    });
    var el = $('#appsum');
    if (!el) return;
    el.innerHTML = '<div class="tiles">' +
      tile('Applied, last 7 days', inWeek, 'target 10\u201315 a week') +
      tile('Total tracked', list.length, 'applications') +
      tile('Interviews / offers', interviews, 'in progress or won') +
      tile('Follow-ups due', due, 'today or overdue') + '</div>';
  }
  function opts(arr, sel) {
    return arr.map(function (s) { return '<option' + (s === sel ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('');
  }
  function renderApps() {
    var list = appList(), today = toIso(new Date());
    var html = '<div id="appsum"></div>' +
      '<details class="settings addform"' + (list.length ? '' : ' open') + '><summary>+ Add application</summary>' +
      '<form id="appform" autocomplete="off">' +
      '<div class="fgrid">' +
      '<label>Company<input id="f-company" required maxlength="80"></label>' +
      '<label>Role<input id="f-role" required maxlength="100"></label>' +
      '<label>Location<input id="f-location" maxlength="80"></label>' +
      '<label>Official job link<input id="f-link" placeholder="https://" maxlength="500"></label>' +
      '<label>Applied on<input type="date" id="f-date" value="' + today + '"></label>' +
      '<label>Resume version<select id="f-resume">' + opts(['Full Stack', 'Data / ML']) + '</select></label>' +
      '<label>Status<select id="f-status">' + opts(STATUSES, 'Applied') + '</select></label>' +
      '<label>Assessment date<input type="date" id="f-assess"></label>' +
      '<label>Follow-up date<input type="date" id="f-follow"></label>' +
      '</div>' +
      '<label class="chk"><input type="checkbox" id="f-elig"> I read the official job description and checked eligibility</label>' +
      '<button type="submit" class="primary">Add application</button></form></details>';
    if (!list.length) {
      html += '<p class="muted empty">Nothing here yet. Add each role you apply to so you can follow up on time.</p>';
    } else {
      html += '<ul class="list apps">' + list.map(function (a) {
        var link = /^https:\/\//.test(a.link || '') ? '<a class="chip lnk" href="' + esc(a.link) + '" target="_blank" rel="noopener noreferrer">Job link</a>' : '';
        return '<li class="app" data-id="' + esc(a.id) + '">' +
          '<div class="ah"><div class="am"><div class="at">' + esc(a.role) + '</div>' +
          '<div class="muted">' + esc(a.company) + (a.location ? ' \u00b7 ' + esc(a.location) : '') + ' \u00b7 ' + esc(fmt(fromIso(a.date))) + '</div></div>' +
          '<button type="button" class="ghost sm" data-del="' + esc(a.id) + '">Delete</button></div>' +
          '<div class="chips"><span class="chip">' + esc(a.resume) + ' resume</span>' +
          '<button type="button" class="chip ' + (a.elig ? 'ok' : 'no') + '" data-elig="' + esc(a.id) + '">' + (a.elig ? 'Eligibility checked' : 'Eligibility not checked') + '</button>' + link + '</div>' +
          '<div class="afields">' +
          '<label>Status<select data-f="status">' + opts(STATUSES, a.status) + '</select></label>' +
          '<label>Assessment<input type="date" data-f="assess" value="' + esc(a.assess || '') + '"></label>' +
          '<label>Follow-up<input type="date" data-f="follow" value="' + esc(a.follow || '') + '"></label></div></li>';
      }).join('') + '</ul>';
    }
    $('#view').innerHTML = html;
    appSummary();
  }
  function addApp() {
    var v = function (id) { return $('#f-' + id).value.trim(); };
    var a = {
      id: newId(), created: Date.now(), company: v('company'), role: v('role'), location: v('location'), link: v('link'),
      date: v('date') || toIso(new Date()), resume: v('resume'), status: v('status'), assess: v('assess'), follow: v('follow'),
      elig: $('#f-elig').checked
    };
    if (!a.company || !a.role) return;
    S.apps[a.id] = a; saveLocal(); queueApp(a.id); renderApps();
  }

  function renderSync() {
    $('#sync').textContent = cloud ? 'Saved to your account and this device.' : 'Saved on this device.';
  }

  // ---------- persistence ----------
  var timers = {}, chain = Promise.resolve();
  function queueDay(n) {
    if (!db) return;
    clearTimeout(timers[n]);
    timers[n] = setTimeout(function () {
      var keys = Object.keys(S.days[n] || {}).filter(function (k) { return S.days[n][k]; });
      chain = chain.then(function () { return db.doc(base + 'days/d' + n).set({ keys: keys, updated: Date.now() }); }).catch(function () {});
    }, 500);
  }
  function queueSettings() {
    if (!db) return;
    chain = chain.then(function () { return db.doc(base + 'settings/main').set({ start: S.start, dsa: S.dsa || 0, updated: Date.now() }); }).catch(function () {});
  }
  function queueTopics(sid) {
    if (!db) return;
    clearTimeout(timers['t' + sid]);
    timers['t' + sid] = setTimeout(function () {
      var keys = Object.keys(S.topics).filter(function (k) { return k.indexOf(sid + '|') === 0; });
      chain = chain.then(function () { return db.doc(base + 'topics/' + sid).set({ keys: keys, updated: Date.now() }); }).catch(function () {});
    }, 500);
  }
  function queueCustom(id) {
    if (!db) return;
    clearTimeout(timers['c' + id]);
    timers['c' + id] = setTimeout(function () {
      chain = chain.then(function () {
        var c = S.custom[id], ref = db.doc(base + 'custom/' + id);
        return c ? ref.set(c) : ref.delete();
      }).catch(function () {});
    }, 500);
  }

  function queueApp(id) {
    if (!db) return;
    clearTimeout(timers['app' + id]);
    timers['app' + id] = setTimeout(function () {
      chain = chain.then(function () {
        var a = S.apps[id];
        var ref = db.doc(base + 'apps/' + id);
        return a ? ref.set(a) : ref.delete();
      }).catch(function () {});
    }, 500);
  }

  function toggle(k) {
    var d = S.days[cur] || (S.days[cur] = {});
    if (d[k]) delete d[k]; else d[k] = 1;
    saveLocal(); queueDay(cur);
  }
  function setAll(on) {
    var d = {};
    if (on) itemsFor(cur).forEach(function (i) { d[i.k] = 1; });
    S.days[cur] = d; saveLocal(); queueDay(cur);
  }

  function refreshDayBits() {
    var st = dayStat(cur);
    var f = $('#dayfill'), c = $('#daycount');
    if (f) f.style.width = Math.round(st.pct * 100) + '%';
    if (c) c.textContent = st.done + ' / ' + st.total + ' done';
    renderHero();
  }

  // ---------- events ----------
  document.addEventListener('click', function (e) {
    var el = e.target.closest('button');
    if (!el) return;
    if (el.id === 'tab-day') { view = 'day'; render(); return; }
    if (el.id === 'tab-progress') { view = 'progress'; render(); return; }
    if (el.id === 'tab-apps') { view = 'apps'; render(); return; }
    if (el.id === 'tab-topics') { view = 'topics'; render(); return; }
    if (el.dataset.t !== undefined) {
      var tk = el.dataset.t, tOn;
      if (tk.indexOf('c|') === 0) {
        var cc = S.custom[tk.slice(2)]; if (!cc) return;
        cc.done = !cc.done; tOn = !!cc.done; queueCustom(cc.id);
      } else {
        if (S.topics[tk]) delete S.topics[tk]; else S.topics[tk] = 1;
        tOn = !!S.topics[tk]; queueTopics(tk.split('|')[0]);
      }
      saveLocal();
      el.setAttribute('aria-checked', tOn); el.parentNode.classList.toggle('on', tOn);
      refreshTopicBits(); return;
    }
    if (el.dataset.tdel) {
      delete S.custom[el.dataset.tdel]; saveLocal(); queueCustom(el.dataset.tdel); renderTopics(); return;
    }
    if (el.dataset.flt) {
      tflt = el.dataset.flt;
      var tl = $('#tlist'); if (tl) tl.className = 'fl-' + tflt;
      document.querySelectorAll('[data-flt]').forEach(function (b) {
        var on = b.dataset.flt === tflt; b.classList.toggle('ok', on); b.setAttribute('aria-pressed', on);
      });
      return;
    }
    if (el.dataset.elig) {
      var ap = S.apps[el.dataset.elig];
      if (ap) {
        ap.elig = !ap.elig; saveLocal(); queueApp(ap.id);
        el.className = 'chip ' + (ap.elig ? 'ok' : 'no');
        el.textContent = ap.elig ? 'Eligibility checked' : 'Eligibility not checked';
      }
      return;
    }
    if (el.dataset.del) {
      if (el.dataset.armed) {
        var id = el.dataset.del; delete S.apps[id]; saveLocal(); queueApp(id); renderApps();
      } else {
        el.dataset.armed = '1'; el.textContent = 'Tap again to delete';
        setTimeout(function () { if (el.isConnected) { delete el.dataset.armed; el.textContent = 'Delete'; } }, 3000);
      }
      return;
    }
    if (el.dataset.k) {
      toggle(el.dataset.k);
      var on = !!(S.days[cur] || {})[el.dataset.k];
      el.classList.toggle('on', on); el.setAttribute('aria-checked', on);
      refreshDayBits(); return;
    }
    if (el.dataset.day) { cur = +el.dataset.day; view = 'day'; render(); window.scrollTo(0, 0); return; }
    var a = el.dataset.act;
    if (a === 'prev') { cur = Math.max(1, cur - 1); render(); }
    else if (a === 'next') { cur = Math.min(N, cur + 1); render(); }
    else if (a === 'today') { cur = clamp(todayIdx(), 1, N); render(); }
    else if (a === 'all') { setAll(true); render(); }
    else if (a === 'none') { setAll(false); render(); }
    else if (a === 'export') { exportBackup(); }
    else if (a && a.indexOf('dsa') === 0) { bumpDsa(parseInt(a.slice(3), 10)); }
  });
  function exportBackup() {
    try {
      var blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob), l = document.createElement('a');
      l.href = url; l.download = 'plan-tracker-backup-' + toIso(new Date()) + '.json';
      document.body.appendChild(l); l.click(); l.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    } catch (e) {}
  }
  function importBackup(file) {
    var r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result);
        if (!o || typeof o.start !== 'string' || typeof o.days !== 'object') throw new Error('bad');
        S = { start: o.start, days: o.days || {}, apps: o.apps || {}, topics: o.topics || {}, custom: o.custom || {}, dsa: typeof o.dsa === 'number' ? o.dsa : 0 };
        saveLocal(); cur = clamp(todayIdx(), 1, N); render();
        if (db) { Object.keys(S.days).forEach(function (n) { queueDay(+n); }); Object.keys(S.apps).forEach(queueApp); queueSettings(); }
      } catch (e) { alert_('That file is not a tracker backup.'); }
    };
    r.readAsText(file);
  }
  function alert_(msg) { var s = $('#sync'); if (s) s.textContent = msg; }
  document.addEventListener('submit', function (e) {
    if (e.target.id === 'appform') { e.preventDefault(); addApp(); return; }
    var f = e.target.closest && e.target.closest('.addt');
    if (f) {
      e.preventDefault();
      var txt = f.querySelector('input').value.trim(); if (!txt) return;
      var c = { id: newId(), sec: f.dataset.sec, text: txt, created: Date.now(), done: false };
      S.custom[c.id] = c; openSecs[c.sec] = true; saveLocal(); queueCustom(c.id); renderTopics();
      var nf = document.querySelector('.addt[data-sec="' + c.sec + '"] input'); if (nf) nf.focus();
    }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'tq') { tq = e.target.value.trim().toLowerCase(); applySearch(); }
  });
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!tq && d.classList && d.classList.contains('tsec')) openSecs[d.dataset.sec] = d.open;
  }, true);
  document.addEventListener('change', function (e) {
    if (e.target.id === 'import' && e.target.files && e.target.files[0]) { importBackup(e.target.files[0]); return; }
    var f = e.target.dataset && e.target.dataset.f, card = e.target.closest && e.target.closest('.app');
    if (f && card && S.apps[card.dataset.id]) {
      S.apps[card.dataset.id][f] = e.target.value; saveLocal(); queueApp(card.dataset.id); appSummary(); return;
    }
    if (e.target.id === 'start' && /^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) {
      S.start = e.target.value; saveLocal(); queueSettings(); render();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (view !== 'day' || /input|select|textarea/i.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') { cur = Math.max(1, cur - 1); render(); }
    if (e.key === 'ArrowRight') { cur = Math.min(N, cur + 1); render(); }
  });

  // ---------- account sync (optional; page works without it) ----------
  function withTimeout(p, ms) {
    return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); })]);
  }
  async function initCloud() {
    try {
      if (!window.claude || !window.claude.use) return;
      var got = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      var dbm = got[0], user = got[1];
      if (!dbm || !user) return;
      var id = await user.id();
      var b = 'data/users/' + id + '/lists/';
      var res = await withTimeout(Promise.all([dbm.collection(b + 'days').get(), dbm.doc(b + 'settings/main').get(), dbm.collection(b + 'apps').get(), dbm.collection(b + 'topics').get(), dbm.collection(b + 'custom').get()]), 10000);
      var ds = res[0], ss = res[1], as = res[2], ts = res[3], cs = res[4];
      var fresh = !(ds.metadata && ds.metadata.fromCache);
      var remote = {};
      ds.docs.forEach(function (doc) {
        var m = /^d(\d+)$/.exec(doc.id), v = doc.data();
        if (m && v && Array.isArray(v.keys)) { var o = {}; v.keys.forEach(function (k) { o[k] = 1; }); remote[+m[1]] = o; }
      });
      db = dbm; base = b; cloud = true;
      var changed = false;
      Object.keys(remote).forEach(function (n) { S.days[n] = remote[n]; changed = true; });
      if (ss.exists && ss.data() && /^\d{4}-\d{2}-\d{2}$/.test(ss.data().start || '')) { S.start = ss.data().start; changed = true; }
      else if (fresh && !ss.exists) { queueSettings(); }
      if (fresh) {   // push anything that only exists on this device
        Object.keys(S.days).forEach(function (n) { if (!remote[n] && Object.keys(S.days[n]).length) queueDay(+n); });
      }
      var remoteApps = {};
      as.docs.forEach(function (doc) {
        var v = doc.data();
        if (v && v.id && v.company && v.role) { remoteApps[v.id] = v; }
      });
      Object.keys(remoteApps).forEach(function (id) { S.apps[id] = remoteApps[id]; changed = true; });
      if (fresh) {
        Object.keys(S.apps).forEach(function (id) { if (!remoteApps[id]) queueApp(id); });
      }
      var remoteSecs = {};
      ts.docs.forEach(function (doc) {
        var v = doc.data();
        if (v && Array.isArray(v.keys)) {
          remoteSecs[doc.id] = 1;
          Object.keys(S.topics).forEach(function (k) { if (k.indexOf(doc.id + '|') === 0) delete S.topics[k]; });
          v.keys.forEach(function (k) { S.topics[k] = 1; });
          changed = true;
        }
      });
      var remoteCustom = {};
      cs.docs.forEach(function (doc) {
        var v = doc.data();
        if (v && v.id && v.sec && v.text) { remoteCustom[v.id] = v; S.custom[v.id] = v; changed = true; }
      });
      if (ss.exists && ss.data() && typeof ss.data().dsa === 'number') { S.dsa = ss.data().dsa; changed = true; }
      if (fresh) {
        SYL.forEach(function (sec) {
          var has = Object.keys(S.topics).some(function (k) { return k.indexOf(sec.id + '|') === 0; });
          if (has && !remoteSecs[sec.id]) queueTopics(sec.id);
        });
        Object.keys(S.custom).forEach(function (id) { if (!remoteCustom[id]) queueCustom(id); });
      }
      if (changed) { saveLocal(); cur = clamp(todayIdx(), 1, N); }
      render();
    } catch (err) { /* stay local */ }
  }

  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  render();
  initCloud();
})();
