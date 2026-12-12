/* 沙爹檔 Satay Kopitiam — 主程式 */
(function () {
  'use strict';

  const { f, clamp, mix, grad, hex2rgb, ICON } = Art;
  const T = (k, v) => I18N.t(k, v);
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);

  // ================= 資料 =================
  const MARINADE = {
    shallot:    { color: '#c06088', tab: 'spice', core: 4 },
    garlic:     { color: '#f1e9d2', tab: 'spice', core: 4 },
    lemongrass: { color: '#b9cf6a', tab: 'spice', core: 4 },
    turmeric:   { color: '#e8902a', tab: 'spice', core: 4 },
    galangal:   { color: '#ead2ae', tab: 'spice', extra: 2 },
    coriander:  { color: '#b08a52', tab: 'spice', extra: 2 },
    cumin:      { color: '#8a6a3a', tab: 'spice', extra: 1 },
    gula:       { color: '#8a4a22', tab: 'season', extra: 3 },
    salt:       { color: '#ffffff', tab: 'season', extra: 2 },
    soy:        { color: '#3a2418', tab: 'season', extra: 1 },
    oil:        { color: '#f2c94c', tab: 'season', extra: 1 },
    durian:     { color: '#d8cf5a', tab: 'weird', troll: true },
    kopi:       { color: '#4a2c1a', tab: 'weird', troll: true },
    condensed:  { color: '#f6efd9', tab: 'weird', troll: true },
  };
  const MEATS = {
    chicken: { raw: '#f0b9a6' },
    beef:    { raw: '#b8434a' },
    mutton:  { raw: '#a5465a' },
  };
  const TIMES = {
    t10:   { pts: 1, tint: 0.3 },
    t1h:   { pts: 4, tint: 0.7 },
    night: { pts: 6, tint: 1 },
    d3:    { pts: 0, tint: 1 },
  };
  const SAUCE = {
    peanut:  { color: '#c98d4a', pts: 6, w: 2.4, tab: 'main' },
    chili:   { color: '#b8281e', pts: 3, w: 1.3, tab: 'main' },
    santan:  { color: '#f7f1e3', pts: 2, w: .45, tab: 'main' },
    gula:    { color: '#7a3e1c', pts: 2, w: .7, tab: 'main' },
    asam:    { color: '#5a3420', pts: 2, w: .5, tab: 'main' },
    serai:   { color: '#b9cf6a', pts: 0, w: .3, tab: 'main' },
    ketchup: { color: '#d6312a', troll: true, w: 1.2, tab: 'weird' },
    mayo:    { color: '#f8f0c8', troll: true, w: 1.2, tab: 'weird' },
  };
  const SIDES = {
    cucumber: { pts: 2 },
    onion:    { pts: 1.5 },
    ketupat:  { pts: 1.5 },
  };

  const ENDINGS = ['legend', 'star', 'mutton', 'home', 'okay', 'disaster', 'durian', 'kopi', 'fire', 'charcoal', 'raw', 'sour', 'plain', 'nosauce', 'western', 'sweet', 'spicy'];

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
      platePos: {}, plateOrder: [], // 擺盤時拖過的位置和前後順序
    });
  }

  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  const PASTE_W = { salt: 0.2, oil: 0.3, turmeric: 4, gula: 0.4, soy: 0.5, shallot: 0.6, garlic: 0.5 };
  // 目前值慢慢靠近目標值，讓液面和顏色平順變化
  const ease = (cur, to, dt, speed) => cur + (to - cur) * Math.min(1, dt * speed);
  function pasteColor() {
    let tot = 0, rgb = [0, 0, 0];
    for (const [id, n] of Object.entries(S.marinade)) {
      const w = PASTE_W[id] || 1;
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
    let gold = S.marinade.turmeric ? '#e8991c' : '#bd7530';
    if (S.meat && S.meat !== 'chicken') gold = mix(gold, '#7a3a1c', 0.35);
    return grad([[0, raw], [45, mix(raw, gold, 0.5)], [95, gold], [118, mix(gold, '#6a2a06', 0.55)], [136, '#3b1d0e'], [160, '#161010']], d);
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
    return `<div class="tabs">${tabs.map(([id, key]) => `<button class="tab${id === cur ? ' on' : ''}" data-act="tab" data-id="${id}">${T(key)}</button>`).join('')}</div>`;
  }
  function itemsHTML(list, opts) {
    opts = opts || {};
    return `<div class="items${opts.cols3 ? ' cols3' : ''}">${list.map(([id, d]) => {
      const n = opts.counts ? opts.counts[id] || 0 : 0;
      const sel = opts.sel === id || (opts.toggle && n);
      return `<button class="item${sel ? ' sel' : ''}${d.troll ? ' troll' : ''}" data-act="${opts.act || 'add'}" data-id="${id}">
        <svg viewBox="0 0 60 60">${ICON[opts.iconPrefix ? opts.iconPrefix + id : id]}</svg>
        <span>${I18N.name(id)}</span>${I18N.sub(id) ? `<small>${I18N.sub(id)}</small>` : ''}${n && !opts.toggle ? `<i class="cnt">${n}</i>` : ''}</button>`;
    }).join('')}</div>`;
  }

  // ================= 步驟 1：打醃料 =================
  const JAR_BOTTOM = 352;
  const Step1 = {
    titleKey: 'step1', hintKey: 'hint1',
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
      this.h = this.level(); this.col = this.blendedColor();
      this.draw();
    },
    // 液面高度和顏色只看「已經打碎的量」，再加料不會讓醬變少
    level() {
      const vol = S.chunks.reduce((a, c) => a + (c.m || 0), 0);
      return Math.min(140, 26 * Math.min(1, vol) + 6 * vol);
    },
    blendedColor() {
      let tot = 0, rgb = [0, 0, 0];
      S.chunks.forEach((c) => {
        const w = (PASTE_W[c.id] || 1) * (c.m || 0), col = hex2rgb(MARINADE[c.id].color);
        rgb = rgb.map((v, i) => v + col[i] * w); tot += w;
      });
      if (!tot) return null;
      return '#' + rgb.map((v) => Math.round(v / tot).toString(16).padStart(2, '0')).join('');
    },
    draw() {
      $('#chunks').innerHTML = S.chunks.map((c, i) => {
        const g = `<g id="ck${i}"><g transform="scale(.55) translate(-30 -30)">${ICON[c.id]}</g></g>`;
        const out = c.isNew ? `<g class="drop">${g}</g>` : g;
        c.isNew = false;
        return out;
      }).join('');
      this.update(0, 0);
    },
    update(t, dt) {
      const paste = $('#paste');
      if (!paste) return;
      const on = holding === 'blend' && S.chunks.length > 0;
      this.h = ease(this.h || 0, this.level(), dt, 6);
      const target = this.blendedColor();
      if (target) this.col = this.col ? mix(this.col, target, Math.min(1, dt * 5)) : target;
      const y0 = JAR_BOTTOM - this.h;
      S.chunks.forEach((c, i) => {
        const el = $('#ck' + i);
        if (!el) return;
        const m = c.m || 0, swirl = on ? 1 - m : 0;
        const x = c.x + Math.sin(t * 11 + i * 1.7) * 26 * swirl;
        const y = c.y + m * 14 + Math.cos(t * 14 + i) * 9 * swirl;
        el.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(c.r + (on ? t * 420 * swirl : 0))}) scale(${f(1 - m * 0.45)})`);
        el.setAttribute('opacity', f(1 - m * 0.97));
      });
      if (!this.col || this.h < 1) { paste.setAttribute('d', ''); return; }
      const w = on ? 7 : 2.5, ph = Math.sin(t * (on ? 18 : 3)) * w;
      paste.setAttribute('d', `M130 ${f(y0 + ph)}Q165 ${f(y0 - w - ph)} 200 ${f(y0)}T270 ${f(y0 - ph)}V362H130Z`);
      paste.setAttribute('fill', this.col);
    },
    tray() {
      const tabs = [['spice', 'tabSpice'], ['season', 'tabSeason'], ['weird', 'tabWeird']];
      const list = Object.entries(MARINADE).filter(([, m]) => m.tab === S.tab1);
      return tabsHTML(tabs, S.tab1) + itemsHTML(list, { counts: S.marinade }) +
        `<div class="actions">
          <button class="btn" data-act="reset">${T('dump')}</button>
          <button class="btn red hold" data-hold="blend"><span class="fill" id="holdFill" style="width:${S.blend}%"></span><span class="lbl">${T('blend')}</span></button>
        </div>`;
    },
    onAct(act, id) {
      if (act === 'tab') { S.tab1 = id; renderTray(); return; }
      if (act === 'reset') {
        S.marinade = {}; S.chunks = []; S.blend = 0; Sfx.splash(); this.draw(); renderTray(); return;
      }
      if (act === 'add') {
        const n = (S.marinade[id] || 0) + 1;
        if (n > 6) { toast(T('tooMuch')); return; }
        S.marinade[id] = n;
        const k = S.chunks.length;
        // 新食材落在目前的醬面上；進度只因為多了一塊還沒打碎的料而下降
        const y = Math.min(JAR_BOTTOM - 14 - Math.floor(k / 5) * 13 - rand(0, 6), JAR_BOTTOM - this.level() - 8);
        S.chunks.push({ id, x: +f(rand(165, 235)), y: +f(y), r: +f(rand(-40, 40)), m: 0, isNew: true });
        S.blend = S.chunks.reduce((a, c) => a + (c.m || 0), 0) / S.chunks.length * 100;
        Sfx.pop();
        if (MARINADE[id].troll) popText(T('sure'), 200, 180, 'bad');
        this.draw(); renderTray();
      }
    },
    onHoldStart(h) {
      if (h !== 'blend') return;
      if (!S.chunks.length) { toast(T('addFirst')); return; }
      Sfx.startBlend(); $('#blender').classList.add('shake');
    },
    onHold(h, dt) {
      if (h !== 'blend' || !S.chunks.length) return;
      const before = S.blend;
      S.chunks.forEach((c) => { c.m = Math.min(1, (c.m || 0) + dt * 0.32); });
      S.blend = S.chunks.reduce((a, c) => a + c.m, 0) / S.chunks.length * 100;
      const fill = $('#holdFill'); if (fill) fill.style.width = S.blend + '%';
      if (before < 100 && S.blend >= 100) { Sfx.ding(); popText(T('smooth'), 200, 170, 'good'); }
      updateNext();
    },
    onHoldEnd() { Sfx.stopBlend(); const b = $('#blender'); if (b) b.classList.remove('shake'); },
    tick(dt, t) { this.update(t, dt); },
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
    titleKey: 'step2', hintKey: 'hint2',
    scene() {
      const pc = pasteColor();
      const absorbed = Math.min(1, S.massage / 6);
      const col = marinatedRaw(marinateProgress());
      let s = `<g id="bowl" data-hit="bowl">${Art.enamelBowl(200, 300, 160, 100)}`;
      if (pc) s += `<ellipse cx="200" cy="310" rx="${f(110 - absorbed * 40)}" ry="${f(56 - absorbed * 20)}" fill="${pc}" opacity="${f(0.9 - absorbed * 0.5)}"/>`;
      if (S.meat) {
        S.layout.forEach((p) => { s += Art.piece(p.x, p.y, p.w, p.h, col, p.r, {}); });
      } else {
        s += `<text x="200" y="314" text-anchor="middle" font-size="17" fill="#fff" stroke="#8a5530" stroke-width="3" paint-order="stroke" font-weight="700">${T('chooseMeat')}</text>`;
      }
      s += '</g>';
      layer.innerHTML = s;
    },
    tray() {
      const tabs = [['meat', 'tabMeat'], ['time', 'tabTime']];
      const list = S.tab2 === 'meat' ? Object.entries(MEATS) : Object.entries(TIMES);
      const sel = S.tab2 === 'meat' ? S.meat : S.marTime;
      return tabsHTML(tabs, S.tab2) + itemsHTML(list, { sel, act: S.tab2 === 'meat' ? 'meat' : 'time', cols3: S.tab2 === 'meat' }) +
        `<div class="actions"><button class="btn big" data-act="massage"><svg viewBox="0 0 60 60"><path d="M18 50V26q0-4 4-4t4 4v8-14q0-4 4-4t4 4v14-10q0-4 4-4t4 4v12-6q0-4 4-4t4 4v14q0 14-14 16H32q-10 0-14-10Z" fill="#f6d2b4" stroke="#b07a52" stroke-width="2"/></svg>${T('massage')}&nbsp;<b>${Math.min(S.massage, 6)}/6</b></button></div>`;
    },
    onAct(act, id) {
      if (act === 'tab') { S.tab2 = id; renderTray(); return; }
      if (act === 'meat') {
        if (S.meat !== id) { S.meat = id; S.layout = makeLayout(); S.massage = 0; }
        Sfx.pop(); S.tab2 = S.marTime ? 'meat' : 'time';
        this.scene(); renderTray(); return;
      }
      if (act === 'time') {
        if (!S.meat) { toast(T('pickMeat')); S.tab2 = 'meat'; renderTray(); return; }
        S.marTime = id; Sfx.tick(); this.clockPop(id); this.scene(); renderTray(); return;
      }
      if (act === 'massage') this.massage();
    },
    onHit(h) { if (h === 'bowl') this.massage(); },
    massage() {
      if (!S.meat) { toast(T('pickMeat')); return; }
      S.massage = Math.min(10, S.massage + 1);
      S.layout.forEach((p) => { p.x = f(clamp(p.x + rand(-18, 18), 115, 285)); p.y = f(clamp(p.y + rand(-12, 12), 266, 346)); p.r = f(p.r + rand(-30, 30)); });
      Sfx.squish();
      this.scene();
      $('#bowl').classList.add('squish');
      if (S.massage === 6) popText(T('absorbed'), 200, 220, 'good');
      renderTray();
    },
    clockPop(id) {
      $$('.clock-pop', hud).forEach((e) => e.remove());
      const d = document.createElement('div');
      d.className = 'clock-pop';
      d.innerHTML = `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#fffaf0" stroke="#e4573a" stroke-width="4"/><path class="hand" d="M30 30V12" stroke="#3a2a1a" stroke-width="3.5" stroke-linecap="round"/><circle cx="30" cy="30" r="3" fill="#e4573a"/></svg><b>${T('marinating', { t: I18N.name(id) })}</b>`;
      hud.appendChild(d);
      setTimeout(() => d.remove(), 1500);
    },
    canNext() { return !!S.meat && !!S.marTime; },
    leave() { S.rawColor = marinatedRaw(marinateProgress()); },
  };

  // ================= 步驟 3：串肉 =================
  const SKEWERS = 5, PER = 3;
  const Step3 = {
    titleKey: 'step3', hintKey: 'hint3',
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
        s += `<text x="200" y="300" text-anchor="middle" font-size="22" font-weight="700" fill="#c23b26">${T('allDone')}</text>`;
      }
      layer.innerHTML = s;
    },
    tray() {
      const done = S.skewers.length, used = done * PER + S.cur.length;
      return `<div class="meter"><div class="zone"></div><div class="perfect"></div><div class="ptr" id="ptr"></div></div>
        <div class="progress-txt">${T('skewerProgress', { n: Math.min(done + 1, SKEWERS), k: S.cur.length })}</div>
        <div class="actions">
          <button class="btn" data-act="soak" ${S.soaked || used > 0 ? 'disabled' : ''}><svg viewBox="0 0 60 60">${ICON.soak}</svg>${T(S.soaked ? 'soaked' : 'soak')}</button>
          <button class="btn red big" data-act="thread" ${done >= SKEWERS ? 'disabled' : ''}>${T('thread')}</button>
        </div>`;
    },
    onAct(act) {
      if (act === 'soak') {
        S.soaked = true; Sfx.splash(); popText(T('soaking'), 322, 300, 'good'); this.scene(); renderTray(); return;
      }
      if (act === 'thread') {
        if (S.skewers.length >= SKEWERS) return;
        const p = (Math.sin(S.meterT) + 1) / 2;
        const q = clamp(1 - Math.abs(p - 0.5) * 2.4, 0, 1);
        S.cur.push({ q, off: f((1 - q) * rand(-12, 12)), rot: f((1 - q) * rand(-38, 38)) });
        const y = 424 - 1.3 * (122 - (S.cur.length - 1) * 34);
        if (q > 0.85) { popText(T('perfect'), 250, y, 'good'); Sfx.ding(); } else if (q > 0.5) { popText(T('nice'), 250, y, ''); Sfx.pop(); } else { popText(T('crooked'), 250, y, 'bad'); Sfx.bad(); }
        if (S.cur.length === PER) {
          S.skewers.push(S.cur); S.cur = [];
          if (S.skewers.length === SKEWERS) toast(T('allSkewered'));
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
    titleKey: 'step4', hintKey: 'hint4',
    nextKey: 'grillDone',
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
          ${Art.stickPath(182, 402, '#e3c48c', 'st' + i)}`;
        sk.pieces.forEach((p, j) => {
          g += `<g transform="translate(${p.off} ${PY[j]}) rotate(${p.rot}) scale(1.04 1.05)">${Art.meat(S.rawColor, j * 3 + Math.abs(Math.round(p.rot || 0)), { ids: [`pc${i}_${j}`, `ch${i}_${j}`, `gl${i}_${j}`] })}</g>`;
        });
        g += `</g>
          <rect x="-23" y="405" width="46" height="8" rx="4" fill="url(#doneGrad)" stroke="#fff" stroke-width="1.5"/>
          <rect id="mk${i}" x="-24" y="401" width="4" height="16" rx="2" fill="#fff" stroke="#3a2a1a" stroke-width="1.2"/>
        </g>`;
        s += g;
      });
      layer.innerHTML = s;
      hud.innerHTML = `<div class="hud-card" style="left:10px;top:10px">⏱ <span id="gTime">0:00</span></div>
        <div class="hud-card" style="right:10px;top:10px">🔥 ${T('heat')} <div class="hud-bar"><div class="fill heat-fill" id="heatFill"></div></div></div>`;
      this.update();
    },
    tray() {
      return `<div class="actions">
          <button class="btn big" data-act="fan" id="btnFan"><svg viewBox="0 0 60 60">${ICON.fan}</svg>${T('fan')}</button>
          <button class="btn big" data-act="oil" id="btnOil"><svg viewBox="0 0 60 60">${ICON.brush}</svg>${T('oil')}</button>
        </div>
        <div class="actions">
          <button class="btn big" data-act="flipAll"><svg viewBox="0 0 60 60">${ICON.flip}</svg>${T('flipAll')}</button>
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
        Sfx.flare(); popText(T('sizzle'), 200, 190, 'good');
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
          $(`#ch${i}_${j}`).setAttribute('opacity', f(clamp((top - 55) / 42, 0, 0.95)));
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
    titleKey: 'step5', hintKey: 'hint5',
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
      hud.innerHTML = `<div class="hud-card" style="left:50%;top:10px;transform:translateX(-50%)">🥜 ${T('simmerLvl')}
        <div class="hud-bar"><div class="zone" style="left:40%;width:33.3%"></div><div class="fill sim-fill" id="simFill"></div></div></div>`;
      this.r = this.radius(); this.col = sauceColor();
      this.draw();
    },
    radius() { const n = sum(S.sauce); return n ? Math.min(128, 50 + n * 11) : 0; },
    draw() {
      $('#sChunks').innerHTML = S.sauceChunks.map((c, i) => {
        const g = `<g id="sk${i}"><g transform="scale(.45) translate(-30 -30)">${ICON[c.id]}</g></g>`;
        const out = c.isNew ? `<g class="drop">${g}</g>` : g; c.isNew = false; return out;
      }).join('');
      this.update(0);
    },
    update(dt) {
      const sc = $('#sauce'); if (!sc) return;
      this.r = ease(this.r || 0, this.radius(), dt, 5);
      const col = sauceColor();
      if (col) this.col = this.col ? mix(this.col, col, Math.min(1, dt * 3)) : col;
      sc.setAttribute('rx', f(this.r)); sc.setAttribute('ry', f(this.r * 0.64));
      if (this.col) sc.setAttribute('fill', this.col);
      S.sauceChunks.forEach((c, i) => {
        const el = $('#sk' + i);
        if (!el) return;
        const m = c.m || 0;
        el.setAttribute('transform', `translate(${f(200 + Math.cos(c.a) * c.d)} ${f(304 + Math.sin(c.a) * c.d * 0.6)}) rotate(${f(c.rot + c.a * 30)}) scale(${f(1 - m * 0.5)})`);
        el.setAttribute('opacity', f(1 - m));
      });
      const sf = $('#simFill');
      if (sf) {
        sf.style.width = clamp(S.simmer / 150 * 100, 0, 100) + '%';
        sf.style.background = S.simmer > 125 ? '#3a1c0c' : S.simmer > 110 ? '#c8602a' : S.simmer >= 60 ? '#5fc069' : '#d9a865';
      }
    },
    // 食材落進鍋裡的漣漪
    ripple(x, y) {
      [0, 140].forEach((delay) => setTimeout(() => {
        const box = $('#bubbles'); if (!box) return;
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        c.setAttribute('cx', f(x)); c.setAttribute('cy', f(y)); c.setAttribute('rx', 26); c.setAttribute('ry', 15);
        c.setAttribute('fill', 'none'); c.setAttribute('stroke', mix(sauceColor() || '#c98d4a', '#ffffff', 0.45));
        c.setAttribute('stroke-width', '2.5'); c.setAttribute('class', 'bubble'); box.appendChild(c);
        setTimeout(() => c.remove(), 1000);
      }, 260 + delay));
    },
    tick(dt) { this.update(dt); },
    tray() {
      const tabs = [['main', 'tabMain'], ['weird', 'tabWeird']];
      const list = Object.entries(SAUCE).filter(([, d]) => d.tab === S.tab5);
      return tabsHTML(tabs, S.tab5) + itemsHTML(list, { counts: S.sauce }) +
        `<div class="actions">
          <button class="btn" data-act="reset">${T('dump')}</button>
          <button class="btn red hold" data-hold="simmer"><span class="fill" id="holdFill" style="width:${clamp(S.simmer / 150 * 100, 0, 100)}%"></span><span class="lbl">${T('simmer')}</span></button>
        </div>`;
    },
    onAct(act, id) {
      if (act === 'tab') { S.tab5 = id; renderTray(); return; }
      if (act === 'reset') { S.sauce = {}; S.sauceChunks = []; S.simmer = 0; Sfx.splash(); this.draw(); renderTray(); return; }
      if (act === 'add') {
        const n = (S.sauce[id] || 0) + 1;
        if (n > 6) { toast(T('wokFull')); return; }
        S.sauce[id] = n;
        const a = rand(0, Math.PI * 2), d = Math.sqrt(Math.random()) * 70;
        S.sauceChunks.push({ id, a, d, rot: rand(-40, 40), m: 0, isNew: true });
        this.ripple(200 + Math.cos(a) * d, 304 + Math.sin(a) * d * 0.6);
        if (S.simmer > 0) S.simmer = Math.max(0, S.simmer - 12);
        Sfx.pop();
        if (SAUCE[id].troll) popText(T('odd'), 200, 200, 'bad');
        this.draw(); renderTray();
      }
    },
    onHoldStart(h) {
      if (h !== 'simmer') return;
      if (!sum(S.sauce)) { toast(T('wokEmpty')); return; }
      $('#flames').setAttribute('opacity', '1'); $('#spatula').classList.add('stir');
    },
    onHold(h, dt) {
      if (h !== 'simmer' || !sum(S.sauce)) return;
      const before = S.simmer;
      S.simmer = Math.min(150, S.simmer + dt * 14);
      // 攪拌時食材繞著鍋子轉、慢慢化開；化開的就不會再浮回來
      S.sauceChunks.forEach((c) => { c.a += dt * 2.6; c.m = Math.min(1, (c.m || 0) + dt * 14 / 45); });
      if (before < 60 && S.simmer >= 60) { popText(T('aroma'), 200, 200, 'good'); Sfx.ding(); }
      if (before < 125 && S.simmer >= 125) { popText(T('burnt'), 200, 200, 'bad'); Sfx.bad(); }
      if (Math.random() < dt * 9) this.bubble();
      const fill = $('#holdFill'); if (fill) fill.style.width = clamp(S.simmer / 150 * 100, 0, 100) + '%';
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
    let s = Art.plate(200, 300, 178, 118) + Art.bananaLeaf(202, 300, 1.02);
    const items = [];
    // cx, cy 是這塊東西的中心，拖曳時用來限制不要拖出畫面
    const item = (id, cx, cy, svg) => items.push({ id, cx, cy, svg });
    const col = sauceColor();
    if (col) {
      // 木碗花生醬：花生碎和紅油
      let bowl = `<ellipse cx="106" cy="256" rx="52" ry="35" fill="#1d1004" opacity=".28"/>
        <ellipse cx="104" cy="250" rx="50" ry="34" fill="#7a4a22"/>
        <ellipse cx="104" cy="244" rx="50" ry="31" fill="#c08a52"/>
        <ellipse cx="104" cy="244" rx="43" ry="25" fill="${col}"/>`;
      if (S.sauce.chili) bowl += `<path d="M74 240q10-14 34-10q22 4 26 12q-14-6-28-2q-18 6-32 0Z" fill="#d8431c" opacity=".55"/>`;
      if (S.sauce.peanut) {
        for (let i = 0; i < 22; i++) {
          const a = i * 2.4, d = 4 + (i * 7) % 34;
          bowl += `<ellipse cx="${f(104 + Math.cos(a) * d)}" cy="${f(244 + Math.sin(a) * d * 0.56)}" rx="2.6" ry="1.9" fill="${i % 3 ? '#e8bd72' : '#a9702f'}"/>`;
        }
      }
      bowl += `<path d="M76 236q16-12 40-8" stroke="#fff" stroke-width="2.5" opacity=".35" fill="none" stroke-linecap="round"/>`;
      item('bowl', 104, 246, bowl);
    }
    if (S.sides.ketupat) {
      // 米糕切塊（立方體）
      [[232, 222], [262, 218], [292, 226], [248, 240], [279, 244]].forEach(([x, y], i) => {
        item('ke' + i, x, y, `<g transform="translate(${x} ${y})" stroke="#d9d2bd" stroke-width=".8" stroke-linejoin="round">
          <path d="M-14 -6L0 -13 14 -6 0 1Z" fill="#fffef6"/><path d="M-14 -6V8L0 15V1Z" fill="#ece8d8"/><path d="M14 -6V8L0 15V1Z" fill="#dfd9c4"/></g>`);
      });
    }
    if (S.sides.cucumber) {
      // 半月形黃瓜片
      [[326, 270, -30], [344, 290, 15], [322, 300, 60], [346, 318, -10], [320, 330, 35]].forEach(([x, y, r], i) => {
        item('cu' + i, x, y, `<circle cx="${x}" cy="${y}" r="17" fill="transparent"/><g transform="translate(${x} ${y}) rotate(${r})"><path d="M-17 0A17 15 0 0 0 17 0Z" fill="#2f7a30"/><path d="M-14 0A14 12 0 0 0 14 0Z" fill="#d9efb4"/><path d="M-7 1.5q7 6 14 0" fill="none" stroke="#a9cf7c" stroke-width="2" stroke-dasharray="1.5 3" stroke-linecap="round"/></g>`);
      });
    }
    if (S.sides.onion) {
      // 紅蔥切瓣
      [[300, 354, -20], [326, 352, 40], [278, 366, 10]].forEach(([x, y, r], i) => {
        item('on' + i, x, y, `<circle cx="${x}" cy="${y}" r="17" fill="transparent"/><g transform="translate(${x} ${y}) rotate(${r})"><path d="M-14 7Q-10 -12 2 -14Q14 -6 13 8Q0 14 -14 7Z" fill="#a8468c"/><path d="M-9 6Q-6 -7 2 -9Q9 -3 9 6Q0 10 -9 6Z" fill="#fbeef7"/><path d="M-4 6Q-2 -2 2 -4M3 7Q5 1 4 -2" fill="none" stroke="#c77ab0" stroke-width="1.2"/></g>`);
      });
    }
    const g = S.grill;
    (g ? g.sk : []).forEach((sk, i) => {
      const avg = (sk.a + sk.b) / 2, col2 = cookColor(avg);
      const charr = clamp((Math.max(sk.a, sk.b) - 52) / 38, 0, 1);
      const stick = mix('#e3c48c', '#1a120c', clamp(sk.stick / 110, 0, 1));
      const tf = `translate(${188 + i * 25} ${402 - i * 9}) rotate(${-54 + i * 3}) scale(1)`;
      item('sk' + i, 188 + i * 25 - 62, 402 - i * 9 - 50, `<g transform="translate(3 6)" opacity=".22"><g transform="${tf}">${Art.skewer(sk.pieces, '#000000', { stick: '#000000' })}</g></g>
        <g transform="${tf}">${Art.skewer(sk.pieces, col2, { stick, char: charr, gloss: 0.25 + sk.oil * 0.2 })}</g>`);
    });
    // 拖過的東西排在最上層
    const rank = (id) => S.plateOrder.indexOf(id);
    items.sort((x, y) => rank(x.id) - rank(y.id));
    items.forEach((it) => {
      const [dx, dy] = S.platePos[it.id] || [0, 0];
      s += `<g class="drag" data-drag="${it.id}" data-cx="${it.cx}" data-cy="${it.cy}" transform="translate(${f(dx)} ${f(dy)})">${it.svg}</g>`;
    });
    return s;
  }
  const Step6 = {
    titleKey: 'step6', hintKey: 'hint6',
    nextKey: 'serve',
    scene() { layer.innerHTML = plateSVG(); },
    tray() {
      return itemsHTML(Object.entries(SIDES), { counts: S.sides, toggle: true, cols3: true, act: 'side' }) +
        `<div class="progress-txt">${T('sidesNote')}</div>`;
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
    $('#stepTitle').textContent = `${NUMS[i]} ${T(step.titleKey)}`;
    $('#dots').innerHTML = STEPS.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'done' : ''}"></i>`).join('');
    if (step.enter) step.enter();
    step.scene();
    renderTray();
    updateNext();
  }
  function renderTray() { trayEl.innerHTML = step.tray() + `<div class="hint">${T(step.hintKey)}</div>`; }
  function updateNext() {
    const ok = step.canNext();
    nextBtn.disabled = !ok;
    nextBtn.classList.toggle('ready', ok);
    nextBtn.textContent = T(step.nextKey || 'next');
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
    const idx = ENDINGS.indexOf(id);
    const isNew = saveEnding(id);
    lastResult = { r, id, idx, isNew };
    step = null;

    $('#resLayer').innerHTML = plateSVG();
    renderResult();
    show('result');
    $('#result').scrollTop = 0;
    if (r.total >= 55 && !['durian', 'kopi', 'fire', 'charcoal', 'raw', 'sour', 'plain', 'nosauce'].includes(id)) Sfx.ding(); else Sfx.bad();
  }

  let lastResult = null;
  function renderResult() {
    if (!lastResult) return;
    const { r, id, idx, isNew } = lastResult, e = I18N.ending(id);
    $('#resNo').textContent = T('endingNo', { n: String(idx + 1).padStart(2, '0') });
    $('#resName').innerHTML = I18N.lang === 'ms' ? e.name : `${e.name}<small>${I18N.ENDINGS[id].ms.name}</small>`;
    $('#resDesc').textContent = e.desc;
    $('#resQuote').textContent = T('customer', { q: e.quote });
    $('#resScore').textContent = r.total;
    const stars = Math.round(clamp(r.total / 20, 0, 5));
    $('#resStars').textContent = '★'.repeat(stars) + '☆'.repeat(5 - stars);
    $('#newBadge').classList.toggle('hidden', !isNew);
    const rows = [['bdPaste', r.parts.marinade, 25], ['bdMeat', r.parts.meat, 10], ['bdSkewer', r.parts.skewer, 15], ['bdGrill', r.parts.grill, 30], ['bdSauce', r.parts.sauce, 15], ['bdSides', r.parts.side, 5]];
    $('#breakdown').innerHTML = rows.map(([k, v, max]) => `<div class="bd-row"><span>${T(k)}</span><span class="bd-bar"><i style="width:${clamp(v / max * 100, 0, 100)}%"></i></span><span>${Math.round(v)}/${max}</span></div>`).join('');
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
    $('#endGrid').innerHTML = ENDINGS.map((id, i) => {
      const no = `#${String(i + 1).padStart(2, '0')}`, e = I18N.ending(id);
      const sub = I18N.lang === 'ms' ? '' : `<em>${I18N.ENDINGS[id].ms.name}</em>`;
      return got.includes(id)
        ? `<div class="end-card"><span class="no">${no}</span><b>${e.name}</b>${sub}<div>${e.desc}</div></div>`
        : `<div class="end-card locked"><span class="no">${no}</span><b>？？？</b><em>${T('locked')}</em><div>${T('lockedDesc')}</div></div>`;
    }).join('');
    $('#modal').classList.remove('hidden');
  }

  // ================= 首頁插圖 =================
  function drawModeArt() {
    const col = ['#e8991c', '#d9861a', '#eda52a'];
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

  // ================= 語言 =================
  function applyLang() {
    document.documentElement.lang = I18N.LANGS[I18N.lang].html;
    document.title = T('docTitle');
    $$('[data-i18n]').forEach((el) => { el.innerHTML = T(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', T(el.dataset.i18nAria)));
    $$('[data-i18n-alt]').forEach((el) => el.setAttribute('alt', T(el.dataset.i18nAlt)));
    $$('.lang-btn').forEach((b) => b.classList.toggle('on', b.dataset.lang === I18N.lang));
    if (step) {
      $('#stepTitle').textContent = `${NUMS[S.step]} ${T(step.titleKey)}`;
      step.scene(); renderTray(); updateNext();
    }
    if ($('#result').classList.contains('active')) renderResult();
    if (!$('#modal').classList.contains('hidden')) openEndings();
  }
  $$('.lang-btn').forEach((b) => b.addEventListener('click', () => { I18N.set(b.dataset.lang); Sfx.pop(); applyLang(); }));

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

  // ---------- 擺盤拖曳 ----------
  let drag = null;
  const scenePoint = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(layer.getScreenCTM().inverse());
  layer.addEventListener('pointerdown', (e) => {
    const el = step === Step6 && !drag && e.target.closest('[data-drag]');
    if (!el) return;
    e.preventDefault();
    const id = el.dataset.drag, from = scenePoint(e), [dx, dy] = S.platePos[id] || [0, 0];
    drag = { el, id, pointer: e.pointerId, x: from.x - dx, y: from.y - dy };
    S.plateOrder = S.plateOrder.filter((k) => k !== id).concat(id);
    layer.appendChild(el); // 拿起來的放最上面
    el.classList.add('held');
    Sfx.tick();
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    const to = scenePoint(e), cx = +drag.el.dataset.cx, cy = +drag.el.dataset.cy;
    const dx = clamp(to.x - drag.x, 36 - cx, 364 - cx), dy = clamp(to.y - drag.y, 190 - cy, 420 - cy);
    S.platePos[drag.id] = [dx, dy];
    drag.el.setAttribute('transform', `translate(${f(dx)} ${f(dy)})`);
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    drag.el.classList.remove('held');
    drag = null;
    Sfx.pop();
  };
  window.addEventListener('pointerup', drop);
  window.addEventListener('pointercancel', drop);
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
  // 首頁和遊戲中各有一顆靜音鍵，同時控制音效、音樂和環境音
  const soundBtns = [$('#btnSound'), $('#btnSoundHome')];
  soundBtns.forEach((btn) => btn.addEventListener('click', () => {
    Sfx.on = !Sfx.on;
    soundBtns.forEach((b) => { b.textContent = Sfx.on ? '🔊' : '🔇'; });
    Bgm.setOn(Sfx.on);
    if (!Sfx.on) { Sfx.stopBlend(); Sfx.setSizzle(0); }
  }));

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
  applyLang();
  drawModeArt();
  refreshEndingsBar();
  requestAnimationFrame(loop);

  // 給測試用
  window.__satay = {
    S, goStep, finish, computeScore, pickEnding, applyLang,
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
