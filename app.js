(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ========= DOCTORS (edit here) ========= */
  const DEPTS = [
    { code: 'G', name: 'General Medicine', emoji: '🩺', color: '#14b8a6', doctors: [
      { n: 'A Praisy Bakkiyam', room: '101' }, { n: 'Abinaya M', room: '102' }, { n: 'Abitha B', room: '103' }, { n: 'Aravindkumar Sakthivel', room: '104' }] },
    { code: 'P', name: 'Pediatrics', emoji: '👶', color: '#f59e0b', doctors: [
      { n: 'Balasubramaniyam Sakthivel', room: '105' }, { n: 'Baranidharan Arvindhan', room: '106' }, { n: 'Charulatha D V', room: '107' }, { n: 'D Navina Tharini', room: '108' }] },
    { code: 'C', name: 'Cardiology', emoji: '❤️', color: '#ef4444', doctors: [
      { n: 'Daisy Inniyasi', room: '201' }, { n: 'Deepa Krishnan', room: '202' }, { n: 'Dhaarini Aswin Yegappan', room: '203' }] },
    { code: 'O', name: 'Orthopedics', emoji: '🦴', color: '#6366f1', doctors: [
      { n: 'G Gayathri', room: '204' }, { n: 'Gullanki Vara Naga Sai Sree', room: '205' }, { n: 'Ishwarya Krishnakumar', room: '206' }] },
    { code: 'D', name: 'Dental Care', emoji: '🦷', color: '#8b5cf6', doctors: [
      { n: 'Jananika B', room: '207' }, { n: 'Jayashree M', room: '208' }, { n: 'Jeevitha', room: '209' }] },
    { code: 'E', name: 'Eye Care', emoji: '👀', color: '#3b82f6', doctors: [
      { n: 'Jeevitha Shree', room: '210' }, { n: 'Jeyathakseena Ramanathan', room: '211' }, { n: 'Johana Anya Joseph', room: '212' }, { n: 'Kalaiselvan R', room: '213' }] },
    { code: 'N', name: 'Ear, Nose & Throat', emoji: '👂', color: '#0ea5e9', doctors: [
      { n: 'Kamal R', room: '214' }, { n: 'Kamaleshwaran A', room: '215' }, { n: 'Kanaga Rathnam', room: '216' }] },
    { code: 'S', name: 'Skin Care', emoji: '🧴', color: '#ec4899', doctors: [
      { n: 'Kanaga Sri M', room: '217' }, { n: 'Karal Mozhi M', room: '218' }, { n: 'Karthika Devi K', room: '219' }, { n: 'Kirubakaran Sd', room: '220' }] }
  ];
  const MINS_PER_VISIT = 10;

  /* ========= helpers ========= */
  const page = document.body.dataset.page;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const tokens = () => store.get('wk_tokens', []);
  const deptBy = c => DEPTS.find(d => d.code === c);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const time = iso => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = iso => new Date(iso).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' });
  const enc = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const dec = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0)))); };
  const fmtNo = (c, n) => c + '-' + String(n).padStart(3, '0');
  const counter = () => { const d = new Date().toDateString(); let c = store.get('wk_count', {}); if (c.day !== d) c = { day: d }; return c; };
  const take = c => { const k = counter(); k[c] = (k[c] || 0) + 1; store.set('wk_count', k); return k[c]; };
  const isToday = iso => new Date(iso).toDateString() === new Date().toDateString();
  function ageText(dob) {
    const b = new Date(dob), n = new Date(); let y = n.getFullYear() - b.getFullYear(), m = n.getMonth() - b.getMonth();
    if (n.getDate() < b.getDate()) m--; if (m < 0) { y--; m += 12; }
    return y > 0 ? `${y} yr${y > 1 ? 's' : ''}${m ? ' ' + m + ' mo' : ''}` : `${m} mo`;
  }
  function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3300); }

  /* ========= header + footer (no top bar) ========= */
  const nav = [['index.html', 'Home', 'home'], ['manage.html', 'Token Desk', 'manage']];
  $('#siteHeader').innerHTML = `
    <header class="head"><div class="wrap hd"><a class="brand" href="index.html"><img src="logo.svg" alt="Wizklub Hospital"></a>
      <button class="burger" aria-label="Menu">☰</button>
      <nav class="mainnav">${nav.map(n => `<a href="${n[0]}" class="${page === n[2] ? 'on' : ''}">${n[1]}</a>`).join('')}<a class="btn sm" href="token.html">Get a token</a></nav></div></header>`;
  $('#siteFooter').outerHTML = `<footer class="foot" id="contact"><div class="wrap fg">
    <div><img src="logo.svg" alt="Wizklub"><p>Caring for babies, kids, adults and seniors, all under one roof.</p></div>
    <div><h3>Visit us</h3><p>📍pallavaram</p><p>📞 044-21242124</p><p>🕗 Every day, 8 AM – 8 PM</p></div>
    <div><h3>Quick links</h3><a href="token.html">Get a token</a><a href="manage.html">Token desk</a><a href="index.html#doctors">Our doctors</a></div></div>
    <p class="copy">© ${new Date().getFullYear()} Wizklub Hospital</p></footer>`;
  $('.burger').onclick = () => $('.mainnav').classList.toggle('open');

  /* ========= effects ========= */
  document.addEventListener('click', e => {
    const b = e.target.closest('.btn'); if (!b) return;
    const r = b.getBoundingClientRect(), s = document.createElement('span');
    s.className = 'rip'; s.style.left = e.clientX - r.left + 'px'; s.style.top = e.clientY - r.top + 'px';
    b.appendChild(s); setTimeout(() => s.remove(), 600);
    for (let i = 0; i < 6; i++) {
      const st = document.createElement('i'), a = i / 6 * 6.28;
      st.className = 'star'; st.textContent = ['⭐', '✨', '💜'][i % 3];
      st.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(a) * 50}px;--dy:${Math.sin(a) * 50}px`;
      document.body.appendChild(st); setTimeout(() => st.remove(), 800);
    }
  });
  const bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
  addEventListener('scroll', () => { const h = document.documentElement; bar.style.width = (h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1) * 100) + '%'; }, { passive: true });
  const glow = document.createElement('div'); glow.className = 'glow'; document.body.appendChild(glow);
  addEventListener('pointermove', e => { glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
  function confetti() { const c = ['#8b7bff', '#3ee0c8', '#ffc65c', '#ff7aa8', '#ffffff']; for (let i = 0; i < 46; i++) { const d = document.createElement('i'); d.className = 'conf'; d.style.cssText = `left:${Math.random() * 100}vw;background:${c[i % 5]};animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random() * .5}s;--r:${Math.random() * 720 - 360}deg`; document.body.appendChild(d); setTimeout(() => d.remove(), 4500); } }
  function tilt() { $$('[data-tilt]:not(.tl)').forEach(el => { el.classList.add('tl');
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); el.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 14 + 'deg'); });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); }); }); }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target.dataset.count) countUp(e.target, +e.target.dataset.count);
  }), { threshold: .15 });
  const watch = () => { tilt(); $$('[data-reveal]:not(.in),[data-count]').forEach((el, i) => { el.style.setProperty('--i', i % 6); io.observe(el); }); };
  function countUp(el, to) { let n = 0; const step = Math.max(1, Math.ceil(to / 30)); const t = setInterval(() => { n = Math.min(to, n + step); el.textContent = n; if (n >= to) clearInterval(t); }, 35); }

  /* ================= HOME ================= */
  function home() {
    $('#mq').innerHTML = [...DEPTS, ...DEPTS].map(d => `<span>${d.emoji} ${d.name}</span>`).join('');
    const words = ['kids', 'adults', 'families', 'seniors', 'everyone'], rot = $('#rot'); let wi = 0;
    setInterval(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('swap'); void rot.offsetWidth; rot.classList.add('swap'); }, 2200);

    let current = '';
    const grid = $('#docGrid'), chips = $('#docFilter');
    const drawDocs = () => {
      grid.innerHTML = DEPTS.filter(d => !current || d.code === current).flatMap(d => d.doctors.map(x =>
        `<article class="dcard" data-reveal style="--c:${d.color}"><div class="av">${esc(x.n.charAt(0))}</div><div class="dinfo"><h3>${esc(x.n)}</h3><p>${d.emoji} ${d.name}</p><span class="room">Room ${x.room}</span></div></article>`)).join('');
      watch();
    };
    chips.innerHTML = `<button class="fchip on" data-c="">All</button>` + DEPTS.map(d => `<button class="fchip" data-c="${d.code}">${d.emoji} ${d.name}</button>`).join('');
    chips.addEventListener('click', e => {
      const b = e.target.closest('.fchip'); if (!b) return;
      $$('.fchip').forEach(x => x.classList.remove('on')); b.classList.add('on');
      current = b.dataset.c; drawDocs();
    });
    drawDocs();
    $('[data-stat=depts]').dataset.count = DEPTS.length;
    $('[data-stat=docs]').dataset.count = DEPTS.reduce((a, d) => a + d.doctors.length, 0);
    $('[data-stat=mins]').dataset.count = MINS_PER_VISIT;
  }

  /* ================= CREATE TOKEN ================= */
  function tokenPage() {
    let dept = null;
    const f = $('#tokenForm'), docSel = $('#doctor');
    $('#deptChips').innerHTML = DEPTS.map((d, i) => `<button type="button" class="dchip" data-c="${d.code}" style="--c:${d.color};--i:${i}"><span>${d.emoji}</span>${d.name}</button>`).join('');
    $('#dob').max = new Date().toISOString().split('T')[0];
    const bad = (el, msg) => { const w = el.closest('.field'); w.classList.remove('bad'); void w.offsetWidth; if (msg) { w.classList.add('bad'); w.querySelector('.err').textContent = msg; } else w.querySelector('.err').textContent = ''; return !msg; };
    $('#deptChips').addEventListener('click', e => {
      const c = e.target.closest('.dchip'); if (!c) return;
      $$('.dchip').forEach(x => x.classList.remove('sel')); c.classList.add('sel');
      dept = deptBy(c.dataset.c); $('#deptErr').textContent = '';
      docSel.disabled = false;
      docSel.innerHTML = `<option value="">Choose a doctor</option>` + dept.doctors.map(x => `<option value="${esc(x.n)}|${x.room}">${esc(x.n)} (Room ${x.room})</option>`).join('');
      if (dept.doctors.length === 1) docSel.selectedIndex = 1;
    });
    $('#phone').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); });
    $('#dob').addEventListener('change', e => { $('#age').value = e.target.value ? ageText(e.target.value) : ''; });

    f.addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#name').value.trim(), dob = $('#dob').value, phone = $('#phone').value;
      let ok = true;
      ok = bad($('#name'), name.length < 2 ? 'Please enter the patient\'s name' : '') && ok;
      let dm = '';
      if (!dob) dm = 'Please choose date of birth'; else if (new Date(dob) > new Date()) dm = 'Date cannot be in the future';
      else if ((new Date() - new Date(dob)) / 31557600000 > 120) dm = 'Please check the date of birth';
      ok = bad($('#dob'), dm) && ok;
      ok = bad($('#phone'), /^\d{10}$/.test(phone) ? '' : 'Enter a 10-digit phone number') && ok;
      if (!dept) { ok = false; $('#deptErr').textContent = 'Please pick a department'; }
      ok = bad(docSel, docSel.value ? '' : 'Please choose a doctor') && ok;
      if (!ok) return;

      const [doctor, room] = docSel.value.split('|'), now = new Date();
      const ahead = tokens().filter(t => isToday(t.ts) && t.doctor === doctor && (t.status === 'waiting' || t.status === 'serving')).length;
      const tk = {
        id: Date.now().toString(36), no: fmtNo(dept.code, take(dept.code)), code: dept.code, name, dob, age: ageText(dob), phone,
        dept: dept.name, doctor, room, ts: now.toISOString(), exp: new Date(now.getTime() + ahead * MINS_PER_VISIT * 60000).toISOString(), ahead, status: 'waiting'
      };
      store.set('wk_tokens', [...tokens(), tk]);
      f.querySelector('.btn').textContent = '🎉 Token ready!';
      setTimeout(() => location.href = 'qr.html?id=' + tk.id, 600);
    });
  }

  /* ================= QR PAGE ================= */
  function ticketUrl(t) {
    const base = store.get('wk_base', '').replace(/\/(index|ticket|qr)\.html$/, '').replace(/\/+$/, '');
    const root = base ? base + '/ticket.html' : new URL('ticket.html', location.href).href;
    return root + '?d=' + enc({ t: t.no, n: t.name, a: t.age, dp: t.dept, dr: t.doctor, r: t.room, i: t.ts, e: t.exp, c: t.code });
  }
  function qrPage() {
    const t = tokens().find(x => x.id === new URLSearchParams(location.search).get('id'));
    if (!t) { $('#qrMain').innerHTML = `<div class="panel empty"><b>🧸</b>We couldn't find that token.<div class="row center"><a class="btn" href="token.html">Create a token</a></div></div>`; return; }
    const d = deptBy(t.code);
    $('.qr-info').style.setProperty('--pc', d.color);
    const set = (id, v) => $(id).textContent = v;
    set('#qNo', t.no); set('#qName', t.name); set('#qDoc', t.doctor); set('#qDept', t.dept); set('#qRoom', 'Room ' + t.room); set('#qIssued', time(t.ts)); set('#qExp', time(t.exp));
    const draw = () => {
      const box = $('#qrcode'); box.innerHTML = '';
      new QRCode(box, { text: ticketUrl(t), width: 240, height: 240, colorDark: '#17104a', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
    };
    draw(); confetti();
    const n = $('#notice');
    const local = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
   
    $('#dl').onclick = () => {
      const c = $('#qrcode canvas'), i = $('#qrcode img'), u = c ? c.toDataURL('image/png') : i && i.src; if (!u) return;
      const a = document.createElement('a'); a.href = u; a.download = `wizklub-${t.no}.png`; a.click();
    };
  }

  /* ================= TICKET (opened by scanning) ================= */
  function ticketPage() {
    const box = $('#slipBox'); let t;
    try { t = dec(new URLSearchParams(location.search).get('d') || ''); } catch (e) {}
    if (!t || !t.t) { box.innerHTML = `<div class="panel empty"><b>🧸</b>This token link looks incomplete.<div class="row center"><a class="btn" href="token.html">Get a token</a></div></div>`; return; }
    const d = deptBy(t.c) || DEPTS[0];
    const rows = [['Patient', esc(t.n)], ['Age', esc(t.a)], ['Doctor', esc(t.dr)], ['Department', esc(t.dp)], ['Room number', 'Room ' + esc(t.r)], ['Date', date(t.i)], ['Token issued', time(t.i)], ['Expected time', time(t.e)]];
    box.innerHTML = `<article class="slip" style="--c:${d.color}">
      <div class="slip-top"><img src="logo.svg" alt="Wizklub Hospital"><span class="badge">OPD Token</span></div>
      <div class="slip-hero"><small>Token number</small><div class="slip-no">${esc(t.t)}</div>
        <span class="ok"><svg viewBox="0 0 24 24"><path d="M4 12l6 6L20 6" stroke-linecap="round" stroke-linejoin="round"/></svg>Confirmed</span><svg class="ecg" viewBox="0 0 300 60"><path pathLength="1" d="M0 30H70L85 30L95 6L110 54L122 30H190L202 20L212 38L222 30H300"/></svg></div>
      <dl class="det">${rows.map((r, i) => `<div style="--i:${i}"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>
      <p class="slip-note">Please reach Room ${esc(t.r)} about 10 minutes before your expected time and show this screen at the desk. Expected time may change depending on the queue.</p>
      <div class="row"><button class="btn alt" onclick="print()">Print / Save</button><a class="btn" href="index.html">Wizklub Hospital</a></div></article>`;
  }

  /* ================= TOKEN MANAGEMENT ================= */
  function managePage() {
    $('#today').textContent = new Date().toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    $('#f').insertAdjacentHTML('beforeend', DEPTS.map(d => `<option value="${d.code}">${d.name}</option>`).join(''));
    const label = { waiting: 'Waiting', serving: 'Now serving', done: 'Completed', skipped: 'Skipped' };
    const prev = {};
    function save(all, id, fn) { const t = all.find(x => x.id === id); if (t) fn(t); store.set('wk_tokens', all); render(); }
    function call(id) {
      const all = tokens(), t = all.find(x => x.id === id); if (!t) return;
      all.forEach(x => { if (x.doctor === t.doctor && x.status === 'serving') x.status = 'done'; });
      t.status = 'serving'; store.set('wk_tokens', all); render();
      const msg = `Token ${t.no}, ${t.name}, please go to room ${t.room}`; toast('🔔 ' + msg);
      try { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(msg)); } catch (e) {}
    }
    function render() {
      const all = tokens().filter(t => isToday(t.ts)), q = $('#q').value.toLowerCase(), f = $('#f').value;
      const cnt = s => all.filter(t => t.status === s).length;
      const st = [['Waiting', cnt('waiting'), '#ffc65c'], ['Now serving', cnt('serving'), '#4ade80'], ['Completed', cnt('done'), '#3ee0c8'], ['Total today', all.length, '#a99cff']];
      $('#stats').innerHTML = st.map(s => `<div class="s4" style="--c:${s[2]}"><b class="${prev[s[0]] !== s[1] ? 'pop' : ''}">${s[1]}</b><span>${s[0]}</span></div>`).join(''); st.forEach(s => prev[s[0]] = s[1]);
      $('#boards').innerHTML = DEPTS.map(d => {
        const cur = all.filter(t => t.code === d.code && t.status === 'serving'), w = all.filter(t => t.code === d.code && t.status === 'waiting').length;
        return `<div class="board" style="--c:${d.color}"><div class="bh"><span>${d.emoji}</span>${d.name}</div><div class="now">${cur.length ? cur.map(t => t.no).join(', ') : '–'}</div><small>Now serving</small><div class="bf"><span>${w} waiting</span><button class="btn sm" data-next="${d.code}" ${w ? '' : 'disabled'}>Call next</button></div></div>`;
      }).join('');
      const rank = { serving: 0, waiting: 1, skipped: 2, done: 3 };
      const list = all.filter(t => (!f || t.code === f) && (!q || [t.name, t.no, t.phone, t.doctor].join(' ').toLowerCase().includes(q)))
        .sort((a, b) => rank[a.status] - rank[b.status] || new Date(a.ts) - new Date(b.ts));
      $('#list').innerHTML = list.length ? list.map(t => {
        const dd = deptBy(t.code) || DEPTS[0];
        const acts = (t.status === 'waiting' ? `<button class="go" data-a="call" data-id="${t.id}">Call</button><button data-a="skip" data-id="${t.id}">Skip</button>` : '') +
          (t.status === 'serving' ? `<button class="go" data-a="done" data-id="${t.id}">Done</button>` : '') +
          (t.status === 'skipped' ? `<button data-a="again" data-id="${t.id}">Re-queue</button>` : '') + `<button class="x" data-a="del" data-id="${t.id}" title="Delete">🗑</button>`;
        return `<div class="row-t ${t.status}" style="--c:${dd.color}"><b class="tno">${t.no}</b><div><strong>${esc(t.name)}</strong><small>${esc(t.age)} · 📞 ${esc(t.phone)}</small></div><div class="dr"><strong>${esc(t.doctor)}</strong><small>${t.dept} · Room ${t.room}</small></div><div class="tm"><strong>${time(t.ts)}</strong><small>Expected ${time(t.exp)}</small></div><span class="chip s-${t.status}">${label[t.status]}</span><div class="acts">${acts}</div></div>`;
      }).join('') : `<div class="panel empty"><b>🧸</b>No tokens yet. New tokens will show up here.</div>`;
    }
    $('#list').addEventListener('click', e => {
      const b = e.target.closest('button[data-a]'); if (!b) return; const id = b.dataset.id, a = b.dataset.a, all = tokens();
      if (a === 'call') call(id);
      else if (a === 'skip') save(all, id, t => t.status = 'skipped');
      else if (a === 'done') save(all, id, t => t.status = 'done');
      else if (a === 'again') save(all, id, t => t.status = 'waiting');
      else if (a === 'del' && confirm('Delete this token?')) { store.set('wk_tokens', all.filter(x => x.id !== id)); render(); }
    });
    $('#boards').addEventListener('click', e => {
      const b = e.target.closest('[data-next]'); if (!b) return;
      const n = tokens().filter(t => isToday(t.ts) && t.code === b.dataset.next && t.status === 'waiting').sort((a, c) => new Date(a.ts) - new Date(c.ts))[0];
      if (n) call(n.id);
    });
    $('#clear').onclick = () => { if (confirm("Clear all of today's tokens?")) { store.set('wk_tokens', tokens().filter(t => !isToday(t.ts))); store.set('wk_count', {}); render(); } };
    $('#q').addEventListener('input', render); $('#f').addEventListener('change', render);
    addEventListener('storage', render);
    render();
  }

  ({ home, token: tokenPage, qr: qrPage, ticket: ticketPage, manage: managePage }[page] || (() => {}))();
  watch();
})();