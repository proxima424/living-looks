// Half above the water and half below: a small boat under the moon, and all that
// goes by beneath it without anybody on board knowing.
import { across, at, calm, depth, down, glow, H, lane, lit, moving, n, pace, passing, seeded, stars, svg, times, W } from './kit.js'

const SEA = 318
const MOON = 1372

export function tide() {
  const r = seeded(4471)

  // Each swell repeats every 800 and slides by 800.
  const swell = (y, tall, waves, lead) => {
    let d = `M-800 ${y + 90}`
    for (let x = -800; x <= W + 800; x += 20) {
      const a = (x / 800) * Math.PI * 2
      d += `${x === -800 ? 'V' : `L${x} `}${n(y + tall * (Math.sin(a * waves + lead) + 0.3 * Math.cos(2 * (a * waves + lead)) + 0.3 * Math.sin(a * (waves + 2) + lead * 2)))}`
    }
    return `${d}V${y + 90}Z`
  }

  const whale =
    '<g class="fluke"><path d="M-318 -7C-346 -5 -368 -8 -390 -30C-408 -52 -440 -64 -474 -60C-452 -38 -438 -14 -424 3C-442 20 -458 42 -464 64C-430 62 -400 46 -386 28C-366 16 -345 15 -318 16Z" fill="#1d5876"/><path d="M-390 -30C-408 -52 -440 -64 -474 -60" stroke="#7fd6e8" stroke-opacity=".6" stroke-width="2.4" fill="none"/></g>' +
    '<path d="M60 44C40 92 6 128 -44 146C-42 118 -20 78 14 42Z" fill="#123f5a"/>' +
    '<path d="M384 6C374 -42 322 -74 232 -86C110 -100 -30 -86 -150 -47C-220 -25 -280 -10 -332 -8V16C-270 26 -190 48 -110 68C10 98 180 102 280 76C344 58 388 40 384 6Z" fill="url(#hide)"/>' +
    '<path d="M383 16C306 30 206 24 122 36C66 44 24 64 -40 84C70 106 190 100 280 76C344 58 384 42 383 16Z" fill="#6f9fb2" opacity=".72"/>' +
    `<path d="${times(9, i => `M${n(372 - i * 7)} ${n(24 + i * 6)}C${n(280 - i * 14)} ${n(38 + i * 6)} ${n(170 - i * 16)} ${n(36 + i * 6.4)} ${n(70 - i * 12)} ${n(56 + i * 4.4)}`)}" stroke="#2c6880" stroke-opacity=".6" stroke-width="1.8" fill="none"/>` +
    '<path d="M-96 -63C-108 -84 -124 -90 -142 -88C-134 -74 -134 -62 -138 -51Z" fill="#1d5876"/>' +
    '<path d="M384 6C374 -42 322 -74 232 -86C110 -100 -30 -86 -150 -47C-220 -25 -280 -10 -332 -8" stroke="#9beaf6" stroke-opacity=".75" stroke-width="2.6" fill="none"/>' +
    `<g fill="#bfeaf2" opacity=".5">${times(15, i => `<circle cx="${n(200 + r(0, 168))}" cy="${n(-56 + i * 2 + r(-8, 14))}" r="${n(r(1.4, 3.4))}"/>`)}</g>` +
    '<path d="M383 14C330 28 296 20 262 38" stroke="#0d3047" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="250" cy="20" r="7" fill="#07202f"/><circle cx="252" cy="18" r="2.2" fill="#d8fbff"/><path d="M238 25C244 31 256 32 263 26" stroke="#0d3047" stroke-width="2.4" fill="none"/>' +
    '<g class="oar"><path d="M176 48C168 104 118 176 34 212C26 186 50 120 108 52Z" fill="#246a89"/><path d="M176 48C168 104 118 176 34 212" stroke="#9beaf6" stroke-opacity=".5" stroke-width="2" fill="none"/></g>'

  const jelly = (x, y, s, color, pale, i) =>
    at(x, y, moving('rise', 17 + i * 2, i * 5, `<ellipse cy="26" rx="120" ry="130" fill="url(#j-${color})"/>` +
      `<g class="trail" ${pace(4 + (i % 3) * 0.6, i)}><path d="M-30 6C-42 50 -18 84 -34 138M-16 8C-26 60 -2 100 -14 172M0 8C8 60 -8 110 4 190M16 8C28 56 6 96 18 162M30 6C44 48 22 88 36 130" stroke="${pale}" stroke-opacity=".6" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-9 6C-22 40 2 60 -10 104C4 88 6 70 0 50C10 70 16 84 8 108C22 80 6 44 10 6Z" fill="${pale}" opacity=".45"/></g>` +
      `<g class="pulse" ${pace(3.2 + (i % 3) * 0.5, i * 1.3)}><path d="M-46 8C-52 -50 -26 -70 0 -70C26 -70 52 -50 46 8C38 2 32 2 26 10C18 2 10 2 4 10H-4C-10 2 -18 2 -26 10C-32 2 -38 2 -46 8Z" fill="url(#bell-${color})"/><path d="M-22 -4C-26 -36 -12 -50 0 -50C12 -50 26 -36 22 -4C12 -12 -12 -12 -22 -4Z" fill="${pale}" opacity=".5"/><path d="M-36 -26C-32 -48 -20 -58 -8 -61" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round" fill="none"/></g>`), s)

  const school = (count, wide, tall, s, color) => {
    let d = ''
    for (let i = 0; i < count; i += 1) {
      const a = r(0, 6.28)
      const far = Math.sqrt(r(0, 1))
      const x = Math.round(wide * far * Math.cos(a))
      const y = Math.round(tall * far * Math.sin(a))
      const k = s * r(0.75, 1.2)
      d += `M${x} ${y}q${n(-7 * k)} ${n(-5 * k)} ${n(-15 * k)} 0l${n(-6 * k)} ${n(-4 * k)}v${n(8 * k)}l${n(6 * k)} ${n(-4 * k)}q${n(8 * k)} ${n(5 * k)} ${n(15 * k)} 0z`
    }
    return `<path d="${d}" fill="${color}"/>`
  }
  const kelp = (x, base, tall, fill, i) => {
    const bend = t => 16 * Math.sin(t * 5 + i)
    let stem = `M${x} ${base}`
    let leaves = ''
    const steps = Math.round(tall / 30)
    for (let k = 1; k <= steps; k += 1) {
      const t = k / steps
      const px = x + bend(t)
      const py = base - tall * t
      stem += `L${n(px)} ${n(py)}`
      const side = k % 2 ? 1 : -1
      const long = 46 * (1 - t * 0.45)
      leaves += `M${n(px)} ${n(py)}q${n(side * long * 0.5)} ${n(-long * 0.55)} ${n(side * long)} ${n(-long * 0.5)}q${n(-side * long * 0.35)} ${n(long * 0.6)} ${n(-side * long)} ${n(long * 0.5)}z`
    }
    return `<g class="weed" style="transform-origin:${x}px ${base}px;animation-duration:${n(6 + (i % 4))}s;animation-delay:-${n(i * 1.3)}s"><path d="${stem}" stroke="${fill}" stroke-width="5" fill="none"/><path d="${leaves}" fill="${fill}"/></g>`
  }
  const coral = (x, y, size, color, wide) => {
    const grow = (px, py, angle, long, thick) => {
      if (long < size * 0.13) {
        return ''
      }
      const nx = px + long * Math.cos(angle)
      const ny = py + long * Math.sin(angle)
      return `<path d="M${n(px)} ${n(py)}L${n(nx)} ${n(ny)}" stroke-width="${n(thick)}"/>` + grow(nx, ny, angle - r(0.25, 0.6), long * r(0.66, 0.8), thick * 0.72) + grow(nx, ny, angle + r(0.25, 0.6), long * r(0.62, 0.8), thick * 0.72)
    }
    return `<g stroke="${color}" stroke-linecap="round">${grow(x, y, -1.57, size * 0.42, wide)}</g>`
  }
  const bubbles = (x, y, i) => times(5, k => at(x + r(-12, 12), y, `<g class="bubble" ${pace(9 + k, k * 2.1 + i)}><circle r="${n(r(2.5, 7))}" fill="#bff6ff" fill-opacity=".14" stroke="#cdf8ff" stroke-opacity=".7" stroke-width="1.3"/></g>`))

  const diver =
    '<path d="M150 -4L560 -86V112Z" fill="url(#lampray)"/><path d="M-150 -26V26M-162 -20C-150 -8 -150 8 -162 20" stroke="#8b4a22" stroke-width="6" stroke-linecap="round"/><g class="screw"><path d="M-160 -26C-150 -14 -150 14 -160 26C-170 14 -170 -14 -160 -26Z" fill="#ffcf7a"/></g>' +
    '<path d="M-146 0C-120 -40 -70 -54 0 -54C80 -54 142 -36 154 0C142 36 80 54 0 54C-70 54 -120 40 -146 0Z" fill="url(#brass)"/><path d="M-30 -52L-22 -84H34L44 -51Z" fill="#c9702f"/><path d="M8 -84V-108H26" stroke="#c9702f" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M-146 0L-176 -34H-128L-104 -28ZM-146 0L-176 34H-128L-104 28Z" fill="#a9561f"/>' +
    '<path d="M-70 -48V48M74 -48V48" stroke="#8b4a22" stroke-width="3"/><path d="M-120 -24C-80 -42 60 -46 126 -24" stroke="#ffe2a8" stroke-opacity=".8" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    [-36, 4, 44].map(x => `<circle cx="${x}" r="16" fill="#8b4a22"/><circle cx="${x}" r="11" fill="#fff0b3"/><path d="M${x - 6} 4a8 8 0 0 1 9 -9" stroke="#fff" stroke-width="2.6" fill="none"/>`).join('') +
    '<path d="M110 -31C134 -24 148 -12 150 0C148 12 134 24 110 31C102 14 102 -14 110 -31Z" fill="#bdf3f5"/><circle cx="126" cy="2" r="7" fill="#33505c"/><circle cx="152" cy="22" r="7" fill="#fff6d0"/>'

  const turtle =
    '<g class="oar"><path d="M34 6C40 40 20 72 -10 84C-14 60 -4 26 12 4Z" fill="#4c9c86"/></g><path d="M-54 6C-74 12 -84 26 -86 38C-70 38 -54 26 -44 14Z" fill="#3b8674"/><path d="M58 -6C70 -22 96 -20 100 -6C102 6 84 12 62 6Z" fill="#6fc2a2"/><circle cx="86" cy="-8" r="2.8" fill="#0a2a2c"/>' +
    '<path d="M-60 8C-50 -34 40 -46 64 -4C52 14 -30 22 -60 8Z" fill="#2f6f5c"/><path d="M-60 8C-50 -34 40 -46 64 -4" stroke="#a8f0cc" stroke-opacity=".8" stroke-width="2.4" fill="none"/><path d="M-30 -14L-14 -28L6 -14L-6 4H-26ZM12 -14L24 -28L46 -16L38 0H16Z" fill="#5fae86" opacity=".8"/>'

  const wreck =
    '<path d="M-190 60C-170 10 -150 -30 -160 -70L-120 -58L150 -6L196 -40C200 10 180 50 150 70Z" fill="#0a2536"/><path d="M-160 -70L-120 -58L150 -6L196 -40" stroke="#4fa3b5" stroke-opacity=".5" stroke-width="2.4" fill="none"/>' +
    '<path d="M-70 -48L-36 -236L-28 -234L-54 -44ZM50 -22L74 -168L81 -166L64 -18Z" fill="#0a2536"/><path d="M-88 -170L22 -146L-6 -112C-34 -128 -62 -130 -84 -128Z" fill="#17455a" opacity=".8"/><path d="M-36 -236L-160 -70M-28 -234L150 -6M74 -168L196 -40" stroke="#0a2536" stroke-width="2"/>' +
    [-110, -58, -6, 46, 98].map((x, i) => `<circle class="twinkle" cx="${x}" cy="${n(-14 + i * 10)}" r="8" fill="#6ff5d8" ${pace(5 + i, i * 2)}/>`).join('')

  const octopus = `<g class="pulse" style="animation-duration:5s"><path d="M-34 10C-52 -30 -34 -72 0 -72C34 -72 52 -30 34 10Z" fill="#d9577a"/><circle cx="-13" cy="-18" r="8" fill="#ffe9d6"/><circle cx="13" cy="-18" r="8" fill="#ffe9d6"/><circle cx="-11" cy="-17" r="3.6" fill="#2a1030"/><circle cx="15" cy="-17" r="3.6" fill="#2a1030"/><path d="M-20 -54C-14 -60 -6 -62 0 -62" stroke="#ffb3c0" stroke-width="4" stroke-linecap="round" fill="none"/></g><g class="trail" style="animation-duration:3.6s"><path d="M-28 4C-40 30 -70 26 -78 44M-16 8C-22 38 -46 40 -46 58M-4 9C-4 36 -16 44 -10 62M10 9C14 36 28 40 24 60M22 6C34 34 56 30 60 52M30 0C48 18 74 10 86 30" stroke="#d9577a" stroke-width="10" stroke-linecap="round" fill="none"/></g>`
  const angler =
    '<path d="M30 -30C20 -78 64 -92 82 -62" stroke="#3f7f8d" stroke-width="3" fill="none"/><circle cx="84" cy="-56" r="70" fill="url(#lure)"/><circle class="breathe" cx="84" cy="-56" r="8" fill="#e9fff0" style="animation-duration:3s"/>' +
    '<path d="M-66 0C-50 -40 10 -54 60 -18L34 2L66 30C20 56 -44 42 -66 0Z" fill="#123848"/><path d="M-60 0L-96 -26C-92 -8 -92 8 -96 26Z" fill="#123848"/><path d="M60 -18L52 -6L47 -13L42 -2L36 -8L34 2L42 0L45 12L52 8L56 20L66 30" fill="#e9fff0"/><circle cx="26" cy="-18" r="7" fill="#e9fff0"/><circle cx="28" cy="-17" r="3" fill="#06141c"/>'
  const boat =
    '<path d="M-2 -8C-6 -76 -2 -134 6 -172C-26 -114 -58 -58 -74 -18Z" fill="#f3ead8"/><path d="M10 -10C18 -52 14 -106 8 -152C36 -108 58 -64 66 -20Z" fill="#cfd9e2"/><path d="M4 -178V-4" stroke="#6b4630" stroke-width="4"/><path d="M6 -178l22 7l-22 8z" fill="#e5644d"/>' +
    '<path d="M-92 -6C-44 4 44 4 96 -12C84 22 56 36 18 36H-40C-68 36 -86 18 -92 -6Z" fill="#7a3b2a"/><path d="M-90 0C-44 10 44 10 92 -5" stroke="#f3ead8" stroke-width="4" fill="none"/><circle cx="74" cy="-26" r="60" fill="url(#lure2)"/><path d="M74 -10V-28" stroke="#6b4630" stroke-width="3"/><circle cx="74" cy="-30" r="5" fill="#ffe2a0"/>' +
    '<path d="M-42 -8C-44 -30 -26 -30 -24 -8Z" fill="#234a68"/><circle cx="-33" cy="-32" r="7" fill="#e0a87e"/><path d="M-42 -34C-42 -44 -24 -44 -24 -34Z" fill="#e5644d"/><path d="M-26 -22L-6 -30" stroke="#234a68" stroke-width="4"/>'

  const plankton = times(44, i => `<circle class="twinkle" cx="${n(r(0, W))}" cy="${n(r(SEA + 60, 980))}" r="${n(r(1, 2.6))}" fill="${['#7ff5e4', '#9fe0ff', '#ffb8dc'][i % 3]}" ${pace(r(3.4, 8), r(0, 8))}/>`)

  return svg({
    vars: [['star', '#dcecff']],
    css:
      '@keyframes wave{to{transform:translateX(-800px)}}.wave{animation:wave 40s linear infinite}' +
      '@keyframes evaw{from{transform:translateX(-800px)}to{transform:translateX(0)}}.evaw{animation:evaw 60s linear infinite}' +
      '@keyframes fluke{from{transform:rotate(-7deg) scaleY(.8)}to{transform:rotate(8deg) scaleY(1.12)}}.fluke{transform-origin:-310px 4px;animation:fluke 4.6s ease-in-out infinite alternate}' +
      '@keyframes oar{from{transform:rotate(-16deg)}to{transform:rotate(20deg)}}.oar{transform-origin:20px 20px;animation:oar 4.6s ease-in-out infinite alternate}' +
      '@keyframes pulse{0%,100%{transform:scale(1.06,.9)}45%{transform:scale(.86,1.08)}}.pulse{animation:pulse 3.6s ease-in-out infinite}' +
      '@keyframes trail{from{transform:skewX(-6deg) scaleY(.94)}to{transform:skewX(7deg) scaleY(1.05)}}.trail{animation:trail 4s ease-in-out infinite alternate}' +
      '@keyframes rise{from{transform:translate(-14px,46px)}to{transform:translate(16px,-46px)}}.rise{animation:rise 18s ease-in-out infinite alternate}' +
      '@keyframes weed{from{transform:skewX(-5deg)}to{transform:skewX(6deg)}}.weed{animation:weed 7s ease-in-out infinite alternate}' +
      '@keyframes bubble{0%{transform:translate(0,0) scale(.5);opacity:0}8%{opacity:.9}50%{transform:translate(12px,-260px) scale(.9)}94%{opacity:.8}100%{transform:translate(-6px,-540px) scale(1.3);opacity:0}}.bubble{animation:bubble 10s linear infinite}' +
      '@keyframes shaft{from{opacity:.25;transform:translateX(-26px)}to{opacity:.95;transform:translateX(26px)}}.shaft{animation:shaft 11s ease-in-out infinite alternate}' +
      '@keyframes beamturn{0%{transform:scaleX(1);opacity:.85}25%{transform:scaleX(0);opacity:1}50%{transform:scaleX(-.4);opacity:.85}75%{transform:scaleX(0);opacity:1}100%{transform:scaleX(1);opacity:.85}}.beamturn{animation:beamturn 14s ease-in-out infinite}' +
      '@keyframes screw{from{transform:scaleY(1)}to{transform:scaleY(-1)}}.screw{animation:screw .7s linear infinite alternate}' +
      '@keyframes scuttle{0%,12%{transform:translateX(-60px)}44%,58%{transform:translateX(40px)}90%,100%{transform:translateX(110px)}}.scuttle{animation:scuttle 24s ease-in-out infinite alternate}' +
      '@keyframes star{0%{transform:translate(0,0);opacity:0}2%{opacity:1}8%{transform:translate(-420px,150px);opacity:0}100%{transform:translate(-420px,150px);opacity:0}}.star{opacity:0;animation:star 23s linear infinite}' +
      passing('whale', -560, 2160, -40, 96) +
      passing('diver', 1900, -700, 20, 92),
    defs:
      depth('sky', 0, SEA, [0, '#050a1c'], [0.5, '#122a52'], [0.85, '#2f6286'], [1, '#6fa5ad']) +
      depth('water', SEA, H, [0, '#2f9aa6'], [0.07, '#18708c'], [0.26, '#0e4468'], [0.6, '#08254a'], [1, '#050f2a']) +
      depth('far', 640, 980, [0, '#0f4364'], [1, '#0a2748']) +
      depth('mid', 760, H, [0, '#0a2f4c'], [1, '#071a36']) +
      depth('bed', 880, H, [0, '#0b2c40'], [1, '#040d20']) +
      depth('hide', -100, 100, [0, '#4690ad'], [0.4, '#22607f'], [1, '#143f5b']) +
      depth('brass', -54, 54, [0, '#ffb85c'], [0.5, '#e08436'], [1, '#93481d']) +
      depth('shaft', SEA, 860, [0, '#bff8ef', 0], [0.08, '#bff8ef', 0.2], [0.5, '#7fdce6', 0.07], [1, '#7fdce6', 0]) +
      glow('halo', [0, '#f6f0d8', 0.7], [0.16, '#d9e6e4', 0.26], [0.5, '#9fc6d8', 0.09], [1, '#9fc6d8', 0]) +
      lit('orb', 0.36, 0.32, [0, '#fffdf0'], [0.7, '#ece9d2'], [1, '#b9c6c6']) +
      glow('pool', [0, '#c8fff4', 0.4], [0.5, '#7fdce6', 0.12], [1, '#7fdce6', 0]) +
      glow('lure', [0, '#b8ffd9', 0.6], [0.4, '#6ff5c8', 0.16], [1, '#6ff5c8', 0]) +
      glow('lure2', [0, '#ffd488', 0.6], [0.4, '#ffb85c', 0.16], [1, '#ffb85c', 0]) +
      across('lampray', [0, '#fff1b8', 0.55], [0.5, '#ffe08a', 0.16], [1, '#ffe08a', 0]) +
      across('sweep', [0, '#ffe9a8', 0.75], [0.5, '#ffe9a8', 0.2], [1, '#ffe9a8', 0]) +
      across('tail', [0, '#fff'], [1, '#fff', 0]) +
      [['pink', '#ff6fb3', '#7d3fd0'], ['aqua', '#5ff0e0', '#2f78d8'], ['gold', '#ffb36b', '#d8488a']].map(([k, a, b]) => glow(`j-${k}`, [0, a, 0.34], [0.5, a, 0.08], [1, a, 0]) + down(`bell-${k}`, [0, a, 0.95], [1, b, 0.55])).join(''),
    body:
      `<rect width="${W}" height="${SEA + 40}" fill="url(#sky)"/>` +
      stars(r, 110, SEA - 20) +
      at(980, 40, moving('star', 23, 6, '<path d="M0 0L120 -43" stroke="url(#tail)" stroke-width="2.4" stroke-linecap="round"/>')) +
      at(MOON, 128, '<circle class="breathe" r="330" fill="url(#halo)"/><circle r="62" fill="url(#orb)"/><g fill="#b7c0b6" opacity=".55"><circle cx="-20" cy="-16" r="13"/><circle cx="14" cy="-26" r="7"/><circle cx="20" cy="10" r="16"/><circle cx="-16" cy="24" r="8"/><circle cx="-36" cy="8" r="6"/></g>') +
      `<g class="drift" style="animation-duration:70s" fill="#a9c8d6"><path d="M1130 196h210a13 13 0 0 1 0 26h-60a10 10 0 0 0 0 20h30a10 10 0 0 1 0 20h-190a10 10 0 0 1 0 -20h26a10 10 0 0 0 0 -20h-16a13 13 0 0 1 0 -26z" opacity=".34"/><path d="M430 120h190a11 11 0 0 1 0 22h-46a9 9 0 0 0 0 18h70a9 9 0 0 1 0 18h-250a9 9 0 0 1 0 -18h60a9 9 0 0 0 0 -18h-24a11 11 0 0 1 0 -22z" opacity=".2"/></g>` +
      `<path d="M480 ${SEA + 10}C600 268 660 292 760 280C860 262 960 300 1060 ${SEA + 10}Z" fill="#3a6f88" opacity=".6"/>` +
      // The light on its rock.
      `<path d="M-20 ${SEA + 40}V262C20 246 40 256 70 236C110 226 150 230 178 246C210 252 230 276 262 288C290 300 310 ${SEA} 330 ${SEA + 40}Z" fill="#12283c"/><path d="M-20 262C20 246 40 256 70 236C110 226 150 230 178 246C210 252 230 276 262 288C290 300 310 ${SEA} 330 ${SEA + 10}" stroke="#7fb6c6" stroke-opacity=".6" stroke-width="2" fill="none"/>` +
      '<path d="M196 262v-26l18 -14l18 14v26z" fill="#1c3a52"/><path d="M208 240h11v11h-11z" fill="#ffd488"/>' +
      at(126, 92, `<g class="beamturn"><path d="M0 -4L760 -74V74L0 4Z" fill="url(#sweep)"/></g><circle r="80" fill="url(#lure2)"/>`) +
      '<path d="M102 236L111 112H141L150 236Z" fill="#f0e6d4"/><path d="M126 112H141L150 236H132Z" fill="#c3c0c0"/><path d="M108.400 148L105.600 186H146.400L143.600 148Z" fill="#e5644d"/><path d="M103.200 218L102 236H150L148.800 218Z" fill="#e5644d"/><path d="M104 112H148V106H104ZM112 106V80H140V106ZM108 80L126 62L144 80Z" fill="#12283c"/><path d="M116 84H136V102H116Z" fill="#fff2c0"/>'.replace(/\.(\d)00\b/g, '.$1') +
      // The surface, from behind.
      `<g class="evaw"><path d="${swell(SEA + 2, 5, 5, 1)}" fill="#4f9fae"/></g>` +
      times(26, i => `<path class="glint" d="M${n(MOON - 40 + r(-70, 70))} ${n(SEA + 1 + (i % 5) * 4)}h${n(r(30, 90))}" stroke="#fff7d8" stroke-width="2.4" stroke-linecap="round" ${pace(r(2.6, 5), r(0, 5))}/>`) +
      at(1086, SEA + 2, moving('bob', 5, 0, moving('rock', 6, 1, boat)), 0.8) +
      `<g class="wave"><path d="${swell(SEA + 16, 7, 4, 0)}" fill="url(#water)"/></g>` +
      // Under it.
      `<rect y="${SEA + 44}" width="${W}" height="${H - SEA}" fill="url(#water)"/><g class="wave"><path d="${swell(SEA + 16, 7, 4, 0).replace(/^M-800 \d+V/, 'M-800 ').replace(/V\d+Z$/, '')}" fill="none" stroke="#c9fff4" stroke-opacity=".8" stroke-width="2.4"/></g>` +
      `<ellipse cx="${MOON - 60}" cy="${SEA + 40}" rx="520" ry="210" fill="url(#pool)"/>` +
      [[1010, 60, -300], [1130, 100, -250], [1270, 70, -200], [1370, 120, -130], [1500, 60, -60], [880, 40, -330], [420, 60, -160], [250, 40, -130]].map(([x, w, lean], i) => `<g class="shaft" opacity=".7" fill="url(#shaft)" ${pace(9 + i, i * 3)}>${[0, 0.16, 0.32].map(k => `<path d="M${n(x + w * k)} ${SEA + 24}h${n(w * (1 - 2 * k))}L${n(x + lean + w * (3 - 4 * k))} 860H${n(x + lean - w * (1 - 4 * k))}Z"/>`).join('')}</g>`).join('') +
      `<path d="M-20 ${H}V700C80 660 140 700 230 744C360 800 480 830 640 846C820 856 960 850 1090 800C1220 740 1320 690 1420 676C1500 668 1560 640 ${W + 20} 620V${H}Z" fill="url(#far)"/>` +
      lane(470, 'west', 120, 30, [[300, school(34, 120, 40, 0.7, '#5fb4c4')], [1500, school(26, 90, 34, 0.6, '#5fb4c4')]]) +
      at(0, 590, moving('whale', 130, 52, moving('bob', 9, 0, at(-330, 120, whale, 0.4) + at(0, 0, whale, 1.02)))) +
      lane(700, 'east', 84, 20, [[500, school(30, 110, 44, 1.1, '#8fe0d8')], [1750, school(24, 80, 40, 1, '#ffd08a')]]) +
      at(1330, 540, moving('rise', 21, 4, moving('drift', 44, 9, turtle)), 0.95) +
      `<path d="M-20 ${H}V800C60 790 150 820 250 868C420 920 620 930 820 926C1000 924 1130 900 1260 850C1380 806 1500 800 ${W + 20} 780V${H}Z" fill="url(#mid)"/>` +
      at(1330, 846, `<g transform="rotate(-9)">${wreck}</g>`, 0.9) +
      jelly(96, 520, 1.05, 'pink', '#ffd0ea', 0) + jelly(268, 640, 0.72, 'aqua', '#d0fff8', 1) + jelly(1524, 470, 0.86, 'gold', '#ffe6cc', 2) + jelly(400, 470, 0.42, 'pink', '#ffd0ea', 3) + jelly(1210, 660, 0.5, 'aqua', '#d0fff8', 4) + jelly(188, 408, 0.4, 'gold', '#ffe6cc', 5) +
      at(0, 806, moving('diver', 100, 66, `<g transform="scale(-.78 .78)">${moving('bob', 5, 0, diver)}</g>`)) +
      `<path d="M-20 ${H + 20}V920C80 900 200 916 330 944C560 976 800 972 1010 958C1200 940 1380 900 ${W + 20} 896V${H + 20}Z" fill="url(#bed)"/><path d="M-20 920C80 900 200 916 330 944C560 976 800 972 1010 958C1200 940 1380 900 ${W + 20} 896" stroke="#3f9bb0" stroke-opacity=".5" stroke-width="2" fill="none"/>` +
      coral(300, 952, 96, '#ff7a8c', 11) + coral(430, 968, 60, '#ffb36b', 8) + coral(1150, 958, 76, '#c97af0', 9) + coral(1300, 934, 54, '#ff7a8c', 7) + coral(1040, 966, 44, '#5fe0d0', 6) +
      at(1450, 884, octopus, 0.82) +
      at(560, 916, moving('drift', 38, 12, moving('bob', 4, 1, angler)), 0.66) +
      at(700, 966, `<g class="scuttle"><g class="rock" style="animation-duration:.8s"><path d="M-20 0C-18 -18 18 -18 20 0C10 8 -10 8 -20 0Z" fill="#ff7a5c"/><path d="M-18 2l-12 8M-12 5l-8 9M18 2l12 8M12 5l8 9M-18 -6l-14 -8M18 -6l14 -8" stroke="#ff7a5c" stroke-width="3.4" stroke-linecap="round"/><path d="M-32 -14l-8 -8l10 -2zM32 -14l8 -8l-10 -2z" fill="#ff7a5c"/><path d="M-6 -12v-8M6 -12v-8" stroke="#ff7a5c" stroke-width="2.6"/><circle cx="-6" cy="-21" r="3" fill="#fff"/><circle cx="6" cy="-21" r="3" fill="#fff"/></g></g>`) +
      [[40, 1010, 470, '#14616a'], [92, 1014, 330, '#1c7d78'], [150, 1016, 410, '#0f4f5e'], [214, 1010, 230, '#1c7d78'], [1392, 1016, 200, '#14616a'], [1540, 1010, 420, '#1c7d78'], [1584, 1014, 520, '#0f4f5e'], [1500, 1016, 260, '#14616a']].map(([x, y, tall, c], i) => kelp(x, y, tall, c, i)).join('') +
      bubbles(352, 930, 0) + bubbles(1230, 940, 3) + bubbles(1420, 830, 6) +
      plankton +
      calm('#050f2a', 0.42),
  })
}
