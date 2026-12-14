/* "Ask about John" bot: keyword matcher and interface. Data lives in ask-data.js. */
(function () {
  var DATA = window.ASK_DATA || [];
  var byId = {};
  DATA.forEach(function (d) { byId[d.id] = d; });

  var STOP = {};
  ('a an the and or but if of to in on at by for with from as is are was were be been am do does did can could would should will ' +
   'i me my we our you your he him his she her it its they them their this that these those what whats which who whom whose ' +
   'how when where why about any some tell please just so than then there here has have had not no yes also very really john johns winterhouse ' +
   'know thing things get got let like want wanted ask asking')
    .split(' ').forEach(function (w) { STOP[w] = 1; });

  function stem(w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (w.length > 4 && /(ing|ers)$/.test(w)) return w.slice(0, -3);
    if (w.length > 3 && /(ed|es)$/.test(w) && w.length > 4) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function words(text) {
    return String(text).toLowerCase().replace(/c#/g, 'csharp').replace(/\.net/g, 'dotnet').replace(/node\.js/g, 'nodejs')
      .replace(/[^a-z0-9%+\s]/g, ' ').split(/\s+/).filter(Boolean).map(stem);
  }
  function norm(text) { return ' ' + words(text).join(' ') + ' '; }

  /* Index each entry once. */
  DATA.forEach(function (d) {
    d._phrases = d.k.map(function (p) { return { text: norm(p), n: words(p).length }; });
    d._title = norm(d.title);
    var sig = {};
    d.k.concat([d.title]).forEach(function (p) { words(p).forEach(function (w) { if (!STOP[w]) sig[w] = 1; }); });
    d._sig = sig;
  });

  function match(question) {
    var q = norm(question);
    var qWords = words(question).filter(function (w) { return !STOP[w]; });
    if (!qWords.length) return null;
    var best = null, bestScore = 0;
    DATA.forEach(function (d) {
      var s = 0;
      if (q === d._title) s += 100;
      d._phrases.forEach(function (p) {
        if (p.text.trim() && q.indexOf(p.text) !== -1) s += 3 * p.n + (p.n > 1 ? 2 : 0);
      });
      var seen = {};
      qWords.forEach(function (w) { if (d._sig[w] && !seen[w]) { seen[w] = 1; s += 1; } });
      if (s > bestScore) { bestScore = s; best = d; }
    });
    return bestScore >= 3 ? best : null;
  }

  window.AskJohn = { data: DATA, match: match, byId: byId };

  /* ---------- Interface ---------- */
  var launcher = document.getElementById('askLaunch');
  var panel = document.getElementById('askPanel');
  if (!launcher || !panel) return;

  var log = document.getElementById('askLog');
  var form = document.getElementById('askForm');
  var input = document.getElementById('askInput');
  var chips = document.getElementById('askChips');
  var browse = document.getElementById('askBrowse');
  var closeBtn = document.getElementById('askClose');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var API = window.ASK_API || '';
  var history = [];
  var STARTERS = ['why-hire', 'tested-bot', 'availability', 'gofundme', 'ai-use', 'tools-list'];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function scroll() { log.scrollTop = log.scrollHeight; }
  function say(text, who, links) {
    var m = el('div', 'msg ' + who);
    m.appendChild(el('p', null, text));
    if (links && links.length) {
      var row = el('div', 'msg-links');
      links.forEach(function (l) {
        var a = el('a', null, l[0]);
        a.href = l[1];
        if (/^https?:/.test(l[1])) { a.target = '_blank'; a.rel = 'noopener'; }
        row.appendChild(a);
      });
      m.appendChild(row);
    }
    log.appendChild(m);
    scroll();
    return m;
  }
  function setChips(ids) {
    chips.textContent = '';
    ids.forEach(function (id) {
      var d = byId[id];
      if (!d) return;
      var b = el('button', 'chip-q', d.title);
      b.type = 'button';
      b.setAttribute('data-id', id);
      b.addEventListener('click', function () { ask(d.title); });
      chips.appendChild(b);
    });
  }
  var pending = null;
  var busy = false;
  var MAIL = [['Email John', 'mailto:Jwinterhouse3@gmail.com?subject=Quality%20engineering%20role']];

  function scripted(question, note) {
    var d = match(question);
    if (d) {
      say((note ? note + ' ' : '') + d.a, 'bot', d.l);
      setChips(d.r);
    } else {
      say((note ? note + ' ' : '') + 'I do not have an answer for that one, and I would rather say so than guess. John can answer it directly.', 'bot', MAIL);
      setChips(STARTERS.slice(0, 4));
    }
    scroll();
  }

  // Asks the AI Worker. Rejects on any failure so the caller can fall back to the scripted answers.
  function askAI(question) {
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 18000);
    return fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question, history: history.slice(-6) }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (res) {
      clearTimeout(timer);
      if (res.status === 429) { var e = new Error('rate'); e.rate = true; throw e; }
      if (!res.ok) throw new Error('http ' + res.status);
      return res.json();
    }).then(function (data) {
      if (!data || typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('empty');
      return data.reply;
    });
  }

  function ask(question) {
    question = question.trim();
    if (!question || busy) return;
    say(question, 'you');
    input.value = '';
    clearTimeout(pending);
    if (!API) {
      var run = function () { scripted(question); };
      if (reduce) run(); else pending = setTimeout(run, 280);
      return;
    }
    busy = true;
    form.setAttribute('aria-busy', 'true');
    var typing = say('Thinking…', 'bot typing');
    askAI(question).then(function (reply) {
      typing.remove();
      history.push({ role: 'user', content: question }, { role: 'assistant', content: reply });
      var d = match(question);
      say(reply, 'bot ai');
      setChips(d ? d.r : STARTERS.slice(0, 4));
    }).catch(function (err) {
      typing.remove();
      scripted(question, err && err.rate ? 'You are asking quickly, so here is a scripted answer.' : 'The AI is not available right now, so here is a scripted answer.');
    }).then(function () {
      busy = false;
      form.removeAttribute('aria-busy');
      scroll();
    });
  }

  function open() {
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    launcher.classList.add('open');
    if (!log.children.length) {
      say(API ? 'Hi, I am an AI assistant that only answers from facts about John. Ask about his experience, skills, results or availability, or pick a question below.' : 'Hi, I am a scripted bot. Ask me about John\'s experience, skills, results or availability, or pick a question below.', 'bot');
      setChips(STARTERS);
    }
    input.focus();
  }
  function close() {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.classList.remove('open');
    launcher.focus();
  }
  launcher.addEventListener('click', function () { if (panel.hidden) open(); else close(); });
  closeBtn.addEventListener('click', close);
  panel.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') close(); });
  form.addEventListener('submit', function (ev) { ev.preventDefault(); ask(input.value); });

  /* Browse list, grouped by category. */
  var cats = [];
  DATA.forEach(function (d) { if (cats.indexOf(d.category) === -1) cats.push(d.category); });
  var count = document.getElementById('askCount');
  if (count) count.textContent = DATA.length;
  var sub = document.getElementById('askSub');
  if (sub && API) sub.textContent = 'AI answers limited to facts from John\'s resume, with a scripted backup. Tested.';
  cats.forEach(function (c) {
    var g = el('div', 'browse-group');
    g.appendChild(el('h3', null, c));
    DATA.filter(function (d) { return d.category === c; }).forEach(function (d) {
      var b = el('button', 'browse-q', d.title);
      b.type = 'button';
      b.addEventListener('click', function () { browse.open = false; ask(d.title); });
      g.appendChild(b);
    });
    document.getElementById('askList').appendChild(g);
  });
})();
