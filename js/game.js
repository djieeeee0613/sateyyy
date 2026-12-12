/* 沙爹檔 Satay Kopitiam — 主程式 */
(function () {
  'use strict';

  const { f, clamp, mix, grad, hex2rgb, ICON } = Art;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);

  // ================= 資料 =================
  const MARINADE = {
    shallot:    { name: '紅蔥頭', ms: 'Bawang merah', color: '#c06088', tab: 'spice', core: 4 },
    garlic:     { name: '蒜頭',   ms: 'Bawang putih', color: '#f1e9d2', tab: 'spice', core: 4 },
    lemongrass: { name: '香茅',   ms: 'Serai',        color: '#b9cf6a', tab: 'spice', core: 4 },
    turmeric:   { name: '薑黃',   ms: 'Kunyit',       color: '#e8902a', tab: 'spice', core: 4 },
    galangal:   { name: '南薑',   ms: 'Lengkuas',     color: '#ead2ae', tab: 'spice', extra: 2 },
    coriander:  { name: '芫荽籽', ms: 'Ketumbar',     color: '#b08a52', tab: 'spice', extra: 2 },
    cumin:      { name: '小茴香', ms: 'Jintan',       color: '#8a6a3a', tab: 'spice', extra: 1 },
    gula:       { name: '椰糖',   ms: 'Gula Melaka',  color: '#8a4a22', tab: 'season', extra: 3 },
    salt:       { name: '鹽',     ms: 'Garam',        color: '#ffffff', tab: 'season', extra: 2 },
    soy:        { name: '醬油',   ms: 'Kicap',        color: '#3a2418', tab: 'season', extra: 1 },
    oil:        { name: '油',     ms: 'Minyak',       color: '#f2c94c', tab: 'season', extra: 1 },
    durian:     { name: '榴槤',   ms: 'Durian',       color: '#d8cf5a', tab: 'weird', troll: true },
    kopi:       { name: '咖啡粉', ms: 'Serbuk kopi',  color: '#4a2c1a', tab: 'weird', troll: true },
    condensed:  { name: '煉乳',   ms: 'Susu pekat',   color: '#f6efd9', tab: 'weird', troll: true },
  };
  const MEATS = {
    chicken: { name: '雞腿肉', ms: 'Ayam',    raw: '#f0b9a6' },
    beef:    { name: '牛肉',   ms: 'Daging',  raw: '#b8434a' },
    mutton:  { name: '羊肉',   ms: 'Kambing', raw: '#a5465a' },
  };
  const TIMES = {
    t10:   { name: '10 分鐘', ms: '10 minit',   pts: 1, tint: 0.3 },
    t1h:   { name: '1 小時',  ms: '1 jam',      pts: 4, tint: 0.7 },
    night: { name: '隔夜',    ms: 'Semalaman',  pts: 6, tint: 1 },
    d3:    { name: '三天',    ms: '3 hari',     pts: 0, tint: 1 },
  };
  const SAUCE = {
    peanut:  { name: '花生碎', ms: 'Kacang',     color: '#c98d4a', pts: 6, w: 2.4, tab: 'main' },
    chili:   { name: '辣椒醬', ms: 'Cili boh',   color: '#b8281e', pts: 3, w: 1.3, tab: 'main' },
    santan:  { name: '椰漿',   ms: 'Santan',     color: '#f7f1e3', pts: 2, w: .45, tab: 'main' },
    gula:    { name: '椰糖',   ms: 'Gula Melaka', color: '#7a3e1c', pts: 2, w: .7, tab: 'main' },
    asam:    { name: '羅望子', ms: 'Asam jawa',  color: '#5a3420', pts: 2, w: .5, tab: 'main' },
    serai:   { name: '香茅',   ms: 'Serai',      color: '#b9cf6a', pts: 0, w: .3, tab: 'main' },
    ketchup: { name: '番茄醬', ms: 'Sos tomato', color: '#d6312a', troll: true, w: 1.2, tab: 'weird' },
    mayo:    { name: '美乃滋', ms: 'Mayonis',    color: '#f8f0c8', troll: true, w: 1.2, tab: 'weird' },
  };
  const SIDES = {
    cucumber: { name: '小黃瓜', ms: 'Timun',      pts: 2 },
    onion:    { name: '紅洋蔥', ms: 'Bawang',     pts: 1.5 },
    ketupat:  { name: '米糕',   ms: 'Nasi impit', pts: 1.5 },
  };

  const ENDINGS = [
    { id: 'legend',   name: '加影傳說',       ms: 'Sate Legenda',     desc: '香茅、薑黃、炭香、花生醬全部到位。加影來的老師傅吃了一口，默默把你的照片貼上牆。', quote: 'Wah, ini baru sate! 這個才叫沙爹啦！' },
    { id: 'star',     name: '夜市人氣王',     ms: 'Raja Pasar Malam', desc: '隊伍排到馬路對面，連隔壁賣 cendol 的阿姨都來買。', quote: 'Boss, tambah 20 cucuk! 老闆，再來 20 支！' },
    { id: 'mutton',   name: '羊肉老饕',       ms: 'Pakar Kambing',    desc: '羊肉外焦內嫩、完全沒有羶味，老饕們點頭如搗蒜。', quote: '這個羊肉可以打包回去給阿嬤嗎？' },
    { id: 'home',     name: '媽媽的味道',     ms: 'Rasa Mak',         desc: '不算完美，但很有家的感覺，像開齋節時家裡烤的那一盤。', quote: 'Sedap juga lah. 還不錯吃啦。' },
    { id: 'okay',     name: '還可以啦',       ms: 'Boleh lah',        desc: '能吃，不過大家禮貌性地多點了幾杯 teh ais。', quote: 'Hmm… boleh lah, boleh lah.' },
    { id: 'disaster', name: '災難現場',       ms: 'Bencana',          desc: '客人看了一眼，轉身去點 roti bakar。', quote: '老闆，我改點吐司就好…' },
    { id: 'durian',   name: '榴槤沙爹',       ms: 'Sate Durian',      desc: '整條街都聞到了。一半的人逃跑，另一半在排隊。', quote: '這是…什麼新口味？！' },
    { id: 'kopi',     name: '咖啡沙爹',       ms: 'Sate Kopi',        desc: 'Kopitiam 限定創意料理，烤肉吃起來像早餐那杯 kopi O。', quote: '老闆，你是不是把早餐跟晚餐搞混了？' },
    { id: 'fire',     name: '竹籤大火',       ms: 'Lidi Terbakar',    desc: '竹籤沒泡水，烤到一半整排燒起來。消防隊叔叔順便買了十支。', quote: 'Api! Api! 著火啦！' },
    { id: 'charcoal', name: '黑炭串',         ms: 'Sate Arang',       desc: '肉跟炭已經分不出來了，可以直接丟回爐子當燃料。', quote: '這是…炭還是肉？' },
    { id: 'raw',      name: '半生不熟',       ms: 'Separuh Masak',    desc: '裡面還是粉紅色的。客人默默放下竹籤。', quote: '老闆，這個…還沒好吧？' },
    { id: 'sour',     name: '三天酸肉',       ms: 'Daging Masam',     desc: '醃了整整三天，肉都醃到發酸了。', quote: '怎麼有一股…酸酸的味道？' },
    { id: 'plain',    name: '白肉串',         ms: 'Sate Kosong',      desc: '醃料裡一樣香料都沒有，吃起來就是烤白肉。', quote: '香茅呢？薑黃呢？靈魂呢？' },
    { id: 'nosauce',  name: '沒有花生的花生醬', ms: 'Tiada Kacang',   desc: '沙爹沒有花生醬，就像 nasi lemak 沒有 sambal。', quote: '醬呢？我的花生醬呢？' },
    { id: 'western',  name: '洋派沙爹',       ms: 'Sate Mat Salleh',  desc: '加了番茄醬和美乃滋的花生醬。外國遊客很喜歡，本地人沉默了。', quote: 'Interesting… very interesting.' },
    { id: 'sweet',    name: '甜到蛀牙',       ms: 'Manis Gila',       desc: '糖下太多，吃完要去看牙醫。', quote: 'Manis gila! 甜死了！' },
    { id: 'spicy',    name: '辣到噴火',       ms: 'Pedas Berapi',     desc: '辣椒醬加太多，客人一直灌冰美祿。', quote: 'Air! Air! Milo ais satu!' },
  ];

  // ================= 音效（WebAudio 合成，免音檔） =================
  const Sfx = {
    ctx: null, on: true, sz: null, bl: null,
    init() {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
      try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; }
    },
    tone(freq, dur, type, vol, slide) {
      if (!this.on || !this.ctx) return;
      const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq * slide), t + dur);
      g.gain.setValueAtTime(vol || 0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(c.destination);
      o.start(t); o.stop(t + dur + 0.02);
    },
    noiseBuf() {
      if (this._nb) return this._nb;
      const c = this.ctx, b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return (this._nb = b);
    },
    burst(dur, freq, vol, type) {
      if (!this.on || !this.ctx) return;
      const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.noiseBuf();
      fl.type = type || 'bandpass'; fl.frequency.value = freq;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      s.connect(fl).connect(g).connect(c.destination);
      s.start(t); s.stop(t + dur + 0.02);
    },
    startSizzle() {
      if (!this.ctx || this.sz) return;
      const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
      s.buffer = this.noiseBuf(); s.loop = true;
      fl.type = 'highpass'; fl.frequency.value = 2800;
      g.gain.value = 0;
      s.connect(fl).connect(g).connect(c.destination); s.start();
      this.sz = { s, g };
    },
    setSizzle(v) { if (this.sz) this.sz.g.gain.setTargetAtTime(this.on ? v : 0, this.ctx.currentTime, 0.1); },
    stopSizzle() { if (this.sz) { try { this.sz.s.stop(); } catch (e) { /* 已停止 */ } this.sz = null; } },
    startBlend() {
      if (!this.ctx || this.bl || !this.on) return;
      const c = this.ctx, o = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain();
      o.type = 'sawtooth'; o.frequency.value = 95;
      fl.type = 'lowpass'; fl.frequency.value = 900;
      g.gain.value = 0.05;
      o.connect(fl).connect(g).connect(c.destination); o.start();
      this.bl = { o, g };
    },
    stopBlend() { if (this.bl) { try { this.bl.o.stop(); } catch (e) { /* 已停止 */ } this.bl = null; } },
    pop() { this.tone(500 + Math.random() * 250, 0.09, 'sine', 0.14, 1.7); },
    tick() { this.tone(320, 0.05, 'square', 0.05); },
    ding() { this.tone(880, 0.25, 'triangle', 0.12); setTimeout(() => this.tone(1320, 0.4, 'triangle', 0.1), 120); },
    bad() { this.tone(240, 0.3, 'sawtooth', 0.07, 0.6); },
    whoosh() { this.burst(0.25, 700, 0.14); },
    splash() { this.burst(0.4, 1300, 0.2); },
    squish() { this.tone(180, 0.12, 'sine', 0.12, 0.5); this.burst(0.1, 500, 0.06); },
    flare() { this.burst(0.5, 3500, 0.12, 'highpass'); },
  };

  // ================= 狀態 =================
  const S = {};
  function resetState() {
    Object.assign(S, {
      step: 0,
      marinade: {}, chunks: [], blend: 0, tab1: 'spice',
      meat: null, massage: 0, marTime: null, tab2: 'meat', layout: [], rawColor: '#f0b9a6',
      soaked: false, skewers: [], cur: [], meterT: 0,
      grill: null,
      sauce: {}, sauceChunks: [], simmer: 0, tab5: 'main',
      sides: {},
    });
  }

  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  function pasteColor() {
    let tot = 0, rgb = [0, 0, 0];
    for (const [id, n] of Object.entries(S.marinade)) {
      const w = { salt: 0.2, oil: 0.3, turmeric: 4, gula: 0.4, soy: 0.5, shallot: 0.6, garlic: 0.5 }[id] || 1;
      const c = hex2rgb(MARINADE[id].color);
      rgb = rgb.map((v, i) => v + c[i] * w * n);
      tot += w * n;
    }
    if (!tot) return null;
    return '#' + rgb.map((v) => Math.round(v / tot).toString(16).padStart(2, '0')).join('');
  }
  function marinateProgress() {
    const m = Math.min(1, S.massage / 6);
    const t = S.marTime ? TIMES[S.marTime].tint : 0;
    return clamp(0.25 * m + 0.75 * t * (0.5 + 0.5 * m), 0, 1);
  }
  function marinatedRaw(p) {
    const base = MEATS[S.meat || 'chicken'].raw;
    const pc = pasteColor();
    if (!pc) return base;
    return mix(base, pc, clamp(p, 0, 1) * 0.72);
  }
  function cookColor(d) {
    const raw = S.rawColor;
    let gold = S.marinade.turmeric ? '#d68a2c' : '#b0703e';
    if (S.meat && S.meat !== 'chicken') gold = mix(gold, '#7a3a1c', 0.35);
    return grad([[0, raw], [45, mix(raw, gold, 0.45)], [95, gold], [118, '#7a3c18'], [136, '#3b1d0e'], [160, '#161010']], d);
  }
  function sauceBase() {
    let tot = 0, rgb = [0, 0, 0];
    for (const [id, n] of Object.entries(S.sauce)) {
      const c = hex2rgb(SAUCE[id].color), w = SAUCE[id].w;
      rgb = rgb.map((v, i) => v + c[i] * w * n); tot += w * n;
    }
    if (!tot) return null;
    return '#' + rgb.map((v) => Math.round(v / tot).toString(16).padStart(2, '0')).join('');
  }
  function sauceColor() {
    const b = sauceBase();
    if (!b) return null;
    const cooked = mix(b, '#a8561f', clamp(S.simmer / 60, 0, 1) * 0.35);
    if (S.simmer < 60) return mix(cooked, '#f3e2c4', ((60 - S.simmer) / 60) * 0.25);
    if (S.simmer > 110) return mix(cooked, '#3a1c0c', (S.simmer - 110) / 45);
    return cooked;
  }

  // ================= DOM =================
  const layer = $('#layer'), fx = $('#fx'), hud = $('#hud'), trayEl = $('#tray'), nextBtn = $('#btnNext'), stage = $('#stage');
  let step = null, holding = null, last = 0;

  function show(id) { $$('.screen').forEach((s) => s.classList.toggle('active', s.id === id)); }

  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1700);
  }
  // 在舞台上飄字（x、y 用場景座標）
  function popText(text, x, y, cls) {
    const r = stage.getBoundingClientRect();
    const scale = Math.max(r.width / 400, r.height / 440);
    const ox = (r.width - 400 * scale) / 2, oy = r.height - 440 * scale;
    const d = document.createElement('div');
    d.className = 'pop ' + (cls || '');
    d.textContent = text;
    d.style.left = ox + x * scale + 'px';
    d.style.top = oy + y * scale + 'px';
    hud.appendChild(d);
    setTimeout(() => d.remove(), 1000);
  }

  function tabsHTML(tabs, cur) {
    return `<div class="tabs">${tabs.map(([id, n, ms]) => `<button class="tab${id === cur ? ' on' : ''}" data-act="tab" data-id="${id}">${n} <small>${ms}</small></button>`).join('')}</div>`;
  }
  function itemsHTML(list, opts) {
    opts = opts || {};
    return `<div class="items${opts.cols3 ? ' cols3' : ''}">${list.map(([id, d]) => {
      const n = opts.counts ? opts.counts[id] || 0 : 0;
      const sel = opts.sel === id || (opts.toggle && n);
      return `<button class="item${sel ? ' sel' : ''}${d.troll ? ' troll' : ''}" data-act="${opts.act || 'add'}" data-id="${id}">
        <svg viewBox="0 0 60 60">${ICON[opts.iconPrefix ? opts.iconPrefix + id : id]}</svg>
        <span>${d.name}</span><small>${d.ms}</small>${n && !opts.toggle ? `<i class="cnt">${n}</i>` : ''}</button>`;
    }).join('')}</div>`;
  }

  // ================= 步驟 1：打醃料 =================
  const JAR_BOTTOM = 352;
  const Step1 = {
    title: '打醃料', ms: 'Bancuh Perapan',
    hint: '點食材丟進果汁機，再<b>按住「打碎」</b>。經典沙爹少不了香茅和薑黃！',
    scene() {
      layer.innerHTML = `
        <ellipse cx="200" cy="422" rx="96" ry="13" fill="#5a3010" opacity=".18"/>
        <g id="blender">
          <path d="M145 360h110l12 52q2 8-6 8H139q-8 0-6-8Z" fill="#c8402f"/>
          <path d="M150 366h100l2 10H148Z" fill="#e05a45"/>
          <circle cx="200" cy="394" r="11" fill="#f3e6d0" stroke="#8a2a1e" stroke-width="2"/>
          <path d="M200 394l6-6" stroke="#8a2a1e" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="160" y="404" width="12" height="6" rx="2" fill="#f3e6d0"/><rect x="228" y="404" width="12" height="6" rx="2" fill="#f3e6d0"/>
          <rect x="146" y="350" width="108" height="12" rx="3" fill="#9a2e24"/>
          <path d="M138 196L262 196L250 352L150 352Z" fill="#e8f4f8" opacity=".45"/>
          <g clip-path="url(#jarClip)">
            <g id="chunks"></g>
            <path id="paste" d="" fill="none"/>
            <path d="M184 346l16-10 16 10" stroke="#9aa5ab" stroke-width="4" fill="none" stroke-linecap="round"/>
          </g>
          <path d="M138 196L262 196L250 352L150 352Z" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>
          <path d="M150 206L158 340" stroke="#fff" stroke-width="7" opacity=".45" stroke-linecap="round"/>
          <path d="M262 214q32 0 32 30v50q0 26-34 26" stroke="#f2f8fa" stroke-width="9" fill="none" opacity=".85"/>
          <rect x="132" y="182" width="136" height="16" rx="6" fill="#3a3a3a"/>
          <rect x="184" y="170" width="32" height="14" rx="4" fill="#2a2a2a"/>
        </g>`;
      this.draw();
    },
    draw() {
      const n = S.chunks.length;
      $('#chunks').innerHTML = S.chunks.map((c) => {
        const g = `<g transform="translate(${c.x} ${c.y}) rotate(${c.r}) scale(.55) translate(-30 -30)">${ICON[c.id]}</g>`;
        const out = c.isNew ? `<g class="drop">${g}</g>` : g;
        c.isNew = false;
        return out;
      }).join('');
      this.update(0);
      void n;
    },
    update(t) {
      const chunks = $('#chunks'), paste = $('#paste');
      if (!chunks) return;
      chunks.setAttribute('opacity', f(1 - (S.blend / 100) * 0.97));
      const pc = pasteColor();
      if (!pc || S.blend <= 0) { paste.setAttribute('d', ''); return; }
      const H = Math.min(140, 26 + S.chunks.length * 6) * (S.blend / 100);
      const y0 = JAR_BOTTOM - H, w = holding === 'blend' ? 7 : 3, ph = Math.sin(t * 18) * w;
      paste.setAttribute('d', `M130 ${f(y0 + ph)}Q165 ${f(y0 - w - ph)} 200 ${f(y0)}T270 ${f(y0 - ph)}V362H130Z`);
      paste.setAttribute('fill', pc);
    },
    tray() {
      const tabs = [['spice', '香料', 'Rempah'], ['season', '調味', 'Perasa'], ['weird', '怪東西', 'Pelik']];
      const list = Object.entries(MARINADE).filter(([, m]) => m.tab === S.tab1);
      return tabsHTML(tabs, S.tab1) + itemsHTML(list, { counts: S.marinade }) +
        `<div class="actions">
          <button class="btn" data-act="reset">倒掉</button>
          <button class="btn red hold" data-hold="blend"><span class="fill" id="holdFill" style="width:${S.blend}%"></span><span class="lbl">按住打碎 <small>Kisar</small></span></button>
        </div>`;
    },
    onAct(act, id) {
      if (act === 'tab') { S.tab1 = id; renderTray(); return; }
      if (act === 'reset') {
        S.marinade = {}; S.chunks = []; S.blend = 0; Sfx.splash(); this.draw(); renderTray(); return;
      }
      if (act === 'add') {
        const n = (S.marinade[id] || 0) + 1;
        if (n > 6) { toast('這個已經放很多了！'); return; }
        S.marinade[id] = n;
        const k = S.chunks.length;
        S.chunks.push({ id, x: f(rand(160, 240)), y: f(JAR_BOTTOM - 14 - Math.floor(k / 5) * 13 - rand(0, 6)), r: f(rand(-40, 40)), isNew: true });
        if (S.blend > 0) S.blend = Math.max(0, S.blend * (S.chunks.length - 1) / S.chunks.length - 8);
        Sfx.pop();
        if (MARINADE[id].troll) popText('呃…確定？', 200, 180, 'bad');
        this.draw(); renderTray();
      }
    },
    onHoldStart(h) {
      if (h !== 'blend') return;
      if (!S.chunks.length) { toast('先放一些食材進去！'); return; }
      Sfx.startBlend(); $('#blender').classList.add('shake');
    },
    onHold(h, dt) {
      if (h !== 'blend' || !S.chunks.length) return;
      const before = S.blend;
      S.blend = Math.min(100, S.blend + dt * 32);
      const fill = $('#holdFill'); if (fill) fill.style.width = S.blend + '%';
      if (before < 100 && S.blend >= 100) { Sfx.ding(); popText('滑順！', 200, 170, 'good'); }
      updateNext();
    },
    onHoldEnd() { Sfx.stopBlend(); const b = $('#blender'); if (b) b.classList.remove('shake'); },
    tick(dt, t) { this.update(t); },
    canNext() { return S.chunks.length > 0 && S.blend >= 25; },
  };

  // ================= 步驟 2：醃肉 =================
  function makeLayout() {
    const arr = [];
    for (let i = 0; i < 14; i++) {
      const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random());
      arr.push({ x: f(200 + Math.cos(a) * r * 100), y: f(306 + Math.sin(a) * r * 54), w: f(rand(32, 42)), h: f(rand(24, 30)), r: f(rand(-60, 60)) });
    }
    return arr;
  }
  const Step2 = {
    title: '醃肉', ms: 'Perap Daging',
    hint: '選一種肉，<b>點碗抓一抓</b>讓醬料入味，再決定要醃多久。',
    scene() {
      const pc = pasteColor();
      const absorbed = Math.min(1, S.massage / 6);
      const col = marinatedRaw(marinateProgress());
      let s = `<g id="bowl" data-hit="bowl">${Art.enamelBowl(200, 300, 160, 100)}`;
      if (pc) s += `<ellipse cx="200" cy="310" rx="${f(110 - absorbed * 40)}" ry="${f(56 - absorbed * 20)}" fill="${pc}" opacity="${f(0.9 - absorbed * 0.5)}"/>`;
      if (S.meat) {
        S.layout.forEach((p) => { s += Art.piece(p.x, p.y, p.w, p.h, col, p.r, {}); });
      } else {
        s += `<text x="200" y="314" text-anchor="middle" font-size="17" fill="#fff" stroke="#8a5530" stroke-width="3" paint-order="stroke" font-weight="700">↓ 先在下面選一種肉</text>`;
      }
      s += '</g>';
      layer.innerHTML = s;
    },
    tray() {
      const tabs = [['meat', '選肉', 'Daging'], ['time', '醃多久', 'Masa']];
      const list = S.tab2 === 'meat' ? Object.entries(MEATS) : Object.entries(TIMES);
      const sel = S.tab2 === 'meat' ? S.meat : S.marTime;
      return tabsHTML(tabs, S.tab2) + itemsHTML(list, { sel, act: S.tab2 === 'meat' ? 'meat' : 'time', cols3: S.tab2 === 'meat' }) +
        `<div class="actions"><button class="btn big" data-act="massage"><svg viewBox="0 0 60 60"><path d="M18 50V26q0-4 4-4t4 4v8-14q0-4 4-4t4 4v14-10q0-4 4-4t4 4v12-6q0-4 4-4t4 4v14q0 14-14 16H32q-10 0-14-10Z" fill="#f6d2b4" stroke="#b07a52" stroke-width="2"/></svg>抓一抓 <small>Gaul</small>&nbsp;<b>${Math.min(S.massage, 6)}/6</b></button></div>`;
    },
    onAct(act, id) {
      if (act === 'tab') { S.tab2 = id; renderTray(); return; }
      if (act === 'meat') {
        if (S.meat !== id) { S.meat = id; S.layout = makeLayout(); S.massage = 0; }
        Sfx.pop(); S.tab2 = S.marTime ? 'meat' : 'time';
        this.scene(); renderTray(); return;
      }
      if (act === 'time') {
        if (!S.meat) { toast('先選肉！'); S.tab2 = 'meat'; renderTray(); return; }
        S.marTime = id; Sfx.tick(); this.clockPop(id); this.scene(); renderTray(); return;
      }
      if (act === 'massage') this.massage();
    },
    onHit(h) { if (h === 'bowl') this.massage(); },
    massage() {
      if (!S.meat) { toast('先選一種肉！'); return; }
      S.massage = Math.min(10, S.massage + 1);
      S.layout.forEach((p) => { p.x = f(clamp(p.x + rand(-18, 18), 115, 285)); p.y = f(clamp(p.y + rand(-12, 12), 266, 346)); p.r = f(p.r + rand(-30, 30)); });
      Sfx.squish();
      this.scene();
      $('#bowl').classList.add('squish');
      if (S.massage === 6) popText('入味了！', 200, 220, 'good');
      renderTray();
    },
    clockPop(id) {
      $$('.clock-pop', hud).forEach((e) => e.remove());
      const d = document.createElement('div');
      d.className = 'clock-pop';
      d.innerHTML = `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#fffaf0" stroke="#e4573a" stroke-width="4"/><path class="hand" d="M30 30V12" stroke="#3a2a1a" stroke-width="3.5" stroke-linecap="round"/><circle cx="30" cy="30" r="3" fill="#e4573a"/></svg><b>醃 ${TIMES[id].name}…</b>`;
      hud.appendChild(d);
      setTimeout(() => d.remove(), 1500);
    },
    canNext() { return !!S.meat && !!S.marTime; },
    leave() { S.rawColor = marinatedRaw(marinateProgress()); },
  };

  // ================= 步驟 3：串肉 =================
  const SKEWERS = 5, PER = 3;
  const Step3 = {
    title: '串肉', ms: 'Cucuk Sate',
    hint: '竹籤要<b>先泡水</b>，烤的時候才不會燒起來。指針走到綠色區按「串！」',
    enter() { S.cur = []; S.skewers = []; S.meterT = 0; },
    scene() {
      const col = S.rawColor;
      const done = S.skewers.length, used = done * PER + S.cur.length, left = SKEWERS * PER - used;
      let s = '';
      // 左：肉碗
      s += Art.enamelBowl(82, 345, 66, 42);
      const spots = [[62, 340], [86, 334], [106, 346], [70, 356], [94, 358], [80, 346], [58, 352], [104, 334], [84, 364], [66, 330], [98, 340], [76, 338], [90, 350], [60, 344], [110, 354]];
      for (let i = 0; i < left; i++) s += Art.piece(spots[i][0], spots[i][1], 24, 18, col, (i * 47) % 80 - 40, {});
      // 右：泡竹籤的水盆
      s += `<ellipse cx="322" cy="364" rx="70" ry="12" fill="#5a3010" opacity=".16"/>
        <ellipse cx="322" cy="350" rx="66" ry="42" fill="#3b7fc4"/><ellipse cx="322" cy="348" rx="58" ry="35" fill="#8fc9e8"/>
        <path d="M282 340q20-8 40 0t40 0" stroke="#d4ecf7" stroke-width="2.5" fill="none"/>`;
      if (S.soaked) {
        for (let i = 0; i < SKEWERS - done; i++) s += `<path d="M${296 + i * 13} 356L${284 + i * 15} 248" stroke="#e3c48c" stroke-width="4.5" stroke-linecap="round"/>`;
      } else {
        s += `<g transform="translate(322 236) rotate(-8)">`;
        for (let i = 0; i < SKEWERS - done; i++) s += `<path d="M-62 ${-8 + i * 4}L64 ${-10 + i * 4}" stroke="#e3c48c" stroke-width="4.5" stroke-linecap="round"/>`;
        s += `<rect x="-6" y="-14" width="10" height="26" fill="#d23a2e" rx="2"/></g>`;
      }
      // 左上：已串好的
      S.skewers.forEach((sk, i) => {
        s += `<g transform="translate(${30 + i * 22} 292) scale(.5)">${Art.skewer(sk, col, { stick: '#e3c48c' })}</g>`;
      });
      // 中：正在串的這支
      if (done < SKEWERS) {
        s += `<g transform="translate(200 424) scale(1.3)" id="curSk">${Art.skewer(S.cur, col)}</g>`;
        if (S.cur.length < PER) {
          const y = 424 - 1.3 * (122 - S.cur.length * 34);
          s += `<rect x="176" y="${f(y - 20)}" width="48" height="40" rx="12" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 5" opacity=".9"/>`;
        }
      } else {
        s += `<text x="200" y="300" text-anchor="middle" font-size="22" font-weight="700" fill="#c23b26">全部串好了！</text>`;
      }
      layer.innerHTML = s;
    },
    tray() {
      const done = S.skewers.length, used = done * PER + S.cur.length;
      return `<div class="meter"><div class="zone"></div><div class="perfect"></div><div class="ptr" id="ptr"></div></div>
        <div class="progress-txt">第 ${Math.min(done + 1, SKEWERS)} / ${SKEWERS} 串 · 這串 ${S.cur.length}/${PER} 塊</div>
        <div class="actions">
          <button class="btn" data-act="soak" ${S.soaked || used > 0 ? 'disabled' : ''}><svg viewBox="0 0 60 60">${ICON.soak}</svg>${S.soaked ? '泡好了' : '泡竹籤'}</button>
          <button class="btn red big" data-act="thread" ${done >= SKEWERS ? 'disabled' : ''}>串！<small>Cucuk!</small></button>
        </div>`;
    },
    onAct(act) {
      if (act === 'soak') {
        S.soaked = true; Sfx.splash(); popText('泡水中…', 322, 300, 'good'); this.scene(); renderTray(); return;
      }
      if (act === 'thread') {
        if (S.skewers.length >= SKEWERS) return;
        const p = (Math.sin(S.meterT) + 1) / 2;
        const q = clamp(1 - Math.abs(p - 0.5) * 2.4, 0, 1);
        S.cur.push({ q, off: f((1 - q) * rand(-12, 12)), rot: f((1 - q) * rand(-38, 38)) });
        const y = 424 - 1.3 * (122 - (S.cur.length - 1) * 34);
        if (q > 0.85) { popText('完美！', 250, y, 'good'); Sfx.ding(); } else if (q > 0.5) { popText('不錯', 250, y, ''); Sfx.pop(); } else { popText('歪了…', 250, y, 'bad'); Sfx.bad(); }
        if (S.cur.length === PER) {
          S.skewers.push(S.cur); S.cur = [];
          if (S.skewers.length === SKEWERS) toast('五串都好了，可以去烤了！');
        }
        this.scene(); renderTray();
      }
    },
    tick(dt) {
      if (S.skewers.length >= SKEWERS) return;
      S.meterT += dt * (2.7 + S.skewers.length * 0.3);
      const ptr = $('#ptr');
      if (ptr) ptr.style.left = ((Math.sin(S.meterT) + 1) / 2) * 100 + '%';
    },
    canNext() { return S.skewers.length >= SKEWERS; },
  };

  // ================= 步驟 4：炭烤 =================
  const GX = [62, 112, 162, 212, 262], PY = [212, 246, 280];
  const Step4 = {
    title: '炭烤', ms: 'Bakar',
    hint: '<b>點肉串翻面</b>。肉串下面的小條是背面熟度，綠色最剛好。扇火會變旺，刷油更香！',
    nextLabel: '起爐 ▶',
    enter() {
      S.grill = {
        heat: 35, time: 0, oilCd: 0, oiled: 0, smokeT: 0,
        sk: S.skewers.map((p) => ({ pieces: p, a: 0, b: 0, down: 'a', stick: 0, oil: 0 })),
      };
      Sfx.startSizzle();
    },
    scene() {
      let s = `<rect x="22" y="168" width="356" height="146" rx="10" fill="#3b3b3e"/>
        <rect x="32" y="178" width="336" height="124" rx="5" fill="#1b1817"/>`;
      // 固定的炭塊
      let seed = 7;
      const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
      for (let i = 0; i < 46; i++) {
        const x = 42 + rnd() * 316, y = 186 + rnd() * 108, rx = 10 + rnd() * 9;
        s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(rx * 0.7)}" fill="#2c2422" stroke="#3d322e" stroke-width="1.5"/>`;
      }
      s += `<rect id="glow" x="32" y="178" width="336" height="124" rx="5" fill="url(#coalGlow)" opacity=".4"/>`;
      seed = 3;
      for (let i = 0; i < 18; i++) {
        const x = 46 + rnd() * 308, y = 190 + rnd() * 100;
        s += `<ellipse class="hotspot" style="animation-delay:${f(rnd() * 1.3)}s" cx="${f(x)}" cy="${f(y)}" rx="${f(5 + rnd() * 6)}" ry="${f(3 + rnd() * 3)}" fill="#ff8a2a"/>`;
      }
      s += `<g id="hotGroup" opacity=".4"></g>`;
      s += `<rect x="22" y="300" width="356" height="18" rx="5" fill="#2a2a2d"/><rect x="22" y="300" width="356" height="3" fill="#555"/>`;
      // 肉串
      S.grill.sk.forEach((sk, i) => {
        let g = `<g data-hit="sk" data-i="${i}" transform="translate(${GX[i]} 0)">
          <rect x="-27" y="178" width="54" height="240" fill="transparent"/>
          <g id="skin${i}">
          <path id="st${i}" d="M-2.6 400V194L0 182L2.6 194V400Z" fill="#e3c48c" stroke="#a8875a" stroke-width=".8"/>`;
        sk.pieces.forEach((p, j) => {
          g += `<g transform="translate(${p.off} ${PY[j]}) rotate(${p.rot})">
            <rect id="pc${i}_${j}" x="-19" y="-15" width="38" height="30" rx="11" fill="${S.rawColor}" stroke="#00000033" stroke-width="1.2"/>
            <path id="ch${i}_${j}" d="M-13 -3L13 -9M-13 9L13 3" stroke="#2a140a" stroke-width="3" stroke-linecap="round" opacity="0"/>
            <path id="gl${i}_${j}" d="M-12 -10q10-3 20 0" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".2"/></g>`;
        });
        g += `</g>
          <rect x="-23" y="405" width="46" height="8" rx="4" fill="url(#doneGrad)" stroke="#fff" stroke-width="1.5"/>
          <rect id="mk${i}" x="-24" y="401" width="4" height="16" rx="2" fill="#fff" stroke="#3a2a1a" stroke-width="1.2"/>
        </g>`;
        s += g;
      });
      layer.innerHTML = s;
      hud.innerHTML = `<div class="hud-card" style="left:10px;top:10px">⏱ <span id="gTime">0:00</span></div>
        <div class="hud-card" style="right:10px;top:10px">🔥 火力 <div class="hud-bar"><div class="fill heat-fill" id="heatFill"></div></div></div>`;
      this.update();
    },
    tray() {
      return `<div class="actions">
          <button class="btn big" data-act="fan" id="btnFan"><svg viewBox="0 0 60 60">${ICON.fan}</svg>扇火 <small>Kipas</small></button>
          <button class="btn big" data-act="oil" id="btnOil"><svg viewBox="0 0 60 60">${ICON.brush}</svg>刷油 <small>Sapu</small></button>
        </div>
        <div class="actions">
          <button class="btn big" data-act="flipAll"><svg viewBox="0 0 60 60">${ICON.flip}</svg>全部翻面 <small>Terbalik</small></button>
        </div>`;
    },
    onAct(act) {
      const g = S.grill;
      if (act === 'fan') {
        g.heat = Math.min(100, g.heat + 10); Sfx.whoosh();
        const b = $('#btnFan'); b.classList.remove('wave'); void b.offsetWidth; b.classList.add('wave');
        for (let i = 0; i < 5; i++) this.ember();
      } else if (act === 'oil') {
        if (g.oilCd > 0) return;
        g.oilCd = 1.2; g.oiled++; g.heat = Math.min(100, g.heat + 8);
        g.sk.forEach((sk) => { sk.oil = Math.min(4, sk.oil + 1); });
        Sfx.flare(); popText('滋～', 200, 190, 'good');
        for (let i = 0; i < 12; i++) this.ember();
      } else if (act === 'flipAll') {
        g.sk.forEach((sk, i) => this.flip(i, true)); Sfx.tick();
      }
    },
    onHit(h, el) { if (h === 'sk') { this.flip(+el.dataset.i); Sfx.tick(); } },
    flip(i) {
      const sk = S.grill.sk[i];
      sk.down = sk.down === 'a' ? 'b' : 'a';
      const skin = $('#skin' + i);
      skin.classList.remove('flipping'); void skin.getBBox(); skin.classList.add('flipping');
    },
    ember() {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', f(rand(50, 350))); c.setAttribute('cy', f(rand(200, 290)));
      c.setAttribute('r', f(rand(1.5, 3.2))); c.setAttribute('fill', Math.random() < 0.5 ? '#ffd25a' : '#ff7a2a');
      c.setAttribute('class', 'ember'); c.style.setProperty('--dx', f(rand(-30, 30)) + 'px');
      fx.appendChild(c); setTimeout(() => c.remove(), 950);
    },
    puff() {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', f(rand(70, 330))); c.setAttribute('cy', f(rand(200, 260)));
      c.setAttribute('r', f(rand(6, 10))); c.setAttribute('fill', '#ffffff');
      c.setAttribute('class', 'puff'); c.style.setProperty('--dx', f(rand(-25, 25)) + 'px');
      fx.appendChild(c); setTimeout(() => c.remove(), 2050);
    },
    tick(dt) {
      const g = S.grill;
      const wasReady = g.time > 3;
      g.time += dt;
      if (!wasReady && g.time > 3) updateNext();
      g.oilCd = Math.max(0, g.oilCd - dt);
      g.heat += (30 - g.heat) * (1 - Math.exp(-dt * 0.35));
      const rate = 4 + (g.heat / 100) * 12;
      g.sk.forEach((sk) => {
        sk[sk.down] += rate * dt;
        sk[sk.down === 'a' ? 'b' : 'a'] += rate * 0.06 * dt;
        if (!S.soaked && g.heat > 55) sk.stick += ((g.heat - 55) / 45) * 22 * dt;
        else if (S.soaked && g.heat > 85) sk.stick += ((g.heat - 85) / 15) * 3 * dt;
      });
      g.smokeT -= dt;
      if (g.smokeT <= 0) { this.puff(); g.smokeT = 1.4 - g.heat / 100; }
      Sfx.setSizzle(0.015 + (g.heat / 100) * 0.05);
      this.update();
    },
    update() {
      const g = S.grill;
      g.sk.forEach((sk, i) => {
        const top = sk.down === 'a' ? sk.b : sk.a, under = sk[sk.down];
        const col = cookColor(top);
        for (let j = 0; j < PER; j++) {
          const pc = $(`#pc${i}_${j}`); if (!pc) return;
          pc.setAttribute('fill', col);
          $(`#ch${i}_${j}`).setAttribute('opacity', f(clamp((top - 80) / 50, 0, 0.85)));
          $(`#gl${i}_${j}`).setAttribute('opacity', f(0.18 + sk.oil * 0.14));
        }
        $('#mk' + i).setAttribute('x', f(-25 + clamp(under / 150, 0, 1) * 46));
        $('#st' + i).setAttribute('fill', mix('#e3c48c', '#1a120c', clamp(sk.stick / 110, 0, 1)));
      });
      const glow = $('#glow'); if (glow) glow.setAttribute('opacity', f(0.2 + g.heat / 100 * 0.8));
      const hf = $('#heatFill'); if (hf) hf.style.width = g.heat + '%';
      const t = Math.floor(g.time), gt = $('#gTime');
      if (gt) gt.textContent = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
      const ob = $('#btnOil'); if (ob) ob.disabled = g.oilCd > 0;
    },
    canNext() { return S.grill && S.grill.time > 3; },
    leave() { Sfx.stopSizzle(); },
  };

  // ================= 步驟 5：花生醬 =================
  const Step5 = {
    title: '煮花生醬', ms: 'Kuah Kacang',
    hint: '把材料丟進鍋裡，<b>按住「小火慢煮」</b>，讓熬煮條停在綠色區。',
    scene() {
      layer.innerHTML = `
        <g id="flames" opacity="0">
          ${[150, 175, 200, 225, 250].map((x, i) => `<path class="flame" style="animation-delay:${i * 0.07}s" d="M${x} 412q-9-12 0-26 9 14 0 26Z" fill="${i % 2 ? '#ffb02a' : '#ff6a1f'}"/>`).join('')}
        </g>
        <ellipse cx="200" cy="312" rx="166" ry="108" fill="#5a3010" opacity=".2"/>
        <ellipse cx="34" cy="298" rx="22" ry="12" fill="none" stroke="#1f1f21" stroke-width="7"/>
        <ellipse cx="366" cy="298" rx="22" ry="12" fill="none" stroke="#1f1f21" stroke-width="7"/>
        <ellipse cx="200" cy="300" rx="158" ry="104" fill="#1f1f21"/>
        <ellipse cx="200" cy="297" rx="146" ry="94" fill="url(#wokG)"/>
        <ellipse id="sauce" cx="200" cy="304" rx="0" ry="0" fill="none"/>
        <g id="sChunks"></g>
        <g id="bubbles"></g>
        <g id="spatula"><path d="M262 196L222 300" stroke="#b07a44" stroke-width="9" stroke-linecap="round"/><path d="M212 290l22 8-6 22-24-6Z" fill="#c48a52"/></g>`;
      hud.innerHTML = `<div class="hud-card" style="left:50%;top:10px;transform:translateX(-50%)">🥜 熬煮程度
        <div class="hud-bar"><div class="zone" style="left:40%;width:33.3%"></div><div class="fill sim-fill" id="simFill"></div></div></div>`;
      this.draw();
    },
    draw() {
      const n = sum(S.sauce), col = sauceColor(), sc = $('#sauce');
      if (n && col) {
        const R = Math.min(128, 50 + n * 11);
        sc.setAttribute('rx', R); sc.setAttribute('ry', f(R * 0.64)); sc.setAttribute('fill', col);
      } else { sc.setAttribute('rx', 0); sc.setAttribute('ry', 0); }
      $('#sChunks').innerHTML = S.sauceChunks.map((c) => {
        const g = `<g transform="translate(${c.x} ${c.y}) rotate(${c.r}) scale(.45) translate(-30 -30)">${ICON[c.id]}</g>`;
        const out = c.isNew ? `<g class="drop">${g}</g>` : g; c.isNew = false; return out;
      }).join('');
      this.update();
    },
    update() {
      const ch = $('#sChunks'); if (!ch) return;
      ch.setAttribute('opacity', f(clamp(1 - S.simmer / 45, 0, 1)));
      const col = sauceColor(); if (col) $('#sauce').setAttribute('fill', col);
      const sf = $('#simFill');
      if (sf) {
        sf.style.width = clamp(S.simmer / 150 * 100, 0, 100) + '%';
        sf.style.background = S.simmer > 125 ? '#3a1c0c' : S.simmer > 110 ? '#c8602a' : S.simmer >= 60 ? '#5fc069' : '#d9a865';
      }
    },
    tray() {
      const tabs = [['main', '材料', 'Bahan'], ['weird', '怪東西', 'Pelik']];
      const list = Object.entries(SAUCE).filter(([, d]) => d.tab === S.tab5);
      return tabsHTML(tabs, S.tab5) + itemsHTML(list, { counts: S.sauce }) +
        `<div class="actions">
          <button class="btn" data-act="reset">倒掉</button>
          <button class="btn red hold" data-hold="simmer"><span class="fill" id="holdFill" style="width:${clamp(S.simmer / 150 * 100, 0, 100)}%"></span><span class="lbl">按住小火慢煮 <small>Masak</small></span></button>
        </div>`;
    },
    onAct(act, id) {
      if (act === 'tab') { S.tab5 = id; renderTray(); return; }
      if (act === 'reset') { S.sauce = {}; S.sauceChunks = []; S.simmer = 0; Sfx.splash(); this.draw(); renderTray(); return; }
      if (act === 'add') {
        const n = (S.sauce[id] || 0) + 1;
        if (n > 6) { toast('鍋子快滿了！'); return; }
        S.sauce[id] = n;
        const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * 70;
        S.sauceChunks.push({ id, x: f(200 + Math.cos(a) * r), y: f(304 + Math.sin(a) * r * 0.6), r: f(rand(-40, 40)), isNew: true });
        if (S.simmer > 0) S.simmer = Math.max(0, S.simmer - 12);
        Sfx.pop();
        if (SAUCE[id].troll) popText('這…不太對吧？', 200, 200, 'bad');
        this.draw(); renderTray();
      }
    },
    onHoldStart(h) {
      if (h !== 'simmer') return;
      if (!sum(S.sauce)) { toast('鍋裡還是空的！'); return; }
      $('#flames').setAttribute('opacity', '1'); $('#spatula').classList.add('stir');
    },
    onHold(h, dt) {
      if (h !== 'simmer' || !sum(S.sauce)) return;
      const before = S.simmer;
      S.simmer = Math.min(150, S.simmer + dt * 14);
      if (before < 60 && S.simmer >= 60) { popText('香味出來了！', 200, 200, 'good'); Sfx.ding(); }
      if (before < 125 && S.simmer >= 125) { popText('燒焦了！', 200, 200, 'bad'); Sfx.bad(); }
      if (Math.random() < dt * 9) this.bubble();
      const fill = $('#holdFill'); if (fill) fill.style.width = clamp(S.simmer / 150 * 100, 0, 100) + '%';
      this.update();
    },
    onHoldEnd() { const fl = $('#flames'); if (fl) fl.setAttribute('opacity', '0'); const sp = $('#spatula'); if (sp) sp.classList.remove('stir'); },
    bubble() {
      const R = Math.min(128, 50 + sum(S.sauce) * 11) * 0.8, a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * R;
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', f(200 + Math.cos(a) * r)); c.setAttribute('cy', f(304 + Math.sin(a) * r * 0.62));
      c.setAttribute('r', f(rand(3, 8))); c.setAttribute('fill', 'none');
      c.setAttribute('stroke', mix(sauceColor() || '#c98d4a', '#ffffff', 0.35)); c.setAttribute('stroke-width', '2');
      c.setAttribute('class', 'bubble'); $('#bubbles').appendChild(c);
      if (Math.random() < 0.3) Sfx.tone(rand(180, 320), 0.06, 'sine', 0.05, 1.8);
      setTimeout(() => c.remove(), 1000);
    },
    canNext() { return true; },
  };

  // ================= 步驟 6：擺盤 =================
  function plateSVG() {
    let s = Art.plate(200, 300, 172, 112) + Art.bananaLeaf(205, 296, 0.95);
    const col = sauceColor();
    if (col) {
      s += `<ellipse cx="104" cy="250" rx="46" ry="30" fill="#5a3010" opacity=".15"/>
        <ellipse cx="104" cy="244" rx="44" ry="28" fill="#f5efe2" stroke="#d8cfbd" stroke-width="2"/>
        <ellipse cx="104" cy="244" rx="36" ry="21" fill="${col}"/>
        <path d="M84 238q14-6 30 0" stroke="#fff" stroke-width="2.5" opacity=".35" fill="none" stroke-linecap="round"/>`;
      if (S.sauce.chili) s += `<circle cx="96" cy="246" r="3" fill="#d23a2e"/><circle cx="114" cy="241" r="2.4" fill="#d23a2e"/>`;
      if (S.sauce.peanut) s += `<ellipse cx="108" cy="250" rx="3.5" ry="2.5" fill="#d9a865"/><ellipse cx="94" cy="240" rx="3" ry="2" fill="#d9a865"/>`;
    }
    if (S.sides.ketupat) {
      [[296, 236], [324, 232], [310, 256], [338, 254]].forEach(([x, y]) => {
        s += `<g transform="translate(${x} ${y})"><rect x="-13" y="-11" width="26" height="22" rx="3" fill="#fbfaf2" stroke="#ddd6c4"/><path d="M-13 -11l6 -5h26l-6 5" fill="#f1ede0" stroke="#ddd6c4"/></g>`;
      });
    }
    if (S.sides.cucumber) {
      [[322, 296], [348, 314], [318, 322], [344, 340]].forEach(([x, y]) => {
        s += `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="#3f8a3c"/><ellipse cx="${x}" cy="${y - 1}" rx="12" ry="7.5" fill="#d6edb0"/><ellipse cx="${x}" cy="${y - 1}" rx="5" ry="3" fill="#eef7d6"/>`;
      });
    }
    if (S.sides.onion) {
      [[86, 316], [106, 332], [76, 340]].forEach(([x, y], i) => {
        s += `<g transform="translate(${x} ${y}) rotate(${i * 40 - 30})"><path d="M-12 6L0 -12 12 6Z" fill="#9b4a8a"/><path d="M-7 6L0 -5 7 6Z" fill="#f2e2ee"/></g>`;
      });
    }
    const g = S.grill;
    (g ? g.sk : []).forEach((sk, i) => {
      const avg = (sk.a + sk.b) / 2, col2 = cookColor(avg);
      const charr = clamp((Math.max(sk.a, sk.b) - 100) / 40, 0, 0.85);
      const stick = mix('#e3c48c', '#1a120c', clamp(sk.stick / 110, 0, 1));
      s += `<g transform="translate(${196 + i * 26} ${396 - i * 6}) rotate(${-58 + i * 4}) scale(.95)">${Art.skewer(sk.pieces, col2, { stick, char: charr, gloss: sk.oil * 0.2 })}</g>`;
    });
    return s;
  }
  const Step6 = {
    title: '擺盤', ms: 'Hidang',
    hint: '配上小黃瓜、紅洋蔥和米糕，就可以端給客人了！',
    nextLabel: '上菜！▶',
    scene() { layer.innerHTML = plateSVG(); },
    tray() {
      return itemsHTML(Object.entries(SIDES), { counts: S.sides, toggle: true, cols3: true, act: 'side' }) +
        `<div class="progress-txt">點一下加上去，再點一下拿掉</div>`;
    },
    onAct(act, id) {
      if (act === 'side') { S.sides[id] = S.sides[id] ? 0 : 1; Sfx.pop(); this.scene(); renderTray(); }
    },
    canNext() { return true; },
  };

  const STEPS = [Step1, Step2, Step3, Step4, Step5, Step6];
  const NUMS = '①②③④⑤⑥';

  // ================= 流程 =================
  function goStep(i) {
    if (step && step.leave) step.leave();
    holding = null;
    S.step = i; step = STEPS[i];
    hud.innerHTML = ''; fx.innerHTML = ''; layer.innerHTML = '';
    $('#stepTitle').innerHTML = `${NUMS[i]} ${step.title} <small>${step.ms}</small>`;
    $('#dots').innerHTML = STEPS.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'done' : ''}"></i>`).join('');
    if (step.enter) step.enter();
    step.scene();
    renderTray();
    updateNext();
  }
  function renderTray() { trayEl.innerHTML = step.tray() + `<div class="hint">${step.hint}</div>`; }
  function updateNext() {
    const ok = step.canNext();
    nextBtn.disabled = !ok;
    nextBtn.classList.toggle('ready', ok);
    nextBtn.innerHTML = step.nextLabel || '下一步 ▶';
  }

  function startGame() { resetState(); show('game'); goStep(0); }
  function goHome() {
    if (step && step.leave) step.leave();
    Sfx.stopBlend(); Sfx.stopSizzle(); step = null;
    refreshEndingsBar(); show('title');
  }

  // ================= 計分與結局 =================
  function sideScore(d) {
    if (d >= 85 && d <= 115) return 1;
    if ((d >= 70 && d < 85) || (d > 115 && d <= 125)) return 0.6;
    if ((d >= 55 && d < 70) || (d > 125 && d <= 135)) return 0.3;
    return 0;
  }
  function computeScore() {
    // 醃料
    let m = 0, core = 0;
    for (const [id, n] of Object.entries(S.marinade)) {
      const d = MARINADE[id];
      if (d.core) { m += d.core; core++; }
      if (d.extra) m += d.extra;
      if (n >= 4) m -= 2;
      if (d.troll) m -= 8;
    }
    m = Math.min(25, m);
    m = Math.max(0, m * (S.blend >= 90 ? 1 : S.blend >= 60 ? 0.85 : 0.6));
    // 醃肉
    const meat = Math.min(4, S.massage * 4 / 6) + (S.marTime ? TIMES[S.marTime].pts : 0);
    // 串肉
    const all = S.skewers.flat();
    const avgQ = all.length ? all.reduce((a, p) => a + p.q, 0) / all.length : 0;
    const sk = avgQ * 12 + (S.soaked ? 3 : 0);
    // 炭烤
    const g = S.grill;
    let sides = 0, dsum = 0, maxStick = 0, lowSum = 0;
    g.sk.forEach((s) => { sides += sideScore(s.a) + sideScore(s.b); dsum += s.a + s.b; lowSum += Math.min(s.a, s.b); maxStick = Math.max(maxStick, s.stick); });
    const lowSide = lowSum / g.sk.length;
    const avgD = dsum / (g.sk.length * 2);
    let grill = (sides / (g.sk.length * 2)) * 26 + (g.oiled > 0 ? 4 : 0);
    if (maxStick >= 100) grill -= 5;
    grill = Math.max(0, grill);
    // 花生醬
    let sauce = 0;
    for (const [id] of Object.entries(S.sauce)) { const d = SAUCE[id]; sauce += d.troll ? -5 : d.pts; }
    sauce = clamp(sauce, 0, 15);
    const sm = S.simmer;
    sauce *= sm >= 60 && sm <= 110 ? 1 : (sm >= 30 && sm < 60) || (sm > 110 && sm <= 125) ? 0.6 : sm > 125 ? 0.2 : 0.3;
    // 配菜
    let side = 0;
    for (const id of Object.keys(SIDES)) if (S.sides[id]) side += SIDES[id].pts;

    const parts = { marinade: m, meat, skewer: sk, grill, sauce, side };
    const total = Math.round(clamp(Object.values(parts).reduce((a, b) => a + b, 0), 0, 100));
    return { parts, total, core, avgD, lowSide, maxStick };
  }
  function pickEnding(r) {
    const has = (id) => (S.marinade[id] || 0) > 0;
    if (has('durian')) return 'durian';
    if (has('kopi')) return 'kopi';
    if (!S.soaked && r.maxStick >= 100) return 'fire';
    if (r.avgD >= 128) return 'charcoal';
    if (r.avgD < 55 || r.lowSide < 45) return 'raw';
    if (S.marTime === 'd3') return 'sour';
    if (r.core === 0) return 'plain';
    if (!S.sauce.peanut) return 'nosauce';
    if (S.sauce.ketchup || S.sauce.mayo) return 'western';
    if (has('condensed') || (S.sauce.gula || 0) >= 4 || (S.marinade.gula || 0) >= 4) return 'sweet';
    if ((S.sauce.chili || 0) >= 4) return 'spicy';
    if (r.total >= 90) return 'legend';
    if (S.meat === 'mutton' && r.total >= 75) return 'mutton';
    if (r.total >= 75) return 'star';
    if (r.total >= 55) return 'home';
    if (r.total >= 35) return 'okay';
    return 'disaster';
  }

  const STORE = 'satay_kopitiam_endings_v1';
  function loadEndings() { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { return []; } }
  function saveEnding(id) {
    const arr = loadEndings();
    if (arr.includes(id)) return false;
    arr.push(id);
    try { localStorage.setItem(STORE, JSON.stringify(arr)); } catch (e) { /* 無痕模式 */ }
    return true;
  }

  function finish() {
    if (step && step.leave) step.leave();
    const r = computeScore();
    const id = pickEnding(r);
    const idx = ENDINGS.findIndex((e) => e.id === id), e = ENDINGS[idx];
    const isNew = saveEnding(id);
    step = null;

    $('#resLayer').innerHTML = plateSVG();
    $('#resNo').textContent = `結局 #${String(idx + 1).padStart(2, '0')}`;
    $('#resName').innerHTML = `${e.name}<small>${e.ms}</small>`;
    $('#resDesc').textContent = e.desc;
    $('#resQuote').textContent = `客人：「${e.quote}」`;
    $('#resScore').textContent = r.total;
    const stars = Math.round(clamp(r.total / 20, 0, 5));
    $('#resStars').textContent = '★'.repeat(stars) + '☆'.repeat(5 - stars);
    $('#newBadge').classList.toggle('hidden', !isNew);
    const rows = [['醃料', r.parts.marinade, 25], ['醃肉', r.parts.meat, 10], ['串肉', r.parts.skewer, 15], ['炭烤', r.parts.grill, 30], ['花生醬', r.parts.sauce, 15], ['配菜', r.parts.side, 5]];
    $('#breakdown').innerHTML = rows.map(([n, v, max]) => `<div class="bd-row"><span>${n}</span><span class="bd-bar"><i style="width:${clamp(v / max * 100, 0, 100)}%"></i></span><span>${Math.round(v)}/${max}</span></div>`).join('');
    show('result');
    $('#result').scrollTop = 0;
    if (r.total >= 55 && !['durian', 'kopi', 'fire', 'charcoal', 'raw', 'sour', 'plain', 'nosauce'].includes(id)) Sfx.ding(); else Sfx.bad();
  }

  // ================= 圖鑑 =================
  function refreshEndingsBar() {
    const n = loadEndings().length;
    $('#ebNum').textContent = `${n} / ${ENDINGS.length}`;
    $('#ebFill').style.width = (n / ENDINGS.length) * 100 + '%';
  }
  function openEndings() {
    const got = loadEndings();
    $('#modalCount').textContent = `${got.length} / ${ENDINGS.length}`;
    $('#endGrid').innerHTML = ENDINGS.map((e, i) => {
      const no = `#${String(i + 1).padStart(2, '0')}`;
      return got.includes(e.id)
        ? `<div class="end-card"><span class="no">${no}</span><b>${e.name}</b><em>${e.ms}</em><div>${e.desc}</div></div>`
        : `<div class="end-card locked"><span class="no">${no}</span><b>？？？</b><em>尚未解鎖</em><div>再多試幾種做法吧。</div></div>`;
    }).join('');
    $('#modal').classList.remove('hidden');
  }

  // ================= 首頁插圖 =================
  function drawModeArt() {
    const col = ['#d68a2c', '#c97a26', '#d99238'];
    let s = `<svg viewBox="0 0 360 104" preserveAspectRatio="xMidYMid slice">
      <ellipse cx="180" cy="120" rx="230" ry="50" fill="#ffe2a8" opacity=".6"/>
      <g transform="translate(64 66)">${Art.enamelBowl(0, 0, 44, 28)}<ellipse cx="0" cy="2" rx="34" ry="19" fill="#b8692e"/><circle cx="-8" cy="0" r="2.5" fill="#d23a2e"/><ellipse cx="9" cy="5" rx="3.5" ry="2.4" fill="#e2b475"/></g>
      <g transform="translate(180 64)">${Art.plate(0, 0, 70, 34)}</g>`;
    for (let i = 0; i < 4; i++) {
      s += `<g transform="translate(${150 + i * 18} ${92 - i * 2}) rotate(${-62 + i * 5}) scale(.5)">${Art.skewer([{}, {}, {}], col, { char: 0.6, gloss: 0.4 })}</g>`;
    }
    s += `<g transform="translate(282 30) scale(.95)">${ICON.ketupat}</g><g transform="translate(312 50) scale(.7)">${ICON.cucumber}</g></svg>`;
    $('#modeArt').innerHTML = s;
  }

  // ================= 事件 =================
  document.addEventListener('pointerdown', () => Sfx.init(), { passive: true });

  trayEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled || !step) return;
    step.onAct(b.dataset.act, b.dataset.id, b);
    updateNext();
  });
  trayEl.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('[data-hold]');
    if (!b || !step) return;
    e.preventDefault();
    Sfx.init();
    holding = b.dataset.hold; b.classList.add('pressed');
    if (step.onHoldStart) step.onHoldStart(holding);
  });
  trayEl.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-hold]')) e.preventDefault(); });
  const endHold = () => {
    if (!holding) return;
    const h = holding; holding = null;
    $$('.pressed').forEach((b) => b.classList.remove('pressed'));
    if (step && step.onHoldEnd) step.onHoldEnd(h);
    if (step) updateNext();
  };
  window.addEventListener('pointerup', endHold);
  window.addEventListener('pointercancel', endHold);
  window.addEventListener('blur', endHold);

  $('#scene').addEventListener('click', (e) => {
    const t = e.target.closest('[data-hit]');
    if (t && step && step.onHit) { step.onHit(t.dataset.hit, t); updateNext(); }
  });

  nextBtn.addEventListener('click', () => {
    if (!step || !step.canNext()) return;
    Sfx.pop();
    if (S.step < STEPS.length - 1) goStep(S.step + 1); else finish();
  });

  $('#btnStart').addEventListener('click', () => { Sfx.init(); startGame(); });
  $('#btnAgain').addEventListener('click', startGame);
  $('#btnHome').addEventListener('click', goHome);
  $('#btnResHome').addEventListener('click', goHome);
  $('#btnEndings').addEventListener('click', openEndings);
  $('#btnResEndings').addEventListener('click', openEndings);
  $('#btnCloseModal').addEventListener('click', () => $('#modal').classList.add('hidden'));
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') $('#modal').classList.add('hidden'); });
  $('#btnSound').addEventListener('click', () => {
    Sfx.on = !Sfx.on;
    $('#btnSound').textContent = Sfx.on ? '🔊' : '🔇';
    if (!Sfx.on) { Sfx.stopBlend(); Sfx.setSizzle(0); }
  });

  // ================= 主迴圈 =================
  function loop(t) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0);
    last = t;
    if (step && $('#game').classList.contains('active')) {
      if (holding && step.onHold) step.onHold(holding, dt);
      if (step.tick) step.tick(dt, t / 1000);
    }
    requestAnimationFrame(loop);
  }

  resetState();
  drawModeArt();
  refreshEndingsBar();
  requestAnimationFrame(loop);

  // 給測試用
  window.__satay = {
    S, goStep, finish, computeScore, pickEnding,
    // 測試用：手動推進時間（背景分頁 rAF 會暫停）
    advance(sec, hold) {
      if (hold && step.onHoldStart) { holding = hold; step.onHoldStart(hold); }
      for (let t = 0; t < sec; t += 0.05) {
        if (holding && step.onHold) step.onHold(holding, 0.05);
        if (step.tick) step.tick(0.05, t);
      }
      if (hold) endHold();
    },
  };
})();
