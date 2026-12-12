/* 背景音樂與 kopitiam 環境音。音量改下面的 volume（0～1）。 */
(function () {
  'use strict';

  const TRACKS = [
    { src: 'assets/audio/rasa-sayang-cc0.mp3', volume: 0.14 }, // 背景音樂
    { src: 'assets/audio/kopitiam-cc0.mp3', volume: 0.08 },    // 環境白噪音（要小聲）
  ];

  const players = TRACKS.map((t) => {
    const el = new Audio();
    el.src = t.src;
    el.loop = true;
    el.preload = 'none'; // 玩家點了畫面才下載
    return { el, volume: t.volume };
  });

  let ctx = null, wired = false, started = false, on = true;

  // iPhone 不理會 audio.volume，所以放在網站上時改用 WebAudio 控制音量。
  // 直接雙擊開檔（file://）時 WebAudio 會變成靜音，只能用 audio.volume。
  function wire() {
    if (wired) return;
    wired = true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC && location.protocol !== 'file:') {
      try {
        ctx = new AC();
        players.forEach((p) => {
          const gain = ctx.createGain();
          gain.gain.value = p.volume;
          ctx.createMediaElementSource(p.el).connect(gain).connect(ctx.destination);
        });
        return;
      } catch (e) { ctx = null; }
    }
    players.forEach((p) => { p.el.volume = p.volume; });
  }

  // 瀏覽器規定要有使用者操作才能出聲，所以每次點擊都嘗試一次
  function play() {
    if (!on || document.hidden) return;
    wire();
    if (ctx && ctx.state !== 'running') ctx.resume();
    players.forEach((p) => {
      if (p.el.paused) p.el.play().catch(() => { /* 下一次點擊再試 */ });
    });
  }
  function pause() { players.forEach((p) => p.el.pause()); }

  document.addEventListener('click', () => { started = true; play(); });
  document.addEventListener('keydown', () => { started = true; play(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause(); else if (started) play();
  });

  window.Bgm = {
    players,
    setOn(v) { on = v; if (on) { if (started) play(); } else pause(); },
  };
})();
