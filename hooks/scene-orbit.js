// Off the shore of a big ringed planet, with company.
import { across, at, calm, depth, down, glow, H, lane, lit, moving, n, pace, passing, seeded, STRETCH, svg, W } from './kit.js'

export function orbit() {
  const r = seeded(77003)

  // Stars are the round ends of strokes with no length: three paths, however many.
  const field = (count, size, seconds, offset) => {
    const dots = ['', '', '']
    for (let i = 0; i < count; i += 1) {
      dots[i % 3] += `M${n(r(0, STRETCH))} ${n(r(0, 900))}h.01`
    }
    const one = dots
      .map((d, i) => `<path d="${d}" stroke="${['#fff', '#cfd8ff', '#ffe4c9'][i]}" stroke-width="${n(size * (0.9 + i * 0.5))}" opacity="${[0.9, 0.7, 0.45][i]}"/>`)
      .join('')
    return `<g fill="none" stroke-linecap="round">${moving('west', seconds, offset, one + at(STRETCH, 0, one))}</g>`
  }
  const rock = (size, color, shade) => {
    const sides = 9
    const points = Array.from({ length: sides }, (_, i) => {
      const a = (i / sides) * Math.PI * 2
      const d = size * r(0.72, 1.08)
      return `${n(d * Math.cos(a))} ${n(d * Math.sin(a))}`
    })
    return `<g class="spin" ${pace(r(14, 40), r(0, 40))}><path d="M${points.join('L')}Z" fill="${color}"/><circle cx="${n(-size * 0.2)}" cy="${n(-size * 0.25)}" r="${n(size * 0.24)}" fill="${shade}"/><circle cx="${n(size * 0.32)}" cy="${n(size * 0.2)}" r="${n(size * 0.15)}" fill="${shade}"/></g>`
  }
  const belt = (count, low, high, seconds, offset) =>
    lane(0, 'west', seconds, offset, Array.from({ length: count }, (_, i) => [(2400 / count) * i + r(0, 90), at(0, r(low, high), rock(r(6, 20), ['#6b5b8f', '#7f6a9c', '#574a7c'][i % 3], '#43386a'))]))

  // The planet's clouds are bands that repeat every 1200 and slide by 1200.
  const band = (y, tall, color, lead) => {
    let top = ''
    let foot = ''
    for (let x = -340; x <= 1560; x += 40) {
      const a = (x / 1200) * Math.PI * 2
      top += `${x === -340 ? 'M' : 'L'}${x} ${n(y + 6 * Math.sin(a * 3 + lead) + 3 * Math.sin(a * 7 + lead))}`
      foot = `L${x} ${n(y + tall + 7 * Math.sin(a * 2 + lead * 2) + 3 * Math.sin(a * 8))}${foot}`
    }
    return `<path d="${top}${foot}Z" fill="${color}"/>`
  }
  const PX = 1404
  const PY = 836
  const ring = (rx, ry, wide, color, alpha, front) =>
    `<path d="M${-rx} 0A${rx} ${ry} 0 0 ${front ? 0 : 1} ${rx} 0" fill="none" stroke="${color}" stroke-width="${wide}" stroke-opacity="${alpha}"/>`
  const rings = front =>
    `<g transform="translate(${PX} ${PY}) rotate(-17)">${[[600, 104, 4, '#a78bff', 0.7], [582, 100, 9, '#6f5cc0', 0.45], [558, 96, 22, '#ffcf9e', 0.72], [532, 91, 12, '#e8a87a', 0.62], [512, 87, 5, '#fff0d8', 0.8], [488, 82, 16, '#c7855f', 0.7], [466, 77, 7, '#8f5a78', 0.6], [444, 72, 18, '#ffe3bd', 0.56], [420, 67, 6, '#a78bff', 0.5]].map(one => ring(...one, front)).join('')}</g>`

  // Two half-turns a quarter apart make a path round the planet.
  const satellite = (rx, ry, seconds, offset, inner) =>
    `<g transform="translate(${PX} ${PY}) rotate(-17)"><g class="swayx" style="--reach:${rx}px;animation-duration:${seconds}s;animation-delay:-${offset}s"><g class="swayy" style="--reach:${ry}px;animation-duration:${seconds}s;animation-delay:-${n(offset + seconds / 2)}s">${inner}</g></g></g>`

  const astronaut =
    '<path d="M-34 6H34V-44C34 -56 -34 -56 -34 -44Z" fill="#aab4d6"/>' +
    '<path d="M-22 40L-30 86C-31 96 -12 97 -10 88L-2 52L6 88C9 97 27 95 26 86L20 40Z" fill="#e8ecfb"/><path d="M-31 82H-9V94H-31ZM5 82H27V94H5Z" fill="#ff8a5c"/>' +
    '<path d="M-24 -20C-28 10 -26 34 -22 44H20C26 34 26 8 22 -20Z" fill="#f4f6ff"/><path d="M-22 -14C-42 -8 -58 6 -62 24L-48 30C-44 18 -34 10 -22 8Z" fill="#e8ecfb"/>' +
    '<g class="hail"><path d="M20 -14C40 -18 54 -34 60 -56L74 -50C68 -24 50 0 22 8Z" fill="#e8ecfb"/><circle cx="67" cy="-57" r="9" fill="#ff8a5c"/></g><circle cx="-56" cy="30" r="9" fill="#ff8a5c"/>' +
    '<rect x="-13" y="2" width="27" height="17" rx="3" fill="#c3cbea"/><circle cx="-6" cy="10" r="3" fill="#ff5d73"/><circle cx="3" cy="10" r="3" fill="#5fe0c8"/>' +
    '<circle cy="-46" r="32" fill="#f4f6ff"/><path d="M-23 -48C-23 -66 23 -66 23 -48C23 -28 -23 -28 -23 -48Z" fill="#1a1c44"/><path d="M-15 -52C-14 -60 -4 -62 4 -61" stroke="#8fd8ff" stroke-width="4" stroke-linecap="round" fill="none"/>'
  const rocket =
    '<g class="flame"><path d="M-46 -13C-84 -10 -112 -4 -134 0C-112 4 -84 10 -46 13Z" fill="#ff7a3d"/><path d="M-46 -7C-70 -5 -86 -2 -98 0C-86 2 -70 5 -46 7Z" fill="#ffe08a"/></g><path d="M-220 -2H-90V2H-220Z" fill="url(#trail)"/>' +
    '<path d="M-46 -17H34C62 -15 82 -7 92 0C82 7 62 15 34 17H-46Z" fill="#f0f2ff"/><path d="M50 -14C70 -10 84 -5 92 0C84 5 70 10 50 14Z" fill="#ff5d73"/><path d="M-46 -17L-64 -38H-36L-14 -17ZM-46 17L-64 38H-36L-14 17Z" fill="#ff5d73"/><circle cx="22" r="8.5" fill="#1a1c44"/><circle cx="22" r="8.5" fill="none" stroke="#9aa6d8" stroke-width="3"/><path d="M-30 -17V17" stroke="#c3cbea" stroke-width="5"/>'
  const saucer =
    '<path d="M-26 12L-58 128H58L26 12Z" fill="url(#ray)"/><path d="M-26 -8C-24 -36 24 -36 26 -8Z" fill="#8ff0e0" opacity=".85"/><circle cy="-15" r="8" fill="#5bd06c"/><circle cx="-3" cy="-17" r="1.8" fill="#0c1030"/><circle cx="3" cy="-17" r="1.8" fill="#0c1030"/><path d="M-62 2C-46 -14 46 -14 62 2C46 17 -46 17 -62 2Z" fill="#a9b3da"/><path d="M-62 2C-46 17 46 17 62 2C46 9 -46 9 -62 2Z" fill="#6c76a8"/>' +
    [-38, -13, 13, 38].map((x, i) => `<circle class="twinkle" cx="${x}" cy="3" r="3.6" fill="#ffd45c" ${pace(1.2, i * 0.3)}/>`).join('')
  // A wheel you could live in, turning for its own gravity.
  const station =
    `<g transform="rotate(-18) scale(1 .46)"><g class="spin" style="animation-duration:46s"><g fill="none"><circle r="150" stroke="#8e98c4" stroke-width="44"/><circle r="150" stroke="#dfe4f8" stroke-width="32"/><circle r="139" stroke="#aab4d6" stroke-width="6"/><circle r="158" stroke="#2c3572" stroke-width="9" stroke-dasharray="14 9.6"/><circle r="158" stroke="#ffd98a" stroke-width="9" stroke-dasharray="14 80.3"/><path d="M-134 0H134M0 -134V134" stroke="#8e98c4" stroke-width="20"/><path d="M-134 0H134M0 -134V134" stroke="#dfe4f8" stroke-width="10"/></g></g></g>` +
    '<g transform="rotate(-18)"><path d="M-22 -86H22V54H-22Z" fill="#c3cbea"/><path d="M-22 -86H-6V54H-22Z" fill="#f4f6ff"/><ellipse cy="-86" rx="22" ry="8" fill="#f4f6ff"/><path d="M-22 -58H22M-22 26H22" stroke="#ff8a5c" stroke-width="5"/><path d="M-6 -94H6V-120H-6Z" fill="#8e98c4"/><path d="M-112 -148H-14V-116H-112ZM14 -148H112V-116H14Z" fill="#2c49a8"/><path d="M-112 -132H112M-88 -148V-116M-64 -148V-116M-40 -148V-116M40 -148V-116M64 -148V-116M88 -148V-116" stroke="#7fa0ff" stroke-width="2"/><circle class="twinkle" cy="-158" r="5" fill="#ff5d73" style="animation-duration:1.6s"/><path d="M-9 -34H9V-18H-9Z" fill="#ffd45c"/></g>'

  // Arms of a galaxy: dots strung along two spirals, thinning as they go.
  const arms = turn => {
    const dots = ['', '', '']
    for (let i = 0; i < 250; i += 1) {
      const t = r(0.03, 1)
      const a = turn + t * 7.2 + r(-0.34, 0.34) * (1.3 - t)
      const far = 24 + 206 * t + r(-12, 12)
      dots[i % 3] += `M${Math.round(far * Math.cos(a))} ${Math.round(far * Math.sin(a))}h.1`
    }
    return dots.map((d, i) => `<path d="${d}" stroke="${['#fff', '#b9c4ff', '#ff9ad8'][i]}" stroke-width="${[2.4, 3.6, 4.6][i]}" opacity="${[0.9, 0.7, 0.55][i]}"/>`).join('')
  }
  const galaxy = `<g transform="rotate(-24) scale(1 .44)"><circle r="280" fill="url(#swirl)"/><g class="spin" style="animation-duration:240s;animation-direction:reverse" fill="none" stroke-linecap="round">${arms(0)}${arms(Math.PI)}</g><circle class="breathe" r="62" fill="url(#core)"/></g>`

  // The colony: gardens under glass, a dish that listens, the next ship out.
  const tree = (x, s, c) => at(x, 0, `<path d="M-2 0H2V-14H-2Z" fill="#7a5a4a"/><circle cy="-22" r="13" fill="${c}"/><circle cx="-4" cy="-26" r="5" fill="#fff" opacity=".22"/>`, s)
  const dome = (wide, inner) =>
    `<ellipse cy="-20" rx="${wide * 1.7}" ry="${wide * 1.1}" fill="url(#lamp)"/><path d="M${-wide} 0A${wide} ${n(wide * 0.86)} 0 0 1 ${wide} 0Z" fill="#7fe8e0" fill-opacity=".22"/>${inner}<path d="M${-wide} 0A${wide} ${n(wide * 0.86)} 0 0 1 ${wide} 0" fill="none" stroke="#c9fff6" stroke-width="3"/><path d="M${n(-wide * 0.5)} 0A${n(wide * 0.5)} ${n(wide * 0.86)} 0 0 1 ${n(wide * 0.5)} 0M0 0V${n(-wide * 0.86)}M${n(-wide * 0.86)} ${n(-wide * 0.42)}Q0 ${n(-wide * 0.55)} ${n(wide * 0.86)} ${n(-wide * 0.42)}" stroke="#c9fff6" stroke-opacity=".4" stroke-width="1.6" fill="none"/><path d="M${n(-wide * 0.78)} ${n(-wide * 0.3)}Q${n(-wide * 0.66)} ${n(-wide * 0.64)} ${n(-wide * 0.34)} ${n(-wide * 0.72)}" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-opacity=".8" fill="none"/><path d="M${-wide - 6} 0H${wide + 6}V10H${-wide - 6}Z" fill="#dfe4f8"/><path d="M${-wide - 6} 5H${wide + 6}" stroke="#ff8a5c" stroke-width="3"/>`
  const house = '<path d="M-20 0V-24H20V0Z" fill="#fff0d8"/><path d="M-26 -24L0 -46L26 -24Z" fill="#ff5d73"/><path d="M-5 0V-14H5V0ZM-15 -18h7v7h-7zM8 -18h7v7h-7z" fill="#ffb84d"/>'
  const dish = '<path d="M-26 0L-8 -46H8L26 0Z" fill="#aab4d6"/><g class="scan"><path d="M-46 -76C-40 -40 10 -26 40 -44Z" fill="#dfe4f8"/><path d="M-46 -76L40 -44" stroke="#8e98c4" stroke-width="5"/><path d="M-4 -58L14 -92" stroke="#dfe4f8" stroke-width="3"/><circle class="twinkle" cx="15" cy="-94" r="4.5" fill="#ff5d73" style="animation-duration:1.5s"/></g>'
  const ship = '<path d="M30 0V-150H40V0ZM30 -120H20M30 -60H20" fill="#6c76a8" stroke="#6c76a8" stroke-width="5"/><path d="M-20 -14V-84C-20 -112 -8 -130 0 -140C8 -130 20 -112 20 -84V-14Z" fill="#f4f6ff"/><path d="M0 -140C8 -130 20 -112 20 -84V-14H4Z" fill="#c3cbea"/><path d="M-12 -118C-8 -128 -4 -135 0 -140C4 -135 8 -128 12 -118ZM-20 -46L-36 -10V0L-20 -14ZM20 -46L36 -10V0L20 -14Z" fill="#ff5d73"/><circle cy="-86" r="9" fill="#1a1c44"/><circle cy="-86" r="9" fill="none" stroke="#ffd45c" stroke-width="3"/>'
  const rover =
    '<path d="M-34 -14H30L36 -24H-28Z" fill="#dfe4f8"/><path d="M-20 -24V-46M-20 -46H-6V-38H-20ZM14 -24L26 -40" stroke="#dfe4f8" stroke-width="3" fill="none"/><circle cx="28" cy="-42" r="6" fill="#ffd45c"/>' + [-26, 0, 26].map(x => `<circle cx="${x}" cy="-8" r="8" fill="#2a2350"/><circle cx="${x}" cy="-8" r="3" fill="#8e98c4"/>`).join('')

  return svg({
    css:
      '@keyframes swayx{from{transform:translateX(calc(var(--reach)*-1))}to{transform:translateX(var(--reach))}}.swayx{animation:swayx 20s cubic-bezier(.37,0,.63,1) infinite alternate}' +
      '@keyframes swayy{from{transform:translateY(calc(var(--reach)*-1))}to{transform:translateY(var(--reach))}}.swayy{animation:swayy 20s cubic-bezier(.37,0,.63,1) infinite alternate}' +
      '@keyframes clouds{to{transform:translateX(-1200px)}}.clouds{animation:clouds 70s linear infinite}' +
      '@keyframes flame{from{transform:scaleX(.7)}to{transform:scaleX(1.12)}}.flame{transform-origin:-46px 0;animation:flame .32s ease-in-out infinite alternate}' +
      '@keyframes hail{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}.hail{transform-origin:22px -6px;animation:hail 1.5s ease-in-out infinite alternate}' +
      '@keyframes tumble{from{transform:translate(-14px,12px) rotate(-13deg)}to{transform:translate(16px,-16px) rotate(15deg)}}.tumble{animation:tumble 9s ease-in-out infinite alternate}' +
      '@keyframes trundle{0%,8%{transform:translateX(-70px)}92%,100%{transform:translateX(130px)}}.trundle{animation:trundle 22s ease-in-out infinite alternate}' +
      '@keyframes comet{0%{transform:translate(0,0);opacity:0}2%{opacity:1}9%{transform:translate(-560px,250px);opacity:0}100%{transform:translate(-560px,250px);opacity:0}}.comet{opacity:0;animation:comet 19s linear infinite}' +
      '@keyframes scan{from{transform:rotate(-14deg)}to{transform:rotate(20deg)}}.scan{transform-origin:0 -46px;animation:scan 9s ease-in-out infinite alternate}' +
      passing('launch', -300, 2300, 0, 46) +
      passing('visit', 1760, -200, 60, 88),
    defs:
      depth('sky', 0, H, [0, '#04050f'], [0.45, '#0a0c26'], [0.8, '#1c1546'], [1, '#33205f']) +
      glow('neb1', [0, '#b04ad8', 0.34], [0.5, '#7a3ac0', 0.12], [1, '#7a3ac0', 0]) +
      glow('neb2', [0, '#2f8fd0', 0.3], [0.5, '#2a6ab8', 0.1], [1, '#2a6ab8', 0]) +
      glow('neb3', [0, '#ff7a6b', 0.24], [0.5, '#d04a80', 0.08], [1, '#d04a80', 0]) +
      lit('shade', 0.3, 0.24, [0, '#0a0620', 0], [0.55, '#0a0620', 0.08], [0.86, '#0a0620', 0.6], [1, '#0a0620', 0.88]) +
      glow('air', [0, '#ff9a6b', 0], [0.82, '#ff9a6b', 0], [0.86, '#ffb98a', 0.34], [1, '#ff9a6b', 0]) +
      lit('moon', 0.32, 0.28, [0, '#8fe0dc'], [0.7, '#4a9fb0'], [1, '#1f4a6e']) +
      across('trail', [0, '#ffd9a0', 0], [1, '#ffd9a0', 0.7]) +
      across('streak', [0, '#fff', 1], [1, '#fff', 0]) +
      glow('swirl', [0, '#ff9ad8', 0.34], [0.4, '#8a6cff', 0.2], [1, '#5a4ad0', 0]) + glow('core', [0, '#fff8e0'], [0.3, '#ffe0c0', 0.75], [1, '#ff9ad8', 0]) + glow('lamp', [0, '#8ffff0', 0.3], [1, '#8ffff0', 0]) +
      down('ray', [0, '#9dffd8', 0.5], [1, '#9dffd8', 0]) +
      depth('ground', 800, H, [0, '#4b3d86'], [1, '#1c1546']) +
      `<clipPath id="globe"><circle cx="${PX}" cy="${PY}" r="292"/></clipPath>`,
    body:
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>` +
      `<ellipse class="drift" cx="250" cy="560" rx="620" ry="330" fill="url(#neb1)" style="animation-duration:70s"/><ellipse class="drift" cx="1380" cy="200" rx="640" ry="330" fill="url(#neb2)" style="animation-duration:90s;animation-delay:-30s"/><ellipse class="drift" cx="820" cy="900" rx="760" ry="260" fill="url(#neb3)" style="animation-duration:80s;animation-delay:-50s"/>` +
      field(210, 1.1, 260, 40) + field(110, 1.7, 170, 90) + field(42, 2.4, 110, 20) +
      at(1240, 70, moving('comet', 19, 4, '<path d="M0 0L170 -76" stroke="url(#streak)" stroke-width="2.6" stroke-linecap="round"/>')) +
      at(720, 30, moving('comet', 27, 16, '<path d="M0 0L130 -58" stroke="url(#streak)" stroke-width="2" stroke-linecap="round"/>')) +
      // A small far world, and the big one.
      at(420, 214, galaxy) +
      rings(false) +
      satellite(500, -64, 26, 3, '<circle r="15" fill="url(#moon)"/>') +
      `<circle cx="${PX}" cy="${PY}" r="345" fill="url(#air)"/>` +
      `<g clip-path="url(#globe)"><rect x="${PX - 300}" y="${PY - 300}" width="600" height="600" fill="#f08a5d"/>` +
      at(PX, PY, `<g transform="rotate(-17)">${moving('clouds', 80, 0, band(-262, 52, '#c9527a', 1) + band(-176, 30, '#ffb27a', 2.4) + band(-120, 60, '#d9606e', 0.4) + band(-30, 24, '#ffd09a', 3.3) + band(16, 74, '#e8785f', 1.8) + band(110, 26, '#ffb27a', 0.9) + band(158, 60, '#b8477a', 2.2) + [300, 1500].map(x => `<ellipse cx="${x - 300}" cy="50" rx="62" ry="24" fill="#b8406a"/><ellipse cx="${x - 300}" cy="50" rx="42" ry="14" fill="#ffb98a"/>`).join(''))}</g>`) +
      `<circle cx="${PX}" cy="${PY}" r="294" fill="url(#shade)"/></g>` +
      rings(true) +
      belt(16, 700, 800, 150, 60) +
      at(0, 640, `<g transform="rotate(-19 0 0)">${moving('launch', 26, 5, rocket)}</g>`) +
      at(0, 330, moving('visit', 44, 8, moving('bob', 2.6, 0, saucer))) +
      at(196, 556, moving('bob', 13, 2, station)) +
      '<path d="M1600 640C1560 610 1530 560 1520 470" stroke="#c3cbea" stroke-width="2.4" fill="none" stroke-opacity=".7"/>' +
      at(1494, 420, moving('tumble', 9, 1, astronaut), 0.92) +
      // The near moon, with a rover that can't sit still.
      '<path d="M-20 1020V826C140 790 340 806 480 872C580 918 650 966 700 1020Z" fill="url(#ground)"/><path d="M-20 826C140 790 340 806 480 872C580 918 650 966 700 1020" fill="none" stroke="#b9a6ff" stroke-width="3"/>' +
      [[60, 900, 52], [262, 960, 70], [486, 930, 40], [372, 890, 24], [150, 986, 34], [560, 984, 30]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${n(w * 0.27)}" fill="#241a52"/><path d="M${x - w} ${y}A${w} ${n(w * 0.27)} 0 0 0 ${x + w} ${y}" stroke="#8f7ae0" stroke-width="2.4" fill="none"/>`).join('') +
      at(96, 818, dome(74, tree(-44, 1, '#4fcf9a') + tree(44, 1.1, '#3fae8a') + at(0, 0, house, 1.1) + tree(-22, 0.7, '#8fe06a'))) +
      at(214, 818, `<g transform="rotate(4)">${ship}</g>`, 0.94) +
      at(330, 836, `<g transform="rotate(10)">${dome(48, tree(-20, 0.9, '#4fcf9a') + tree(6, 1.2, '#8fe06a') + tree(28, 0.8, '#3fae8a'))}</g>`) +
      at(436, 862, `<g transform="rotate(19)">${dish}</g>`, 0.95) +
      at(236, 912, moving('trundle', 22, 4, rover)) +
      calm('#04050f', 0.3) +
      belt(9, 880, 990, 90, 20).replace('<g ', '<g opacity=".9" '),
  })
}
