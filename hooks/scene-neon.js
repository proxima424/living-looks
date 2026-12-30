// A city at night: the sun going down behind it, and everybody still out driving.
import { across, at, calm, depth, down, edge, glow, H, ink, lane, moving, n, pace, passing, seeded, shape, sky, stars, svg, times, use, vehicles, W } from './kit.js'

const FLOOR = 846
const SUN = 1385

/** One row of towers: their outline, their lit edges, their windows and the tips of their masts. */
function towers(r, { low, high, wide, lift, dip, cell, chance }) {
  let body = ''
  let rim = ''
  const lit = ['', '', '', '']
  const tips = []
  for (let x = -30; x < W + 30; ) {
    const w = r(wide * 0.6, wide * 1.35)
    const mid = x + w / 2
    // The skyline drops in front of the sun, so its slats show.
    const gapForSun = 1 - 0.58 * Math.exp(-(((mid - SUN) / 150) ** 2))
    const tall = Math.max(24, (r(low, high) * (1 + lift * edge(mid) ** 2) - dip * (1 - edge(mid))) * gapForSun)
    const top = FLOOR - tall
    const kind = Math.floor(r(0, 5))
    const step = w * r(0.14, 0.24)
    const cap = Math.min(tall * 0.22, w * 0.7)
    let shoulder = top

    if (kind === 0 && w > 26) {
      shoulder = top + cap
      body += shape([[x, FLOOR], [x, shoulder], [x + step, shoulder], [x + step, top], [x + w - step, top], [x + w - step, shoulder], [x + w, shoulder], [x + w, FLOOR]])
    } else if (kind === 1) {
      shoulder = top + cap * 0.6
      body += shape([[x, FLOOR], [x, shoulder], [x + w, top], [x + w, FLOOR]])
    } else {
      body += shape([[x, FLOOR], [x, top], [x + w, top], [x + w, FLOOR]])
      if (kind === 2) {
        const tip = top - r(26, 64)
        body += shape([[mid - 1.5, top + 2], [mid - 0.5, tip], [mid + 0.5, top - 26], [mid + 1.5, top + 2]])
        tips.push([mid, tip])
      } else if (kind === 3) {
        body += shape([[x + step, top + 1], [x + step, top - 9], [x + step * 2.4, top - 9], [x + step * 2.4, top + 1]])
      }
    }
    // The side that faces the sun catches its light.
    const face = Math.round(mid < SUN ? x + w : x)
    rim += `M${face} ${Math.round(kind === 1 && mid < SUN ? top : shoulder)}V${FLOOR}`

    // Whole floors tend to be lit or dark together, as in an office at night.
    const gap = cell * 1.15
    const columns = Math.floor((w - gap) / (cell + gap))
    const inset = (w - columns * (cell + gap) + gap) / 2
    const mood = r(0.3, 1.5)
    const tone = r(0, 1)
    for (let y = shoulder + gap * 1.6; y < FLOOR - gap * 2; y += cell * 1.5 + gap) {
      const floor = r(0, 1) < 0.22 ? 2.6 : r(0.1, 1)
      for (let c = 0; c < columns; c += 1) {
        if (r(0, 1) < chance * mood * floor) {
          const pick = r(0, 1) < 0.75 ? (tone < 0.6 ? 0 : tone < 0.82 ? 1 : 2) : 3
          lit[pick] += `M${Math.round(x + inset + c * (cell + gap))} ${Math.round(y)}h${cell}v${Math.round(cell * 1.4)}h-${cell}z`
        }
      }
    }
    x += w + r(-1, wide * 0.05)
  }
  return { body, rim, lit, tips }
}
const draw = (set, fill, rim, light) =>
  `<path d="${set.body}" fill="url(#${fill})"/><path d="${set.rim}" style="stroke:var(--rim);stroke-width:1.4;stroke-opacity:${rim};fill:none"/>` +
  `<g opacity="${light}">` +
  set.lit
    .map((d, i) => `<path class="breathe" d="${d}" style="fill:var(--${['warm', 'cyan', 'pink', 'warm'][i]});animation-duration:${10 + i * 3}s;animation-delay:-${i * 4}s"/>`)
    .join('') +
  '</g>'

