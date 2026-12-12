/* 首頁座位上的客人。點一下會轉頭說話。 */
(function () {
  'use strict';

  const hero = document.querySelector('#title .hero');
  if (!hero) return;

  const style = document.createElement('style');
  style.textContent = `
    .guest-layer { position:absolute; left:0; top:0; width:100%; height:100%; pointer-events:none; z-index:1; }
    .guest { pointer-events:auto; cursor:pointer; outline:none; transform-origin:234px 460px; }
    .guest.talk { animation: guestTalk .3s ease-in-out infinite; }
    .guest .bubble-g, .guest .arm-talk { opacity:0; }
    .guest.talk .bubble-g, .guest.talk .arm-talk { opacity:1; }
    .guest.talk .arm-idle { opacity:0; }
    /* 平常側臉看桌子；點了才轉頭盯著玩家 */
    .guest .head-side, .guest .head-front { transform-origin:237px 396px; transition:transform .16s ease-in, opacity 0s .16s; }
    .guest .head-front { transform:scaleX(.15); opacity:0; }
    .guest.talk .head-side { transform:scaleX(.15); opacity:0; }
    .guest.talk .head-front { transform:scaleX(1); opacity:1; transition:transform .22s .16s cubic-bezier(.3,1.7,.6,1), opacity 0s .16s; }
    .guest .mouth-open { animation: guestMouth .22s steps(2) infinite; }
    @keyframes guestMouth { 50% { opacity:0; } }
    @keyframes guestTalk { 50% { transform: translateY(-2.5px) rotate(-2deg); } }
  `;
  document.head.appendChild(style);

  // 泡泡在頭的後上方；mirrored 時把文字翻回正向
  const bubble = (mirrored) => `
    <g class="bubble-g">
      <path d="M186 352h34q7 0 7 7v12q0 7-7 7h-2l3 9-12-9h-23q-7 0-7-7v-12q0-7 7-7Z" fill="#fff" stroke="#6b3e1f" stroke-width="1.5"/>
      <text class="bubble-text" x="203" y="371" text-anchor="middle" font-size="16" font-weight="800" fill="#c23b26"${mirrored ? ' transform="translate(406 0) scale(-1 1)"' : ''}>!?</text>
    </g>`;

  // ---- 白髮西裝（用和上面相同的座標畫，外層再移到座位上） ----
  const suit = `
    <path d="M226 441h28q7 0 8 7l3 24h-9l-4-19h-24q-6-2-2-12Z" fill="#20242e"/>
    <path d="M254 470h11q7 1 7 7h-18Z" fill="#111"/>
    <!-- 西裝、襯衫、領帶 -->
    <path d="M222 448q-3-27 8-35l8-3 9 4q9 9 4 34Z" fill="#2c3140" stroke="#171a23" stroke-width="1"/>
    <path d="M230 412l7 24 8-23q-7-4-15-1Z" fill="#fff"/>
    <path d="M235 415h5l2 19-4 6-4-6Z" fill="#1c2a4a"/>
    <path d="M229 413l8 25-11-12ZM246 414l-9 24 12-13Z" fill="#3a4052"/>
    <!-- 平常手放在桌上 -->
    <g class="arm-idle">
      <path d="M228 420q-6 9 1 19l28-3v-8l-20 2-2-10Z" fill="#2c3140" stroke="#171a23"/>
      <circle cx="261" cy="432" r="4.5" fill="#cf9a70"/>
    </g>
    <path d="M232 403h10v11q-5 4-10 0Z" fill="#c08b63"/>
    <g class="head-side">
      <ellipse cx="237" cy="394" rx="13" ry="15" fill="#d09a72"/>
      <path d="M248 391l7 8-7 2Z" fill="#d09a72"/>
      <path d="M223 400q-6-26 13-31 19-3 17 15-7-7-16-6-4 7-8 10l-1 12q-4 2-5 0Z" fill="#e9e9ec" stroke="#c6c7cd" stroke-width=".8"/>
      <ellipse cx="233" cy="397" rx="3" ry="4.5" fill="#d09a72" stroke="#9c6a47" stroke-width=".8"/>
      <path d="M240 388h8" stroke="#8d8d93" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="245" cy="393" rx="2" ry="1.7" fill="#fff"/><circle cx="246" cy="393" r="1.2" fill="#1d1410"/>
      <path d="M243 405h7" stroke="#7a3b2e" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <g class="head-front">
      <ellipse cx="223.5" cy="396" rx="3" ry="4.5" fill="#d09a72"/><ellipse cx="250.5" cy="396" rx="3" ry="4.5" fill="#d09a72"/>
      <ellipse cx="237" cy="394" rx="13.5" ry="15.5" fill="#d09a72"/>
      <path d="M223 392q-5-22 12-25 20-4 19 25-3-10-6-13-10 4-22-1-2 5-3 14Z" fill="#e9e9ec" stroke="#c6c7cd" stroke-width=".8"/>
      <path d="M229 372q8-5 18 0M228 376q9-4 21 1" fill="none" stroke="#c6c7cd" stroke-width="1"/>
      <path d="M227 386l9 4M247 386l-9 4" stroke="#8d8d93" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="232" cy="393" r="1.6" fill="#1d1410"/><circle cx="242" cy="393" r="1.6" fill="#1d1410"/>
      <path d="M237 394l-2 6h4" fill="none" stroke="#9c6a47" stroke-width="1.1"/>
      <path d="M232 405q5-3 10 0" fill="none" stroke="#7a3b2e" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse class="mouth-open" cx="237" cy="405.5" rx="4.5" ry="3.5" fill="#5a241c"/>
    </g>
    <!-- 說話時舉手指向玩家 -->
    <g class="arm-talk">
      <path d="M220 420q-13 5-12 19l20 6 3-12-14-3q0-4 6-6Z" fill="#2c3140" stroke="#171a23"/>
      <path d="M224 432l8 2-2 11-8-2Z" fill="#fff"/>
      <circle cx="232" cy="437" r="8.5" fill="#d9a47b" stroke="#9c6a47" stroke-width="1"/>
      <path d="M236 432q5 1 5 5M235 440q4 0 5 3" fill="none" stroke="#9c6a47" stroke-width="1"/>
      <circle cx="228" cy="431" r="5" fill="#e3b189" stroke="#9c6a47" stroke-width="1.2"/>
    </g>
    ${bubble(false)}
    <rect x="212" y="366" width="56" height="112" fill="transparent"/>`;

  hero.insertAdjacentHTML('beforeend', '<svg class="guest-layer" viewBox="0 0 400 520"></svg>');
  const layer = hero.querySelector('.guest-layer');
  const made = {};
  const stopAll = () => Object.values(made).forEach((g) => g.stop());

  // 安哥沒有音檔，點了只有泡泡和一聲輕輕的杯子聲
  let ac = null;
  function clink() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = ac || new AC();
    [1900, 2550].forEach((hz, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.09;
      o.frequency.value = hz;
      g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.2);
    });
  }

  // cfg：有聲音的客人 { src, from, to, volume }（秒、0～1）；只說話的客人 { say: { zh, en, ms } }
  function add(id, cfg, markup, transform) {
    layer.insertAdjacentHTML('beforeend',
      `<g transform="${transform}"><g class="guest" data-guest="${id}" role="button" tabindex="0" aria-label="客人">${markup}</g></g>`);
    const guest = hero.querySelector(`[data-guest="${id}"]`);
    const bubble = guest.querySelector('.bubble-text');
    const audio = cfg.src ? new Audio(cfg.src) : null;
    if (audio) { audio.preload = 'auto'; audio.volume = cfg.volume; }
    const length = audio ? (cfg.to - cfg.from) * 1000 : 2000;
    let timer = null;

    function stop() {
      clearTimeout(timer);
      if (audio) audio.pause();
      guest.classList.remove('talk');
    }

    function showMissing() {
      bubble.textContent = '缺音檔';
      bubble.setAttribute('font-size', '11');
      guest.classList.add('talk');
      timer = setTimeout(stop, 1500);
    }

    function talk() {
      stopAll();
      const muted = document.querySelector('#btnSoundHome').textContent === '🔇';
      if (!audio) {
        bubble.textContent = cfg.say[window.I18N.lang] || cfg.say.en;
        guest.classList.add('talk');
        if (!muted) clink();
        timer = setTimeout(stop, length);
        return;
      }
      bubble.textContent = '!?';
      bubble.setAttribute('font-size', '16');
      if (audio.error) { showMissing(); return; }
      guest.classList.add('talk');
      if (muted) { timer = setTimeout(stop, length); return; }
      audio.currentTime = cfg.from;
      audio.play().then(() => {
        // 話很短時，仍讓轉頭的畫面停留久一點
        timer = setTimeout(stop, Math.max(length, 1400));
      }).catch(() => { guest.classList.remove('talk'); showMissing(); });
    }

    if (audio) audio.addEventListener('timeupdate', () => { if (audio.currentTime >= cfg.to) audio.pause(); });
    guest.addEventListener('click', talk);
    guest.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); talk(); } });
    made[id] = { audio, talk, stop };
  }

  // 坐左邊凳子（x=190）面向右
  add('suit', { src: 'assets/audio/guest-suit.mp3', from: 0.1, to: 1.05, volume: 0.3 }, suit, 'translate(-44 0)');

  // ---- 喝茶安哥（原創角色；面向右畫，放到場景時鏡射） ----
  const uncleStyle = document.createElement('style');
  uncleStyle.textContent = `
    .guest .sip { transform-origin:232px 436px; animation: sip 4.5s ease-in-out infinite; }
    .guest.talk .sip { animation:none; }
    @keyframes sip { 0%, 55%, 100% { transform:rotate(0); } 68%, 84% { transform:rotate(-58deg); } }
  `;
  document.head.appendChild(uncleStyle);

  const uncle = `
    <!-- 短褲、拖鞋 -->
    <path d="M225 440h29q7 0 7 8v9h-10v-6h-24q-6-3-2-11Z" fill="#8d8a7a"/>
    <path d="M251 451h9l1 20h-8Z" fill="#d6a075"/>
    <path d="M250 471h15q5 1 5 6h-20Z" fill="#2f6fb5"/>
    <!-- 手臂皮膚、白背心、肩上的毛巾 -->
    <path d="M223 448q-3-27 8-35l8-3 9 4q9 9 4 34Z" fill="#d6a075"/>
    <path d="M225 448q-2-20 5-32l4-4q2 8 9 9l5-5q9 11 4 32Z" fill="#fbfbf7" stroke="#c9ccd2"/>
    <path d="M230 414q-7 3-6 14l4 16 8-2-5-18 6-9Z" fill="#fff" stroke="#c9ccd2" stroke-width=".8"/>
    <path d="M226 434l8-2M227 439l8-2" stroke="#d23a2e" stroke-width="2"/>
    <!-- 上臂 -->
    <path d="M234 418q-7 8-6 20l8 2q0-10 5-17Z" fill="#d6a075" stroke="#b07a50" stroke-width=".8"/>
    <!-- 脖子和頭 -->
    <path d="M232 403h10v11q-5 4-10 0Z" fill="#c08b63"/>
    <g class="head-side">
      <ellipse cx="237" cy="395" rx="13" ry="14.5" fill="#dcab7e"/>
      <path d="M248 394l6 6-6 2Z" fill="#dcab7e"/>
      <path d="M224 404q-6-13 2-20 5-2 6 2-5 6-2 18Z" fill="#b9b9b9"/>
      <ellipse cx="233" cy="398" rx="3" ry="4.5" fill="#dcab7e" stroke="#9c6a47" stroke-width=".8"/>
      <circle cx="245" cy="394" r="4.5" fill="none" stroke="#5a4632" stroke-width="1.2"/>
      <path d="M240 393l-7 3" stroke="#5a4632" stroke-width="1.2"/>
      <path d="M243 394h4" stroke="#1d1410" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M243 406h6" stroke="#7a3b2e" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <g class="head-front">
      <ellipse cx="223.5" cy="397" rx="3" ry="4.5" fill="#dcab7e"/><ellipse cx="250.5" cy="397" rx="3" ry="4.5" fill="#dcab7e"/>
      <ellipse cx="237" cy="395" rx="13.5" ry="15" fill="#dcab7e"/>
      <path d="M224 394q-4-9 5-14-2 7-2 13ZM250 394q4-9-5-14 2 7 2 13Z" fill="#b9b9b9"/>
      <path d="M231 383q6-3 12 0" fill="none" stroke="#c08b63" stroke-width="1"/>
      <g fill="none" stroke="#5a4632" stroke-width="1.2"><circle cx="231.5" cy="395" r="4.8"/><circle cx="242.5" cy="395" r="4.8"/><path d="M236.3 394h1.4"/></g>
      <path d="M229 396q2.5-3 5 0M240 396q2.5-3 5 0" fill="none" stroke="#1d1410" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M237 398l-1.5 3.5h3" fill="none" stroke="#9c6a47" stroke-width="1"/>
      <path d="M231 404q6 7 12 0Z" fill="#5a241c"/>
    </g>
    <!-- 端茶的前臂（平常會舉到嘴邊喝一口） -->
    <g class="sip">
      <path d="M229 433l25-4 2 7-24 6Z" fill="#d6a075" stroke="#b07a50" stroke-width=".8"/>
      <path d="M251 421h11l-1.5 13h-8Z" fill="#f7f4ee" stroke="#3f8a4a" stroke-width="1.2"/>
      <path d="M252 425h9" stroke="#3f8a4a" stroke-width="1.5"/>
      <circle cx="255" cy="432" r="4" fill="#d6a075"/>
    </g>
    <!-- 說話泡泡（頭頂） -->
    <g class="bubble-g">
      <path d="M192 346h88q7 0 7 7v13q0 7-7 7h-36l-7 7-5-7h-40q-7 0-7-7v-13q0-7 7-7Z" fill="#fff" stroke="#6b3e1f" stroke-width="1.5"/>
      <text class="bubble-text" x="236" y="364" text-anchor="middle" font-size="12" font-weight="800" fill="#2f6b54" transform="translate(472 0) scale(-1 1)"></text>
    </g>
    <rect x="212" y="366" width="56" height="112" fill="transparent"/>`;

  // 坐右邊木椅（x=320），鏡射成面向左
  add('uncle', { say: { zh: '飲杯茶先啦～', en: 'Have some tea!', ms: 'Jom minum teh!' } }, uncle, 'translate(552 0) scale(-1 1)');

  window.__guests = made;
  window.Guests = { add, bubble };
})();
