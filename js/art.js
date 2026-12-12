/* 沙爹檔：所有圖都用 SVG 畫，不需要外部圖片 */
(function () {
  'use strict';

  const f = (n) => +(+n).toFixed(1);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- 顏色工具 ----------
  function hex2rgb(h) {
    h = h.replace('#', '');
    return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16));
  }
  function rgb2hex(r) {
    return '#' + r.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  }
  function mix(a, b, t) {
    const A = hex2rgb(a), B = hex2rgb(b);
    t = clamp(t, 0, 1);
    return rgb2hex(A.map((v, i) => v + (B[i] - v) * t));
  }
  function grad(stops, x) {
    if (x <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      if (x <= stops[i][0]) {
        const [p0, c0] = stops[i - 1], [p1, c1] = stops[i];
        return mix(c0, c1, (x - p0) / (p1 - p0));
      }
    }
    return stops[stops.length - 1][1];
  }

  // ---------- 食材圖示（viewBox 0 0 60 60） ----------
  function durian() {
    let s = '';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const x = 30 + Math.cos(a) * 17, y = 33 + Math.sin(a) * 17;
      const x2 = 30 + Math.cos(a) * 24, y2 = 33 + Math.sin(a) * 24;
      const px = Math.cos(a + Math.PI / 2) * 3.4, py = Math.sin(a + Math.PI / 2) * 3.4;
      s += `<path d="M${f(x - px)} ${f(y - py)}L${f(x2)} ${f(y2)}L${f(x + px)} ${f(y + py)}Z" fill="#7d8a2a"/>`;
    }
    s += '<circle cx="30" cy="33" r="18" fill="#a3b13e"/>';
    const dots = [[22, 26], [32, 22], [40, 30], [24, 38], [34, 40], [30, 31], [41, 40], [19, 32]];
    dots.forEach(([x, y]) => { s += `<path d="M${x - 2.6} ${y + 2}L${x} ${y - 3}L${x + 2.6} ${y + 2}Z" fill="#7d8a2a"/>`; });
    s += '<path d="M30 15V6" stroke="#6b5a2a" stroke-width="3.5" stroke-linecap="round"/>';
    return s;
  }

  const ICON = {
    shallot: `<path d="M30 12C22 22 15 30 15 39a15 15 0 0 0 30 0C45 30 38 22 30 12Z" fill="#b5527a"/>
      <path d="M30 15C26 25 24 33 25 49" stroke="#e7a3bf" stroke-width="2" fill="none"/>
      <path d="M30 15C34 25 36 33 35 49" stroke="#9c3f66" stroke-width="1.6" fill="none"/>
      <path d="M30 13l-3-7M30 13l4-8" stroke="#8a6b3a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M24 53l-2 4M30 54v4M36 53l2 4" stroke="#d9c39a" stroke-width="1.6" stroke-linecap="round"/>`,
    garlic: `<path d="M30 11c-2 7-13 12-16 23a16 16 0 0 0 32 0C43 23 32 18 30 11Z" fill="#f6f0e2" stroke="#d6c9ab" stroke-width="1.6"/>
      <path d="M30 15c-5 8-7 19-4 35M30 15c5 8 7 19 4 35M30 15v35" stroke="#dacfb4" fill="none" stroke-width="1.4"/>
      <path d="M26 12q4-8 8 0" stroke="#b9a77d" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    lemongrass: `<g stroke-linecap="round">
      <path d="M17 52L29 7" stroke="#9db84f" stroke-width="6.5"/>
      <path d="M28 53L36 5" stroke="#c4d77a" stroke-width="6.5"/>
      <path d="M38 52L44 9" stroke="#a9c25a" stroke-width="6.5"/></g>
      <path d="M14 47q16 6 32 0v6q-16 5-32 0Z" fill="#efe6c4"/>
      <path d="M14 47q16 6 32 0" stroke="#d9cc9a" stroke-width="1.5" fill="none"/>`,
    turmeric: `<path d="M8 34c0-6 6-9 10-7 2-7 9-9 13-4 4-4 12-2 12 4 6 1 8 9 3 13-2 4-8 5-10 2-4 4-12 4-16 0-6 2-12-2-12-8Z" fill="#c4742c"/>
      <path d="M20 37c4 0 8-2 10-5M33 39c3-1 6-3 8-6M15 31c2 1 4 1 6 0" stroke="#985218" stroke-width="1.6" fill="none"/>
      <ellipse cx="45" cy="45" rx="7" ry="6" fill="#ffa63a" stroke="#c4742c" stroke-width="2.2"/>
      <ellipse cx="45" cy="45" rx="3" ry="2.5" fill="#ffc25a"/>`,
    galangal: `<path d="M8 36c0-6 7-9 11-6 2-7 10-9 14-4 4-4 13-1 13 5 5 2 6 9 2 12-3 4-9 4-11 1-5 4-13 4-17 0-7 1-12-2-12-8Z" fill="#ead0ac"/>
      <path d="M17 31v12M26 27v16M35 28v14M43 33v9" stroke="#c99a76" stroke-width="1.6"/>
      <path d="M19 30q-2-6 2-9M33 26q0-6 4-7" stroke="#e48c92" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    coriander: `<g stroke="#8a6436" stroke-width="1.2">
      <circle cx="22" cy="26" r="6" fill="#c9a064"/><circle cx="36" cy="22" r="6" fill="#bf955a"/>
      <circle cx="30" cy="35" r="6" fill="#c9a064"/><circle cx="17" cy="40" r="6" fill="#bf955a"/>
      <circle cx="42" cy="36" r="6" fill="#c9a064"/><circle cx="30" cy="48" r="6" fill="#bf955a"/></g>
      <g stroke="#9a7444" stroke-width="1" fill="none">
      <path d="M22 20v12M36 16v12M30 29v12M17 34v12M42 30v12M30 42v12"/></g>`,
    cumin: `<g fill="#8a6a3a" stroke="#5f4522" stroke-width="1">
      <ellipse cx="20" cy="24" rx="7" ry="2.6" transform="rotate(-30 20 24)"/>
      <ellipse cx="36" cy="20" rx="7" ry="2.6" transform="rotate(20 36 20)"/>
      <ellipse cx="28" cy="33" rx="7" ry="2.6" transform="rotate(-10 28 33)"/>
      <ellipse cx="42" cy="34" rx="7" ry="2.6" transform="rotate(40 42 34)"/>
      <ellipse cx="18" cy="42" rx="7" ry="2.6" transform="rotate(15 18 42)"/>
      <ellipse cx="32" cy="46" rx="7" ry="2.6" transform="rotate(-35 32 46)"/></g>`,
    gula: `<path d="M13 22v18a17 7 0 0 0 34 0V22" fill="#7a3e1c"/>
      <ellipse cx="30" cy="22" rx="17" ry="7" fill="#a8602e"/>
      <ellipse cx="30" cy="22" rx="11" ry="4" fill="#b8703a"/>
      <path d="M18 30v12M42 30v12" stroke="#5e2e14" stroke-width="1.5"/>`,
    salt: `<path d="M10 34h40a20 14 0 0 1-40 0Z" fill="#3b7fc4"/>
      <path d="M10 34h40" stroke="#2d5fa0" stroke-width="2"/>
      <path d="M14 34q6-14 16-16 10 2 16 16Z" fill="#fff" stroke="#dfe6ee" stroke-width="1.2"/>
      <circle cx="24" cy="28" r="1.2" fill="#dfe6ee"/><circle cx="34" cy="26" r="1.2" fill="#dfe6ee"/>`,
    soy: `<rect x="21" y="18" width="18" height="37" rx="6" fill="#2a1a12"/>
      <rect x="25" y="8" width="10" height="13" fill="#2a1a12"/>
      <rect x="24" y="4" width="12" height="6" rx="1.5" fill="#c8402f"/>
      <rect x="21" y="29" width="18" height="14" fill="#e9c46a"/>
      <path d="M25 36h10" stroke="#8a4a22" stroke-width="2"/>
      <path d="M24 22v28" stroke="#fff" stroke-width="2" opacity=".25"/>`,
    oil: `<rect x="20" y="18" width="20" height="37" rx="6" fill="#f2c94c" opacity=".95"/>
      <rect x="25" y="8" width="10" height="13" fill="#e9b83a"/>
      <rect x="24" y="4" width="12" height="6" rx="1.5" fill="#3f8a4a"/>
      <rect x="20" y="31" width="20" height="11" fill="#fff6d8"/>
      <path d="M30 34c-2 3-2 5 0 6 2-1 2-3 0-6Z" fill="#e9a52a"/>
      <path d="M24 22v28" stroke="#fff" stroke-width="2" opacity=".4"/>`,
    durian: durian(),
    kopi: `<rect x="14" y="14" width="32" height="40" rx="3" fill="#8a3a22"/>
      <ellipse cx="30" cy="14" rx="16" ry="4" fill="#b25a3a"/>
      <rect x="14" y="26" width="32" height="16" fill="#f3d9a8"/>
      <text x="30" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#5a2414" font-family="sans-serif">KOPI</text>
      <circle cx="30" cy="50" r="2" fill="#f3d9a8"/>`,
    condensed: `<rect x="14" y="16" width="32" height="36" rx="3" fill="#f6f2e6"/>
      <ellipse cx="30" cy="16" rx="16" ry="4" fill="#c9cfd3"/>
      <rect x="14" y="26" width="32" height="14" fill="#2d5fa0"/>
      <text x="30" y="36.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="sans-serif">SUSU</text>
      <path d="M18 46h24" stroke="#d6453a" stroke-width="2"/>`,

    chicken: `<path d="M10 32c0-12 12-19 24-17 12 2 17 13 12 23-4 8-14 11-24 9-7-2-12-8-12-15Z" fill="#f2bca8" stroke="#d98f7a" stroke-width="2"/>
      <path d="M18 26q10-6 22 0" stroke="#fbe0d4" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M17 38q12 5 24-2" stroke="#e6a08a" stroke-width="2" fill="none"/>`,
    beef: `<rect x="9" y="16" width="42" height="30" rx="10" fill="#b8434a" stroke="#8a2a32" stroke-width="2"/>
      <path d="M16 25q6 4 12 0t12 2M18 36q8-4 16 0t10-1" stroke="#f3d8d0" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    mutton: `<path d="M8 22q0-8 10-8h26q8 0 8 10v14q0 10-10 10H18q-10 0-10-10Z" fill="#a5465a" stroke="#7a2c3e" stroke-width="2"/>
      <path d="M8 22q0-8 10-8h26q8 0 8 10" stroke="#f5e6cf" stroke-width="5" fill="none"/>
      <path d="M18 32q8 3 14-1" stroke="#d98a96" stroke-width="2" fill="none"/>`,

    t10: `<circle cx="30" cy="31" r="20" fill="#fffaf0" stroke="#e4573a" stroke-width="4"/>
      <path d="M30 31V18" stroke="#3a2a1a" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 31l5-9" stroke="#e4573a" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M30 11a20 20 0 0 1 10 2.7L30 31Z" fill="#e4573a" opacity=".3"/>`,
    t1h: `<circle cx="30" cy="31" r="20" fill="#fffaf0" stroke="#e4573a" stroke-width="4"/>
      <path d="M30 31V18M30 31h9" stroke="#3a2a1a" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 11a20 20 0 0 1 20 20H30Z" fill="#e4573a" opacity=".3"/>`,
    night: `<rect x="6" y="8" width="48" height="44" rx="10" fill="#2f3f6a"/>
      <path d="M36 16a14 14 0 1 0 8 22 12 12 0 0 1-8-22Z" fill="#f6d77a"/>
      <circle cx="16" cy="18" r="1.6" fill="#fff"/><circle cx="22" cy="40" r="1.2" fill="#fff"/><circle cx="46" cy="16" r="1.2" fill="#fff"/>`,
    d3: `<rect x="9" y="12" width="42" height="40" rx="6" fill="#fffaf0" stroke="#9a6a3e" stroke-width="2.5"/>
      <rect x="9" y="12" width="42" height="11" rx="5" fill="#e4573a"/>
      <path d="M19 8v8M41 8v8" stroke="#6b3e1f" stroke-width="3" stroke-linecap="round"/>
      <text x="30" y="46" text-anchor="middle" font-size="20" font-weight="700" fill="#6b3e1f" font-family="sans-serif">3</text>`,

    peanut: `<g transform="rotate(-25 30 30)"><path d="M22 10c-8 0-10 9-6 14-4 5-2 15 6 15s10-10 6-15c4-5 2-14-6-14Z" fill="#d9a865" stroke="#a87a3e" stroke-width="1.6"/>
      <path d="M18 16h8M18 32h8" stroke="#b88a4e" stroke-width="1.2"/></g>
      <g transform="rotate(20 40 38)"><path d="M40 22c-7 0-9 8-5 12-4 5-2 14 5 14s9-9 5-14c4-4 2-12-5-12Z" fill="#e2b475" stroke="#a87a3e" stroke-width="1.6"/></g>
      <ellipse cx="20" cy="49" rx="5" ry="3.5" fill="#c98d4a"/><ellipse cx="29" cy="52" rx="4" ry="3" fill="#b9793a"/>`,
    chili: `<path d="M8 32h44a22 16 0 0 1-44 0Z" fill="#f5efe2" stroke="#d8cfbd" stroke-width="1.4"/>
      <ellipse cx="30" cy="32" rx="22" ry="6" fill="#b8281e"/>
      <circle cx="22" cy="31" r="1.5" fill="#e8584a"/><circle cx="34" cy="33" r="1.5" fill="#e8584a"/>
      <path d="M40 10q8 4 6 14" stroke="#d23a2e" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M40 10q-2-4 2-6" stroke="#3f8a3c" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    santan: `<path d="M6 30a24 20 0 0 0 48 0Z" fill="#6b3f22"/>
      <path d="M10 30a20 15 0 0 0 40 0Z" fill="#fbf6ea"/>
      <ellipse cx="30" cy="30" rx="24" ry="5" fill="#8a5530"/>
      <ellipse cx="30" cy="30" rx="20" ry="3.6" fill="#fffdf7"/>
      <path d="M14 38q2 4 6 5" stroke="#7a4a28" stroke-width="1.4" fill="none"/>`,
    asam: `<path d="M8 40q4-24 26-28 16-2 18 6-2 8-16 10-12 2-18 14-6 4-10-2Z" fill="#7a4a28" stroke="#5a3418" stroke-width="1.6"/>
      <circle cx="22" cy="32" r="2.5" fill="#a86a3a"/><circle cx="32" cy="24" r="2.5" fill="#a86a3a"/><circle cx="42" cy="20" r="2.5" fill="#a86a3a"/>
      <path d="M34 40a8 8 0 0 0 14 6" fill="#5a3420"/>`,
    ketchup: `<path d="M20 20q0-6 10-6t10 6v28q0 6-10 6t-10-6Z" fill="#d6312a"/>
      <rect x="26" y="5" width="8" height="10" rx="2" fill="#f3f0e8"/>
      <rect x="20" y="28" width="20" height="12" fill="#fff"/>
      <path d="M25 34q5-4 10 0" stroke="#3f8a3c" stroke-width="2" fill="none"/>`,
    mayo: `<path d="M20 20q0-6 10-6t10 6v28q0 6-10 6t-10-6Z" fill="#f8f0c8" stroke="#e2d59e"/>
      <path d="M27 5h6l-1 9h-4Z" fill="#d6312a"/>
      <rect x="20" y="28" width="20" height="12" fill="#3b7fc4"/>
      <circle cx="30" cy="34" r="3" fill="#f8f0c8"/>`,

    cucumber: `<circle cx="22" cy="24" r="13" fill="#3f8a3c"/><circle cx="22" cy="24" r="10" fill="#cfe8a8"/>
      <circle cx="39" cy="38" r="13" fill="#3f8a3c"/><circle cx="39" cy="38" r="10" fill="#d8eeb4"/>
      <g fill="#f5f9e6"><ellipse cx="22" cy="20" rx="1.2" ry="2"/><ellipse cx="18" cy="26" rx="1.2" ry="2"/><ellipse cx="26" cy="26" rx="1.2" ry="2"/>
      <ellipse cx="39" cy="34" rx="1.2" ry="2"/><ellipse cx="35" cy="40" rx="1.2" ry="2"/><ellipse cx="43" cy="40" rx="1.2" ry="2"/></g>`,
    onion: `<path d="M12 40L30 12 48 40Z" fill="#9b4a8a"/>
      <path d="M18 40L30 20 42 40Z" fill="#f2e2ee"/><path d="M23 40L30 28 37 40Z" fill="#b8679f"/>
      <path d="M10 44q20 8 40 0" stroke="#9b4a8a" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    ketupat: `<path d="M30 6L52 30 30 54 8 30Z" fill="#9dbb4a" stroke="#6f8f2c" stroke-width="2"/>
      <path d="M19 18l22 24M41 18L19 42M14 24l22 24M46 24L24 48M24 12l22 24M36 12L14 36" stroke="#cfe08a" stroke-width="2.2"/>
      <path d="M30 6q-2-4 2-6M52 30q5 0 6 4" stroke="#6f8f2c" stroke-width="2" fill="none" stroke-linecap="round"/>`,

    fan: `<g transform="rotate(-12 30 30)"><rect x="12" y="6" width="36" height="32" rx="5" fill="#d9b26a" stroke="#a87e3a" stroke-width="2"/>
      <path d="M12 14h36M12 22h36M12 30h36M20 6v32M28 6v32M36 6v32M44 6v32" stroke="#b88e4a" stroke-width="1.3"/>
      <rect x="27" y="36" width="6" height="20" rx="2.5" fill="#8a5a32"/></g>`,
    brush: `<path d="M40 6L22 40" stroke="#b9cf6a" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M22 40l-6 12M22 40l-2 14M22 40l2 13M22 40l-9 9" stroke="#d6e294" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M44 34c-3 5-3 8 0 9 3-1 3-4 0-9Z" fill="#f2c94c"/><path d="M50 44c-2 3-2 5 0 6 2-1 2-3 0-6Z" fill="#f2c94c"/>`,
    flip: `<path d="M14 26a16 16 0 0 1 30-6" stroke="#e4573a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M46 12l-1 11-10-3Z" fill="#e4573a"/>
      <path d="M46 34a16 16 0 0 1-30 6" stroke="#6b3e1f" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M14 48l1-11 10 3Z" fill="#6b3e1f"/>`,
    soak: `<path d="M10 30h40l-5 22H15Z" fill="#3b7fc4"/><ellipse cx="30" cy="30" rx="20" ry="5" fill="#8fc9e8"/>
      <path d="M20 30L14 6M27 30L25 4M34 30L37 5M41 30L47 8" stroke="#e2c48a" stroke-width="2.5" stroke-linecap="round"/>`,
  };
  ICON.serai = ICON.lemongrass;

  // ---------- 場景元件 ----------
  function enamelBowl(cx, cy, rx, ry) {
    return `<ellipse cx="${cx}" cy="${f(cy + ry * 0.2)}" rx="${f(rx * 1.03)}" ry="${f(ry * 1.04)}" fill="#5a3010" opacity=".18"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#2d5fa0"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx - 5}" ry="${ry - 4}" fill="#fbf8f2"/>
      <ellipse cx="${cx}" cy="${f(cy + ry * 0.1)}" rx="${f(rx * 0.86)}" ry="${f(ry * 0.76)}" fill="#ece5d8"/>
      <path d="M${f(cx - rx * 0.7)} ${f(cy - ry * 0.55)}q${f(rx * 0.3)} ${f(-ry * 0.2)} ${f(rx * 0.6)} ${f(-ry * 0.25)}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
  }

  // 不規則的肉塊外形（中心 0,0，約 36×40），幾種輪替才不會像積木
  const CHUNKS = [
    'M-16 -12Q-8 -22 4 -18Q17 -20 17 -7Q21 2 15 9Q17 19 4 19Q-6 23 -13 16Q-22 11 -17 1Q-21 -7 -16 -12Z',
    'M-13 -18Q0 -21 8 -16Q19 -13 15 -2Q21 9 11 15Q5 23 -7 18Q-19 17 -17 6Q-21 -3 -14 -8Q-18 -15 -13 -18Z',
    'M-17 -9Q-15 -20 -3 -17Q8 -23 15 -13Q22 -4 16 4Q19 16 7 17Q-2 22 -11 17Q-20 14 -16 4Q-20 -3 -17 -9Z',
    'M-11 -17Q2 -22 11 -15Q20 -9 17 1Q18 14 8 17Q-3 23 -12 15Q-19 9 -16 0Q-22 -12 -11 -17Z',
  ];
  // o：{ char 焦痕 0~1, gloss 油亮 0~1, ids [肉, 焦, 油] 給烤爐即時更新用 }
  function meat(color, v, o) {
    o = o || {};
    const id = (i) => (o.ids ? ` id="${o.ids[i]}"` : '');
    const flip = v % 2 ? -1 : 1;
    return `<path${id(0)} d="${CHUNKS[v % CHUNKS.length]}" fill="${color}" stroke="#6b2f0c" stroke-opacity=".45" stroke-width="1.3" stroke-linejoin="round"/>
      <g transform="scale(${flip} 1)">
        <path d="M-15 8Q-4 19 9 14Q16 11 16 3Q10 12 -2 11Q-10 12 -15 8Z" fill="#5a2400" opacity=".22"/>
        <path d="M-11 -2q6 5 13 1M-4 9q6 -4 12 -2M2 -13q-3 6 3 10" fill="none" stroke="#7a3406" stroke-opacity=".35" stroke-width="1.3" stroke-linecap="round"/>
        <g${id(1)} opacity="${f(clamp(o.char || 0, 0, 1))}">
          <path d="M-14 -9q5 -7 12 -5q-2 5 -6 5q-2 4 -6 0Z" fill="#2a0f04"/>
          <path d="M3 3q8 -5 12 0q-1 6 -6 5q-5 3 -6 -5Z" fill="#2a0f04"/>
          <path d="M-12 8q4 -3 7 1q-3 4 -7 -1ZM7 -13q4 0 5 4q-4 1 -5 -4Z" fill="#3d1605"/>
          <path d="M-9 -2l8 -3M-1 14l8 -3" stroke="#3d1605" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g${id(2)} opacity="${f(0.22 + (o.gloss || 0) * 0.55)}" fill="none" stroke="#fff6c8" stroke-linecap="round">
          <path d="M-10 -13q7 -4 14 -1" stroke-width="2.8"/>
          <path d="M-13 -3q1 -3 3 -4M8 -3q4 1 4 4" stroke-width="2"/>
        </g>
      </g>`;
  }

  function piece(x, y, w, h, color, rot, opts) {
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot || 0)}) scale(${f(w / 36)} ${f(h / 34)})">${meat(color, Math.abs(Math.round(x + y + (rot || 0))), opts)}</g>`;
  }

  // 竹籤：尖端朝上，有一點竹節
  function stickPath(tip, end, color, id) {
    return `<path${id ? ` id="${id}"` : ''} d="M-2.4 ${end}V${tip + 10}L0 ${tip}L2.4 ${tip + 10}V${end}Z" fill="${color}" stroke="${mix(color, '#000000', 0.32)}" stroke-width=".8"/>
      <path d="M-2.4 ${end - 20}h4.8M-2.4 ${end - 34}h4.8" stroke="#8a6a3a" stroke-width="1" opacity=".7"/>`;
  }

  // 直立的一支 satay：手柄端在 (0,0)，尖端朝上
  function skewer(pieces, colors, opts) {
    opts = opts || {};
    let s = stickPath(-154, 6, opts.stick || '#e3c48c');
    pieces.forEach((p, i) => {
      const c = Array.isArray(colors) ? colors[i] : colors;
      s += `<g transform="translate(${f(p.off || 0)} ${-122 + i * 34}) rotate(${f(p.rot || 0)}) scale(.98 1.02)">${meat(c, i * 3 + Math.abs(Math.round(p.rot || 0)), opts)}</g>`;
    });
    return s;
  }

  // 藤編托盤
  function plate(cx, cy, rx, ry) {
    const ring = (dx, dy, color, width, dash) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx - dx}" ry="${ry - dy}" fill="none" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
    return `<ellipse cx="${cx}" cy="${f(cy + 10)}" rx="${rx + 4}" ry="${ry + 4}" fill="#3a1e08" opacity=".22"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#8f5a2b"/>
      ${ring(4, 4, '#c48a4c', 7, '7 4')}${ring(11, 10, '#a86f38', 6, '5 5')}${ring(0, 0, '#6b3f1c', 2)}
      <ellipse cx="${cx}" cy="${cy}" rx="${rx - 16}" ry="${ry - 14}" fill="#9c6934"/>`;
  }

  function bananaLeaf(cx, cy, s) {
    let veins = '';
    for (let x = -120; x <= 110; x += 23) veins += `M${x} ${f(5 - (x + 120) * 0.09)}l22 -46M${x} ${f(5 - (x + 120) * 0.09)}l20 48`;
    return `<g transform="translate(${cx} ${cy}) scale(${s}) rotate(-10)">
      <clipPath id="leafClip"><path d="M-152 12Q-90 -92 60 -78Q128 -66 156 -22Q120 70 -10 74Q-112 70 -152 12Z"/></clipPath>
      <path d="M-152 12Q-90 -92 60 -78Q128 -66 156 -22Q120 70 -10 74Q-112 70 -152 12Z" fill="#2f6f2c"/>
      <path clip-path="url(#leafClip)" d="${veins}" fill="none" stroke="#4f9440" stroke-width="2.2"/>
      <path d="M-152 12L156 -22" stroke="#8cbf5e" stroke-width="3.5" stroke-linecap="round"/></g>`;
  }

  window.Art = { f, clamp, mix, grad, hex2rgb, ICON, enamelBowl, meat, stickPath, piece, skewer, plate, bananaLeaf };
})();