/** Made-up lettering: a few strokes on a small grid, like no real alphabet. */
export function glyph(r, x, y, s) {
  let d = ''
  const strokes = ['M0 0h2', 'M0 1h2', 'M0 2h2', 'M0 0v2', 'M2 0v2', 'M1 0v2', 'M1 1v1', 'M0 2l2 -2']
  for (let i = 0; i < 4; i += 1) {
    const [, mx, my, kind, a, b] = strokes[Math.floor(r(0, 7.99))].match(/M(\d) (\d)([hvl])(-?\d)(?: (-?\d))?/)
    d += `M${n(x + mx * s)} ${n(y + my * s)}${kind}${n(a * s)}${b === undefined ? '' : ` ${n(b * s)}`}`
  }
  return d
}
/** An upright neon sign, its glow behind it. Needs a `g-<color>` glow. */
export function sign(r, x, y, count, s, color, seconds, name = 'breathe') {
  const wide = s * 2 + 22
  const tall = count * (s * 2 + 14) + 12
  const box = `M${x} ${y}h${wide}v${tall}h-${wide}z`
  let d = box
  for (let i = 0; i < count; i += 1) {
    d += glyph(r, x + 11, y + 13 + i * (s * 2 + 14), s)
  }
  return (
    `<g class="${name}" ${pace(seconds, r(0, seconds))}><ellipse cx="${x + wide / 2}" cy="${y + tall / 2}" rx="${n(wide * 2.2)}" ry="${n(tall * 0.9)}" fill="url(#g-${color})"/>` +
    `<path d="${box}" style="fill:var(--ink);fill-opacity:.85"/>` +
    `<g fill="none" stroke-linecap="round" stroke-linejoin="round" style="stroke:${ink(color)}"><path d="${d}" stroke-width="7" stroke-opacity=".25"/><path d="${d}" stroke-width="2.2"/></g></g>`
  )
}
/** Bars that never settle, on a screen. */
export const levels = (r, x, y, count, wide, tall, colors, gap = 3) =>
  times(count, i => `<rect class="level" x="${n(x + i * (wide + gap))}" y="${n(y - tall)}" width="${wide}" height="${tall}" rx="1" style="fill:${ink(colors[i % colors.length])};animation-duration:${n(r(0.7, 1.7))}s;animation-delay:-${n(r(0, 2))}s"/>`)

/** Small hovering cars, about 60 long, facing east. */
export const hoverDefs = (dark, glass) =>
  `<g id="hover"><ellipse cx="30" cy="8" rx="34" ry="8" fill="url(#under)"/><path d="M0 -2C2 -8 8 -9 16 -10C22 -16 32 -17 40 -13L54 -7C60 -5 62 -1 58 2L50 5H8C3 5 -1 2 0 -2Z" fill="${dark}"/><path d="M20 -10C25 -14 32 -14 38 -11L42 -8H18Z" fill="${glass}"/>` +
  '<path d="M4 1H56" stroke="currentColor" stroke-width="1.8"/><path d="M-46 -1H0V1H-46Z" fill="url(#wake)"/><circle cx="58" cy="-2" r="2" fill="#fff"/><circle cx="58" cy="-2" r="9" fill="url(#headlamp)"/></g>'

export function neon() {
  const r = seeded(52711)
  const back = towers(r, { low: 130, high: 300, wide: 46, lift: 0.35, dip: 30, cell: 2, chance: 0.13 })
  const middle = towers(r, { low: 110, high: 250, wide: 78, lift: 0.75, dip: 50, cell: 3, chance: 0.17 })
  const front = towers(r, { low: 90, high: 170, wide: 128, lift: 2, dip: 70, cell: 5, chance: 0.16 })

  // The sun is sliced by gaps that widen toward its foot.
  const slats = [[0, 'sun0', 1]]
  for (const [from, to] of [[0.5, 0.52], [0.6, 0.63], [0.7, 0.74], [0.8, 0.85], [0.91, 0.97]]) {
    const color = from < 0.6 ? 'sun0' : 'sun1'
    slats.push([from, color, 1], [from, color, 0], [to, color, 0], [to, color, 1])
  }
  slats.push([1, 'sun1', 1])

  const kinds = ['sedan', 'sport', 'van', 'sedan', 'moped', 'sport', 'truck', 'sedan', 'bus', 'sport']
  const paints = ['#3b2a6b', '#a3246e', '#1f5f8a', '#c23a5e', '#2b2350', '#0f8f9c', '#4a2f7a', '#d9892f']
  const traffic = (count, first, scale) => {
    const things = []
    let x = r(0, 60)
    for (let i = 0; x < 2400 - 150 * scale; i += 1) {
      things.push([x, use(kinds[(i * 3 + first) % kinds.length], 0, 0, scale, paints[(i * 5 + first) % paints.length])])
      x += (2400 / count) * r(0.6, 1.35)
    }
    return things
  }
  const flying = (count, scale) =>
    Array.from({ length: count }, (_, i) => [(2400 / count) * i + r(0, 260), at(0, r(-16, 16), use('hover', 0, 0, scale, ['var(--cyan)', 'var(--pink)', 'var(--warm)'][i % 3]))])

  const coach = i => `<g transform="translate(${i * 78} 0)"><rect y="-20" width="75" height="20" rx="3" style="fill:var(--ink)"/><path d="M5 -15h13v8h-13zM22 -15h13v8h-13zM39 -15h13v8h-13zM56 -15h13v8h-13z" style="fill:var(--warm)"/><path d="M0 -3H75" style="stroke:var(--cyan);stroke-width:1.6"/></g>`
  const train = times(6, coach) + '<path d="M465 -20C480 -20 492 -12 496 0H465Z" style="fill:var(--ink)"/><path d="M470 -15C478 -15 484 -11 487 -6H470Z" style="fill:var(--cyan)"/><path d="M496 -5L660 -22V14Z" fill="url(#beam)"/>'
  const globe = times(4, i => `<ellipse class="turn" rx="40" ry="40" style="animation-delay:-${i * 2}s"/>`) + '<path d="M-40 0H40M-35 -20H35M-35 20H35"/><circle r="40"/>'
  const lamp = x => `<path d="M${x} ${FLOOR + 6}v-46q0 -6 6 -6h8" style="stroke:var(--near1);stroke-width:2.4;fill:none"/><circle cx="${x + 15}" cy="${FLOOR - 45}" r="26" fill="url(#g-warm)"/><path d="M${x + 9} ${FLOOR - 46}h12v2.4h-12z" style="fill:var(--warm)"/>`

  // The big wheel. Its cars hang level because each turns back as the wheel turns.
  const wheel =
    '<path d="M-10 0L-74 330H-60L0 20L60 330H74L10 0Z" fill="#1b0e33"/><path d="M0 4L-66 330M0 4L66 330" stroke="#ff6d9a" stroke-opacity=".5" stroke-width="1.6"/>' +
    `<circle r="196" fill="url(#g-pink)"/><g class="spin" style="animation-duration:80s"><g fill="none"><circle r="168" stroke="#ff3fa8" stroke-width="4"/><circle r="150" stroke="#36e2ff" stroke-opacity=".7" stroke-width="2"/><circle r="70" stroke="#ff3fa8" stroke-opacity=".6" stroke-width="2"/><path d="${times(12, i => `M${n(20 * Math.cos(i * Math.PI / 6))} ${n(20 * Math.sin(i * Math.PI / 6))}L${n(168 * Math.cos(i * Math.PI / 6))} ${n(168 * Math.sin(i * Math.PI / 6))}`)}" stroke="#9a5cff" stroke-opacity=".75" stroke-width="2"/></g>` +
    times(24, i => `<circle ${i % 2 ? `class="twinkle" ${pace(2.2, i * 0.2)}` : ''} cx="${n(159 * Math.cos(i * Math.PI / 12))}" cy="${n(159 * Math.sin(i * Math.PI / 12))}" r="3" fill="#ffe9c4"/>`) +
    times(12, i => at(168 * Math.cos(i * Math.PI / 6), 168 * Math.sin(i * Math.PI / 6), `<g class="unspin"><path d="M-12 6H12V22a5 5 0 0 1 -5 5H-7a5 5 0 0 1 -5 -5Z" fill="${['#ff3fa8', '#36e2ff', '#ffb35c'][i % 3]}"/><path d="M-9 9H9V17H-9Z" fill="#fff3d6"/><path d="M0 0V6M-13 6H13" stroke="#e6dcff" stroke-width="2.4"/></g>`)) +
    '</g><circle r="17" fill="#ff3fa8"/><circle r="8" fill="#fff"/>'

  // A noodle stall on the near pavement, open late.
  const bowl = '<path d="M-11 -9H11C10 -2 6 0 0 0C-6 0 -10 -2 -11 -9Z" fill="#fff3d6"/><path d="M-11 -9H11" stroke="#ff3f86" stroke-width="2"/>'
  const diner = (x, coat, hair, i) =>
    at(x, 0, `<path d="M-16 -36H16V-30H-16ZM-3 -30H3V0H-3ZM-12 0H12V4H-12Z" fill="#0a0716"/><g class="nod" ${pace(1.7, i)}><path d="M-19 -36C-22 -68 -12 -78 0 -78C12 -78 22 -68 19 -36Z" fill="${coat}"/><path d="M-19 -36C-22 -68 -12 -78 0 -78" stroke="#ffcf94" stroke-width="2" fill="none"/><circle cy="-88" r="12" fill="${hair}"/></g>`)
  const lantern = (x, i) => at(x, -176, `<g class="rock" ${pace(3.4, i)}><circle cy="18" r="34" fill="url(#g-warm)"/><path d="M0 0V6" stroke="#0a0716" stroke-width="2"/><rect x="-10" y="6" width="20" height="25" rx="9" fill="#ff5a4d"/><path d="M-9 14H9M-10 19H10M-9 24H9" stroke="#ffcf94" stroke-opacity=".7"/></g>`)
  const stall =
    '<ellipse cy="-70" rx="260" ry="170" fill="url(#g-warm)"/><path d="M-138 0V-178H-130V0ZM130 0V-178H138V0Z" fill="#0a0716"/><path d="M-130 -160H130V-56H-130Z" fill="#7a2c3c"/><path d="M-130 -160H130V-56H-130Z" fill="url(#hot)"/>' +
    '<path d="M-120 -112H-30M40 -112H120" stroke="#3a1230" stroke-width="4"/>' + times(9, i => `<path d="M${[-116, -102, -88, -74, -60, -46, 50, 70, 92][i]} -114v-${[16, 12, 18, 14, 16, 11, 18, 13, 17][i]}h9v${[16, 12, 18, 14, 16, 11, 18, 13, 17][i]}z" fill="${['#36e2ff', '#ff3f86', '#fff3d6', '#8fe06a'][i % 4]}"/>`) +
    // The cook, then the counter with a pot on it.
    '<g class="nod" style="animation-duration:1.3s"><path d="M-20 -56C-24 -96 -14 -104 4 -104C22 -104 30 -96 26 -56Z" fill="#fff3d6"/><circle cx="3" cy="-116" r="13" fill="#e9b48c"/><path d="M-11 -119H17V-126C16 -136 -10 -136 -11 -126Z" fill="#fff"/><path d="M-11 -121H17" stroke="#ff3f86" stroke-width="4"/><path d="M22 -90L46 -74" stroke="#e9b48c" stroke-width="8" stroke-linecap="round"/></g>' +
    '<path d="M40 -78H88V-56H40Z" fill="#8f8bb5"/><path d="M36 -80H92" stroke="#dcd8ff" stroke-width="4" stroke-linecap="round"/>' + times(4, j => at(64, -84, moving('puff', 6, j * 1.5, '<circle r="17" fill="url(#puffy)"/>'))) +
    '<path d="M-146 -58H146V-48H-146Z" fill="#ffb35c"/><path d="M-138 -48H138V0H-138Z" fill="#2a0f2c"/><path d="M-138 -40H138" stroke="#ff3fa8" stroke-width="3"/><path d="M-120 -30H-70V-8H-120ZM-60 -30H-10V-8H-60ZM10 -30H60V-8H10ZM70 -30H120V-8H70Z" fill="#4a1840"/>' +
    at(-84, -58, bowl) + at(-24, -58, bowl) + at(112, -58, bowl) +
    // Roof and curtain.
    `<path d="M-164 -178L-136 -214H136L164 -178Z" fill="#c22f5c"/><path d="${times(6, i => `M${-150 + i * 54} -178l${n(8 + i * 3.2)} -36h${22}l-${n(3 - i * 0.4)} 36z`)}" fill="#ffe9c4" opacity=".85"/><path d="M-166 -178H166" stroke="#ffcf94" stroke-width="4"/>` +
    times(6, i => `<g class="cloth" ${pace(3 + (i % 3) * 0.4, i * 0.5)}><path d="M${-130 + i * 44} -176h40v30q-20 6 -40 0z" fill="${i % 2 ? '#e8415f' : '#c22f5c'}"/></g>`) +
    lantern(-150, 0) + lantern(150, 1.6) + diner(-92, '#2f5fa8', '#14091f', 0) + diner(-22, '#8f3f8f', '#ff9a5e', 0.8)

  const cat =
    '<g class="flick"><path d="M18 -4C34 -2 36 22 26 34C22 40 14 38 16 32" stroke="#04030a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M20 -7C38 -5 40 22 29 36" stroke="#36e2ff" stroke-width="1.8" fill="none"/></g><path d="M-18 0C-22 -24 -14 -36 -10 -42L-14 -62L-2 -53H8L18 -62L16 -42C24 -30 26 -14 22 0Z" fill="#04030a"/><path d="M16 -42C24 -30 26 -14 22 0M18 -62L16 -42M8 -53L18 -62" stroke="#36e2ff" stroke-width="2" fill="none"/><g class="blink"><circle cx="-4" cy="-45" r="2.6" fill="#ffe08a"/><circle cx="8" cy="-45" r="2.6" fill="#ffe08a"/></g>'
  const listener =
    '<path d="M-17 0L-16 -58H16L17 0H4L0 -40L-4 0Z" fill="#0f0820"/><path d="M-20 -52C-26 -96 -24 -112 -8 -116H8C24 -112 26 -96 20 -52Z" fill="#6a34a8"/><path d="M-22 -104C-32 -92 -32 -70 -26 -54L-17 -58L-15 -90ZM22 -104C32 -92 32 -70 26 -54L17 -58L15 -90Z" fill="#5a2a8f"/><path d="M-22 -104C-32 -92 -32 -70 -26 -54" stroke="#ff6d9a" stroke-width="2.2" fill="none"/><path d="M-13 -106H13V-68C13 -62 -13 -62 -13 -68Z" fill="#ffb35c"/><path d="M-13 -92H13M-5 -84H5" stroke="#8a4a2a" stroke-width="2.4"/><path d="M-6 -124H6V-112H-6Z" fill="#d99a78"/><g class="nod" style="animation-duration:.95s"><path d="M-15 -136C-17 -160 17 -160 15 -136C15 -124 12 -112 14 -106C4 -110 -4 -110 -14 -106C-12 -112 -15 -124 -15 -136Z" fill="#1d0f33"/><path d="M-16 -138C-18 -164 18 -164 16 -138" stroke="#36e2ff" stroke-width="4" fill="none"/><path d="M-20 -143H-13V-127H-20ZM13 -143H20V-127H13Z" fill="#36e2ff"/></g>'

  return svg({
    vars: [
      ['sky0', '#05040d'], ['sky1', '#0e0a22'], ['sky2', '#2a1146'], ['sky3', '#742059'], ['sky4', '#c2434f'],
      ['star', '#e6dcff'], ['sun0', '#ff9a5e'], ['sun1', '#ff3f86'],
      ['back0', '#251243'], ['back1', '#7d2a63'], ['mid0', '#120a26'], ['mid1', '#421845'], ['near0', '#05040c'], ['near1', '#1d1030'],
      ['ink', '#04030a'], ['rim', '#ff6d9a'], ['warm', '#ffcf94'], ['pink', '#ff3fa8'], ['cyan', '#36e2ff'],
    ],
    css:
      '@keyframes ripple{from{transform:scaleX(.6);opacity:.4}to{transform:scaleX(1.3);opacity:1}}' +
      '.ripple{transform-box:fill-box;transform-origin:50% 0;animation:ripple 7s ease-in-out infinite alternate}' +
      '@keyframes turn{from{transform:scaleX(1)}to{transform:scaleX(-1)}}.turn{animation:turn 8s linear infinite}' +
      '@keyframes sweep{from{transform:rotate(-24deg)}to{transform:rotate(26deg)}}.sweep{animation:sweep 16s ease-in-out infinite alternate}' +
      '@keyframes beacon{0%,55%,100%{opacity:.15}70%,80%{opacity:1}}.beacon{animation:beacon 3s ease-in-out infinite}' +
      '.unspin{animation:spin 80s linear infinite reverse}' +
      '@keyframes nod{from{transform:translateY(0)}to{transform:translateY(4px)}}.nod{animation:nod 1.4s ease-in-out infinite alternate}' +
      '@keyframes cloth{from{transform:skewX(-4deg)}to{transform:skewX(5deg)}}.cloth{transform-box:fill-box;transform-origin:50% 0;animation:cloth 3s ease-in-out infinite alternate}' +
      '@keyframes flick{0%,60%{transform:rotate(-8deg)}80%{transform:rotate(26deg)}100%{transform:rotate(4deg)}}.flick{transform-origin:18px -4px;animation:flick 3.4s ease-in-out infinite alternate}' +
      '@keyframes blink{0%,93%,100%{opacity:1}96%{opacity:0}}.blink{animation:blink 6s linear infinite}' +
      passing('metro', -760, 1700, 0, 42) +
      passing('blimp', 1720, -260, 26, 96),
    defs:
      depth('sky', 0, FLOOR, [0, 'sky0'], [0.34, 'sky1'], [0.62, 'sky2'], [0.86, 'sky3'], [1, 'sky4']) +
      down('sun', ...slats) +
      depth('back', 520, FLOOR, [0, 'back0'], [1, 'back1']) +
      depth('mid', 560, FLOOR, [0, 'mid0'], [1, 'mid1']) +
      depth('near', 420, FLOOR, [0, 'near0'], [1, 'near1']) +
      depth('wet', FLOOR, H, [0, '#160d24'], [0.5, '#0a0614'], [1, 'ink']) +
      glow('halo', [0, 'sun1', 0.55], [0.25, 'sun1', 0.26], [0.6, 'sun1', 0.07], [1, 'sun1', 0]) +
      glow('haze', [0, 'sky3', 0.5], [0.5, 'sky3', 0.18], [1, 'sky3', 0]) +
      glow('steam', [0, '#8d7bb5', 0.3], [1, '#8d7bb5', 0]) + glow('puffy', [0, '#fff3d6', 0.6], [1, '#fff3d6', 0]) + down('hot', [0, '#ffcf6b', 0.95], [1, '#ff7a4d', 0.6]) +
      glow('under', [0, 'cyan', 0.35], [1, 'cyan', 0]) +
      glow('headlamp', [0, '#ffffff', 0.6], [1, '#ffffff', 0]) +
      across('wake', [0, 'cyan', 0], [1, 'cyan', 0.7]) +
      down('search', [0, '#cfd8ff', 0], [1, '#cfd8ff', 0.2]) +
      ['pink', 'cyan', 'warm'].map(color => glow(`g-${color}`, [0, color, 0.42], [0.35, color, 0.14], [1, color, 0]) + down(`w-${color}`, [0, color, 0.42], [0.4, color, 0.13], [1, color, 0])).join('') +
      vehicles({ glass: '#0a0716', tire: '#040308', hub: '#5d4d86', head: '#ffe9c4', tail: '#ff2f55', night: true }) +
      hoverDefs('#0b0818', '#5cc8e8'),
    body:
      sky +
      stars(r, 80, 420) +
      `<circle class="breathe" cx="${SUN}" cy="560" r="560" fill="url(#halo)" style="animation-duration:13s"/>` +
      `<circle cx="${SUN}" cy="560" r="168" fill="url(#sun)"/>` +
      at(360, FLOOR, moving('sweep', 17, 3, '<path d="M-5 0L-70 -900H70L5 0Z" fill="url(#search)"/>')) +
      at(1130, FLOOR, moving('sweep', 21, 14, '<path d="M-5 0L-60 -900H60L5 0Z" fill="url(#search)"/>')) +
      // The blimp, with a show on its side.
      at(0, 118, moving('blimp', 120, 26,
        '<ellipse cx="0" cy="0" rx="92" ry="29" style="fill:var(--mid1)"/><path d="M62 -16L104 -36V-6ZM62 16L104 36V6ZM88 -3H112V3H88Z" style="fill:var(--back0)"/><path d="M-92 0C-60 -27 40 -31 92 -4" style="stroke:var(--rim);stroke-width:1.6;fill:none"/>' +
        '<rect x="-24" y="27" width="40" height="10" rx="4" style="fill:var(--back0)"/><rect x="-50" y="-15" width="84" height="27" rx="3" style="fill:var(--ink)"/>' + levels(r, -45, 9, 11, 4.4, 20, ['pink', 'cyan'], 2.7) + '<circle class="beacon" cx="-92" r="2.6" style="fill:var(--pink)"/>')) +
      lane(196, 'east', 52, 11, flying(5, 0.62)) +
      lane(286, 'west', 44, 30, flying(5, 0.72)) +
      draw(back, 'back', 0.35, 0.6) +
      times(4, () => `<ellipse class="drift" cx="${n(r(100, 1500))}" cy="${n(r(770, 830))}" rx="${n(r(420, 640))}" ry="${n(r(46, 74))}" fill="url(#haze)" ${pace(r(40, 60), r(0, 60))}/>`) +
      lane(474, 'east', 34, 5, flying(5, 0.9)) +
      at(404, 520, wheel) +
      draw(middle, 'mid', 0.4, 0.8) +
      [...back.tips, ...middle.tips].slice(0, 12).map(([x, y], i) => `<circle class="beacon" cx="${n(x)}" cy="${n(y)}" r="2.4" fill="#ff4260" style="animation-delay:-${n(i * 0.7)}s"/>`).join('') +
      times(2, () => `<ellipse class="drift" cx="${n(r(300, 1300))}" cy="838" rx="620" ry="40" fill="url(#haze)" ${pace(r(44, 60), r(0, 60))}/>`) +
      // The monorail runs behind the nearest towers.
      `<path d="${times(9, i => `M${70 + i * 190} 726h7v120h-7z`)}M-20 716H${W + 20}V726H-20Z" style="fill:var(--near0)"/><path d="M-20 716H${W + 20}" style="stroke:var(--rim);stroke-opacity:.5;stroke-width:1.2"/>` +
      at(0, 716, moving('metro', 24, 7, train)) +
      draw(front, 'near', 0.5, 0.85) +
      sign(r, 64, 560, 4, 10, 'pink', 8) +
      sign(r, 268, 676, 2, 8, 'cyan', 10) +
      sign(r, 1512, 590, 4, 9, 'cyan', 9) +
      sign(r, 1204, 716, 2, 7, 'pink', 11) +
      // A screen on the left, a turning globe on the right.
      `<rect x="338" y="694" width="112" height="58" rx="3" style="fill:var(--ink);stroke:var(--pink);stroke-opacity:.6;stroke-width:1.4"/>${levels(r, 346, 744, 13, 5, 40, ['pink', 'warm', 'cyan'], 2.7)}` +
      at(1562, 512, `<circle r="92" fill="url(#g-cyan)"/><g fill="none" style="stroke:var(--cyan)" stroke-width="1.3" stroke-opacity=".75">${globe}</g><path d="M-14 62L-30 34H30L14 62Z" fill="url(#w-cyan)"/>`) +
      // The street.
      `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="url(#wet)"/>` +
      times(26, i => {
        const color = ['pink', 'warm', 'cyan'][i % 3]
        const x = i < 6 ? [74, 92, 280, 1222, 1524, 1540][i] : r(0, W)
        return `<rect class="ripple" x="${n(x)}" y="${FLOOR + 6}" width="${n(r(3, 16))}" height="${n(r(60, 146))}" fill="url(#w-${color})" ${pace(r(5, 10), r(0, 10))}/>`
      }) +
      `<ellipse class="breathe" cx="${SUN}" cy="${FLOOR + 40}" rx="200" ry="110" fill="url(#halo)"/>` +
      `<path d="M-20 ${FLOOR}H${W + 20}" style="stroke:var(--rim);stroke-opacity:.45;stroke-width:1.4"/>` +
      `<g opacity=".9">${[36, 236, 452, 664, 876, 1088, 1296, 1470].map(lamp).join('')}</g>` +
      [150, 604, 1330].map((x, i) => at(x, FLOOR + 6, times(3, j => moving('puff', 8, j * 2.7 + i, '<circle r="22" fill="url(#steam)"/>')))).join('') +
      `<path d="M0 889H${W}" stroke="#ffcf94" stroke-opacity=".3" stroke-width="2" stroke-dasharray="30 34"/>` +
      lane(876, 'west', 21, 4, traffic(9, 1, 0.62)) +
      lane(918, 'east', 17, 9, traffic(7, 4, 0.92)) +
      `<path d="M-20 962H${W + 20}V${H + 20}H-20Z" style="fill:var(--ink)"/><path d="M-20 962H${W + 20}M-20 940H${W + 20}${times(41, i => `M${i * 40} 938V964`)}" style="stroke:var(--near1);stroke-width:2.4"/>` +
      calm('#04030a', 0.2) +
      at(516, 940, cat, 1.05) + at(424, 1000, listener, 0.94) + at(1392, 1000, stall),
  })
}
