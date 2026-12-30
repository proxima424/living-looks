// A valley on the best morning of the year: balloons up, the train on its viaduct,
// boats on the river, and everyone else out for a drive.
import { at, depth, down, glow, H, lane, lit, moving, n, pace, passing, seeded, svg, times, use, vehicles, W } from './kit.js'

/** A heaped summer cloud, about 200 wide, sitting on 0: shade first, then light. */
export const cloudDefs = (top, belly) => {
  const heap = [[18, -18, 18], [44, -34, 26], [78, -52, 34], [116, -44, 32], [150, -26, 24], [176, -14, 14]]
  return (
    `<g id="cloud"><path d="M8 0a14 14 0 0 1 0 -28H184a14 14 0 0 1 0 28Z" fill="${belly}"/><g fill="${belly}">${heap.map(([x, y, s]) => `<circle cx="${x}" cy="${y}" r="${s}"/>`).join('')}</g>` +
    `<g fill="${top}">${heap.map(([x, y, s]) => `<circle cx="${x - 3}" cy="${y - 6}" r="${n(s * 0.86)}"/>`).join('')}<path d="M10 -14a8 8 0 0 1 0 -16H170a8 8 0 0 1 0 14C120 -8 60 -12 10 -14Z"/></g>` +
    `<path d="M62 -40a22 22 0 0 1 36 -8M112 -30a18 18 0 0 1 30 -4M30 -22a13 13 0 0 1 20 -6" stroke="${belly}" stroke-width="4" stroke-linecap="round" fill="none"/></g>`
  )
}

/** A bird, wings beating. */
export const bird = (color, seconds, offset) =>
  `<g class="flap" ${pace(seconds, offset)}><path d="M-18 -7C-10 -12 -4 -8 0 0C4 -8 10 -12 18 -7C10 -8 4 -3 0 4C-4 -3 -10 -8 -18 -7Z" fill="${color}"/></g>`
export const FLAP = '@keyframes flap{from{transform:scaleY(1)}to{transform:scaleY(-.45)}}.flap{animation:flap .5s ease-in-out infinite alternate}'

export function sunny() {
  const r = seeded(40817)
  const ROAD = 884

  const hill = (points, fill) => {
    let d = `M-20 ${H + 20}V${points[0][1]}`
    for (let i = 0; i < points.length - 1; i += 1) {
      const [x0, y0] = points[i]
      const [x1, y1] = points[i + 1]
      const mid = Math.round((x0 + x1) / 2)
      d += `C${mid} ${y0} ${mid} ${y1} ${x1} ${y1}`
    }
    return `<path d="${d}V${H + 20}Z" fill="${fill}"/>`
  }
  /** A ploughed field between two edges, each a pair of points: rows run up it. */
  const field = ([ax, ay], [bx, by], [cx, cy], [dx, dy], rows, colors, bow = 10) => {
    const out = colors.map(() => '')
    for (let i = 0; i < rows; i += 1) {
      const p = (t, x0, y0, x1, y1) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]
      const [x0, y0] = p(i / rows, ax, ay, bx, by)
      const [x1, y1] = p((i + 1) / rows, ax, ay, bx, by)
      const [x2, y2] = p((i + 1) / rows, dx, dy, cx, cy)
      const [x3, y3] = p(i / rows, dx, dy, cx, cy)
      out[i % colors.length] += `M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}Q${n((x1 + x2) / 2 + bow)} ${n((y1 + y2) / 2)} ${n(x2)} ${n(y2)}L${n(x3)} ${n(y3)}Q${n((x0 + x3) / 2 + bow)} ${n((y0 + y3) / 2)} ${n(x0)} ${n(y0)}Z`
    }
    return out.map((path, i) => `<path d="${path}" fill="${colors[i]}"/>`).join('')
  }
  const balloon = (a, b, c) =>
    `<path d="M0 -100C-54 -100 -78 -62 -78 -30C-78 10 -32 42 -17 68H17C32 42 78 10 78 -30C78 -62 54 -100 0 -100Z" fill="${a}"/>` +
    `<path d="M0 -100C-36 -100 -54 -62 -54 -30C-54 10 -24 42 -12 68H-6C-14 42 -29 10 -29 -30C-29 -62 -18 -100 0 -100ZM0 -100C36 -100 54 -62 54 -30C54 10 24 42 12 68H6C14 42 29 10 29 -30C29 -62 18 -100 0 -100Z" fill="${b}"/>` +
    `<path d="M-77 -40L-58 -22L-40 -42L-20 -22L0 -42L20 -22L40 -42L58 -22L77 -40C79 -30 77 -20 74 -10L58 6L40 -12L20 8L0 -12L-20 8L-40 -12L-58 6L-74 -10C-77 -20 -79 -30 -77 -40Z" fill="${c}"/>` +
    '<path d="M0 -100C54 -100 78 -62 78 -30C78 10 32 42 17 68H4C34 36 56 6 54 -32C52 -66 30 -94 0 -100Z" fill="#1d3a5c" opacity=".16"/><path d="M-58 -58C-50 -76 -36 -86 -22 -90" stroke="#fff" stroke-opacity=".7" stroke-width="7" stroke-linecap="round" fill="none"/>' +
    '<path d="M-16 68L-12 92M16 68L12 92M-5 68V92M5 68V92" stroke="#8a5a36" stroke-width="1.6"/><path d="M-15 92H15L12 114H-12Z" fill="#c98a4b"/><path d="M-13 100H13M-12 107H12" stroke="#8a5a36" stroke-width="1.6"/><path d="M-16 92H16" stroke="#8a5a36" stroke-width="4" stroke-linecap="round"/><g class="burn"><path d="M0 56C-6 66 -5 74 0 76C5 74 6 66 0 56Z" fill="#ff9d2e"/></g>'
  const tree = (x, y, s, dark, light) =>
    at(x, y, `<ellipse cx="8" cy="1" rx="34" ry="6" fill="#1d5a4c" opacity=".25"/><path d="M-4 0L-3 -40H3L5 0Z" fill="#7a5236"/>${moving('sway', r(3.4, 5), r(0, 5), `<path d="M-30 -34C-44 -48 -34 -68 -24 -70C-22 -92 6 -98 14 -84C32 -86 42 -66 34 -54C42 -40 26 -26 14 -30C2 -22 -22 -22 -30 -34Z" fill="${dark}"/><path d="M-26 -46C-34 -56 -26 -68 -18 -68C-16 -84 4 -88 8 -76C14 -66 4 -58 -4 -58C-8 -46 -20 -42 -26 -46Z" fill="${light}"/>`)}`, s)
  const cypress = (x, y, s) => at(x, y, `<path d="M0 -74C12 -50 13 -14 6 0H-6C-13 -14 -12 -50 0 -74Z" fill="#2f8f7a"/><path d="M0 -74C-12 -50 -13 -14 -6 0H-1C-5 -20 -5 -48 0 -74Z" fill="#5fbf95"/>`, s)
  const house = (x, y, w, h, wall, roof) =>
    at(x, y, `<path d="M0 0V-${h}H${w}V0Z" fill="${wall}"/><path d="M${n(w * 0.66)} 0V-${h}H${w}V0Z" fill="#7a5a8a" opacity=".16"/><path d="M-7 -${h}L${n(w * 0.16)} -${n(h + w * 0.42)}H${n(w * 0.84)}L${w + 7} -${h}Z" fill="${roof}"/><path d="M${n(w * 0.68)} -${n(h + w * 0.3)}v-20h9v20z" fill="${wall}"/><path d="M${n(w * 0.14)} -${n(h * 0.74)}h11v14h-11zM${n(w * 0.42)} -${n(h * 0.74)}h11v14h-11z" fill="#4f93b8"/><path d="M${n(w * 0.62)} 0v-20a6 6 0 0 1 12 0v20z" fill="#8a4b2f"/>`)
  const church = '<path d="M-14 0V-86H14V0Z" fill="#fff6e6"/><path d="M4 0V-86H14V0Z" fill="#e3d2c4"/><path d="M-19 -86L0 -136L19 -86Z" fill="#3f8f9f"/><path d="M0 -136V-150M-5 -145H5" stroke="#c98a4b" stroke-width="2.6"/><circle cy="-68" r="7" fill="#4f93b8"/><path d="M14 0V-46H62V0Z" fill="#fff6e6"/><path d="M10 -46L22 -70H56L68 -46Z" fill="#e8745a"/><path d="M24 -34a5 5 0 0 1 10 0v16h-10zM44 -34a5 5 0 0 1 10 0v16h-10z" fill="#4f93b8"/><path d="M-6 0v-18a6 6 0 0 1 12 0v18z" fill="#8a4b2f"/>'
  const mill =
    '<path d="M-34 0L-22 -132H22L34 0Z" fill="#fff6e6"/><path d="M8 -132H22L34 0H14Z" fill="#e8d6b8"/><path d="M-27 -130C-24 -164 24 -164 27 -130Z" fill="#e2553d"/><path d="M-9 0V-30C-9 -42 9 -42 9 -30V0Z" fill="#8a4b2f"/><rect x="-7" y="-92" width="14" height="17" rx="7" fill="#5fb7e6"/>' +
    at(0, -136, moving('spin', 14, 0, times(4, i => `<g transform="rotate(${i * 90 + 20})"><path d="M-2 0H2V-112H-2Z" fill="#8a4b2f"/><path d="M3 -24H25V-110H3Z" fill="#fff"/><path d="M3 -46H25M3 -68H25M3 -90H25M14 -24V-110" stroke="#d9b78e" stroke-width="2"/></g>`) + '<circle r="7" fill="#8a4b2f"/>'))
  const sheep = (x, y, s, i) =>
    at(x, y, `<path d="M-11 -4V8M-4 -4V8M6 -4V8M12 -4V8" stroke="#3d3a45" stroke-width="3"/><path d="M-18 -8C-24 -20 -10 -28 -4 -23C2 -31 16 -28 17 -20C26 -16 20 -2 11 -4C4 1 -4 0 -7 -3C-12 0 -18 -2 -18 -8Z" fill="#fff"/><g class="graze" ${pace(4.5, i * 1.7)}><path d="M16 -20C24 -24 31 -18 29 -11C27 -5 18 -7 16 -12Z" fill="#3d3a45"/></g>`, s)
  const sunflower = (x, y, s, i) =>
    at(x, y, moving('sway', 3.6 + (i % 4) * 0.5, i * 0.9, '<path d="M0 0C4 -40 -4 -80 0 -118" stroke="#2f8f3e" stroke-width="6" fill="none"/><path d="M1 -40C20 -62 38 -58 44 -50C32 -36 14 -32 1 -40ZM-1 -62C-20 -82 -38 -78 -44 -70C-32 -56 -14 -54 -1 -62Z" fill="#3fae4d"/>' +
      at(0, -126, times(12, k => `<path d="M-7 -14C-8 -30 0 -40 0 -40C0 -40 8 -30 7 -14Z" transform="rotate(${k * 30})" fill="${k % 2 ? '#ffc21f' : '#ffd84a'}"/>`) + '<circle r="17" fill="#7a4522"/><circle r="10" fill="#5d3216"/>')), s)
  const butterfly = (color, i) =>
    moving('flit', 9 + i * 2, i * 4, `<g class="wing"><path d="M0 0C-16 -18 -26 -8 -20 0C-26 8 -12 16 0 2C12 16 26 8 20 0C26 -8 16 -18 0 0Z" fill="${color}"/></g><path d="M0 -7V9" stroke="#3d3a45" stroke-width="2.6" stroke-linecap="round"/>`)
  const plane =
    '<path d="M-330 -13C-300 -20 -270 -6 -240 -13C-210 -20 -180 -6 -150 -13V17C-180 24 -210 10 -240 17C-270 24 -300 10 -330 17Z" fill="#fff"/><path d="M-330 -13C-300 -20 -270 -6 -240 -13C-210 -20 -180 -6 -150 -13V-5C-180 2 -210 -12 -240 -5C-270 2 -300 -12 -330 -5ZM-330 9C-300 2 -270 16 -240 9C-210 2 -180 16 -150 9V17C-180 24 -210 10 -240 17C-270 24 -300 10 -330 17Z" fill="#ff5a5f"/><path d="M-150 2L-52 -2" stroke="#3d4b66" stroke-width="1.6"/>' +
    '<path d="M-54 -6C-30 -14 20 -16 40 -10C50 -6 50 6 40 9C16 13 -30 8 -54 0Z" fill="#ffd23f"/><path d="M-54 -4L-64 -26H-50L-36 -8Z" fill="#ff5a5f"/><path d="M-14 0H22L10 12H-20Z" fill="#ff5a5f"/><path d="M0 -14C4 -25 20 -25 24 -13Z" fill="#5fb7e6"/><g class="prop"><path d="M47 -22H51V22H47Z" fill="#3d4b66" opacity=".6"/></g><circle cx="48" r="4" fill="#3d4b66"/>'
  const engine =
    '<g transform="translate(-250 0)">' + times(3, i => `<g transform="translate(${i * 76} 0)"><path d="M0 -36H70V-6H0Z" fill="${['#ffb300', '#2fa8df', '#ff7a59'][i]}"/><path d="M-3 -40H73V-34H-3Z" fill="#fff"/><path d="M8 -28h15v12h-15zM28 -28h15v12h-15zM48 -28h15v12h-15z" fill="#e6f7ff"/><circle cx="16" cy="-4" r="6" fill="#3d3a45"/><circle cx="54" cy="-4" r="6" fill="#3d3a45"/><path d="M70 -8H76" stroke="#3d3a45" stroke-width="3"/></g>`) + '</g>' +
    '<path d="M-22 -46H8V-6H-22Z" fill="#d93a3a"/><path d="M-26 -51H12V-45H-26Z" fill="#3d3a45"/><path d="M-15 -40h16v14h-16z" fill="#e6f7ff"/><path d="M8 -32H50C57 -32 58 -10 50 -8H8Z" fill="#e2453f"/><path d="M34 -32L31 -50H47L44 -32Z" fill="#3d3a45"/><path d="M50 -10L66 -2H46Z" fill="#ffd23f"/><circle cx="-12" cy="-5" r="8" fill="#3d3a45"/><circle cx="14" cy="-4" r="6" fill="#3d3a45"/><circle cx="36" cy="-4" r="6" fill="#3d3a45"/>' +
    at(39, -52, times(4, i => moving('smoke', 3.2, i * 0.8, '<circle r="12" fill="#fff"/>')))

  const kinds = ['sedan', 'van', 'open', 'bus', 'sport', 'sedan', 'truck', 'moped', 'open', 'van']
  const paints = ['#ff5a5f', '#ffc21f', '#17a7c9', '#ff8a3d', '#8f6bdb', '#22b07d', '#f4f7fb', '#ff6fa8']
  const traffic = (count, first, scale) => {
    const things = []
    let x = r(0, 60)
    for (let i = 0; x < 2400 - 180 * scale; i += 1) {
      things.push([x, use(kinds[(i * 3 + first) % kinds.length], 0, 0, scale, paints[(i * 5 + first) % paints.length])])
      x += (2400 / count) * r(0.65, 1.3)
    }
    return things
  }
  // The viaduct: a deck, and tall arches cut out of one wall.
  const SPAN = 100
  const viaduct = () => {
    let wall = `M-20 652H${W + 20}V800H-20Z`
    let shade = ''
    let rim = ''
    for (let x = -60; x < W + 60; x += SPAN) {
      wall += `M${x + 12} 800V712a${SPAN / 2 - 12} 38 0 0 1 ${SPAN - 24} 0V800Z`
      shade += `M${x + 12} 800V712a${SPAN / 2 - 12} 38 0 0 1 ${SPAN / 2 - 12} -38C${x + 30} 682 ${x + 22} 700 ${x + 22} 716V800Z`
      rim += `M${x + 8} 716a${SPAN / 2 - 8} 42 0 0 1 ${SPAN - 16} 0`
    }
    return `<path fill-rule="evenodd" d="${wall}" fill="url(#stone)"/><path d="${shade}" fill="#8a7088" opacity=".55"/><path d="${rim}" stroke="#fff6e6" stroke-width="3" fill="none"/><path d="M-20 646H${W + 20}V658H-20Z" fill="#fff6e6"/><path d="M-20 658H${W + 20}V663H-20Z" fill="#b99aa0"/><path d="${times(34, i => `M${i * 50 - 10} 646v-9h5v9z`)}M-20 636H${W + 20}V639H-20Z" fill="#fff6e6"/>`
  }
  const rower = '<path d="M-52 -6C-30 4 30 4 54 -10C50 8 34 14 18 14H-24C-40 14 -50 6 -52 -6Z" fill="#e8745a"/><path d="M-50 -4C-30 6 30 6 52 -8" stroke="#fff" stroke-width="3" fill="none"/><path d="M-12 2C-14 -18 -6 -26 2 -26C10 -26 14 -14 12 2Z" fill="#fff"/><path d="M-12 -12H13M-12 -5H13" stroke="#3f8fc0" stroke-width="3"/><circle cx="2" cy="-34" r="8" fill="#d99a78"/><path d="M-14 -36H18L10 -39C8 -48 -4 -48 -6 -39Z" fill="#ffd98a"/><g class="oar"><path d="M4 -16L-30 20" stroke="#8a5a36" stroke-width="3.4" stroke-linecap="round"/></g>'
  const duck = '<path d="M-16 -2C-10 -10 4 -8 8 -4C6 -14 10 -20 17 -19C24 -18 24 -10 20 -7C20 4 10 8 -2 8C-14 8 -20 2 -22 -8Z" fill="#fff"/><path d="M23 -14l9 3l-9 3z" fill="#ff9d2e"/><circle cx="18" cy="-14" r="1.7" fill="#3d3a45"/><path d="M-10 0C-4 -6 4 -4 6 0C2 5 -6 5 -10 0Z" fill="#dfe9f2"/>'
  // A great tree that frames the picture, with a swing on its long branch.
  const leaves = (list, color) => `<path d="${list.map(([x, y, s]) => `M${x - s} ${y}a${s} ${s} 0 1 0 ${s * 2} 0a${s} ${s} 0 1 0 -${s * 2} 0`).join('')}" fill="${color}"/>`
  const oak =
    '<path d="M-30 1020C10 900 16 700 -6 470L70 440C76 560 80 640 84 700C92 820 100 930 150 1020Z" fill="#6f4a3a"/><path d="M40 452L70 440C76 560 80 640 84 700C92 820 100 930 150 1020H100C60 900 50 640 40 452Z" fill="#573a34"/><path d="M60 560C150 500 270 480 410 500C290 500 180 540 76 640Z" fill="#6f4a3a"/>' +
    moving('sway', 8, 2, leaves([[20, 380, 150], [170, 400, 110], [290, 430, 84], [390, 470, 52], [-20, 240, 130], [130, 270, 110], [40, 130, 90]], '#2f8a62') + leaves([[0, 350, 118], [150, 372, 82], [276, 408, 60], [380, 456, 34], [-10, 220, 100], [116, 246, 80], [30, 110, 64]], '#4fb06a') + leaves([[-20, 322, 72], [128, 346, 46], [262, 390, 34], [90, 224, 44], [16, 92, 34]], '#8fd07a'))
  const swing =
    '<g class="swing"><path d="M-22 0V300M22 0V300" stroke="#a87a52" stroke-width="3"/><path d="M-30 300H30V308H-30Z" fill="#8a5a36"/><path d="M-10 300C-14 270 -10 250 4 248C18 250 20 280 16 300Z" fill="#ffc94a"/><path d="M0 298L34 300L44 326M8 298L40 296L54 318" stroke="#d99a78" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M6 262L22 240M0 262L-20 244" stroke="#d99a78" stroke-width="6" stroke-linecap="round"/><circle cx="4" cy="234" r="14" fill="#d99a78"/><path d="M-12 238C-16 214 18 210 20 228C10 226 0 226 -4 236C-12 252 -26 250 -34 256C-28 246 -20 244 -12 238Z" fill="#7a3b2a"/></g>'
  const bike = '<g fill="none"><circle cx="-44" cy="-28" r="27" stroke="#3d4b66" stroke-width="4"/><circle cx="44" cy="-28" r="27" stroke="#3d4b66" stroke-width="4"/><path d="M-44 -28L-20 -70H28L2 -28ZM-20 -70L2 -28M28 -70L44 -28M28 -70L24 -90H40M-24 -80L-20 -70" stroke="#e8745a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-36 -82H-12" stroke="#7a5236" stroke-width="7" stroke-linecap="round"/></g><path d="M34 -90H66L60 -64H40Z" fill="#c98a4b"/><circle cx="42" cy="-94" r="8" fill="#ff9dc0"/><circle cx="54" cy="-98" r="8" fill="#ffd84a"/><circle cx="63" cy="-92" r="7" fill="#fff"/>'

  return svg({
    vars: [],
    css:
      FLAP +
      '@keyframes sway{from{transform:rotate(-1.6deg)}to{transform:rotate(1.8deg)}}.sway{animation:sway 4s ease-in-out infinite alternate}' +
      '@keyframes swing{from{transform:rotate(-15deg)}to{transform:rotate(17deg)}}.swing{animation:swing 1.9s ease-in-out infinite alternate}' +
      '@keyframes oar{from{transform:rotate(-16deg)}to{transform:rotate(22deg)}}.oar{transform-origin:4px -16px;animation:oar 1.5s ease-in-out infinite alternate}' +
      '@keyframes graze{0%,40%{transform:rotate(0)}55%,90%{transform:rotate(34deg)}100%{transform:rotate(0)}}.graze{transform-origin:16px -16px;animation:graze 6s ease-in-out infinite}' +
      '@keyframes wing{from{transform:scaleX(1)}to{transform:scaleX(.25)}}.wing{animation:wing .3s ease-in-out infinite alternate}' +
      '@keyframes flit{0%{transform:translate(0,0)}25%{transform:translate(60px,-50px)}50%{transform:translate(120px,-10px)}75%{transform:translate(50px,-80px)}100%{transform:translate(0,0)}}.flit{animation:flit 11s ease-in-out infinite}' +
      '@keyframes prop{to{transform:scaleY(-1)}}.prop{animation:prop .4s linear infinite alternate}' +
      '@keyframes burn{0%,70%,100%{opacity:.15;transform:scale(.7)}78%,92%{opacity:1;transform:scale(1.2)}}.burn{transform-origin:0 74px;animation:burn 6s ease-in-out infinite}' +
      '@keyframes smoke{from{transform:translate(0,0) scale(.4);opacity:.95}to{transform:translate(-90px,-64px) scale(1.9);opacity:0}}.smoke{animation:smoke 3.2s ease-out infinite}' +
      '@keyframes floaty{from{transform:translate(-22px,16px)}to{transform:translate(22px,-20px)}}.floaty{animation:floaty 13s ease-in-out infinite alternate}' +
      '@keyframes fall{from{transform:translateY(-34px)}to{transform:translateY(34px)}}.fall{animation:fall 1.6s linear infinite}' +
      passing('plane', -120, 2100, -30, 74) +
      passing('puffer', -120, 2000, 0, 82),
    defs:
      depth('sky', 0, 640, [0, '#2f9fe0'], [0.4, '#7fd0f2'], [0.75, '#cdeff5'], [1, '#fff0d2']) +
      depth('m0', 420, 640, [0, '#9cc7e6'], [1, '#d8ecee']) +
      depth('h1', 520, 700, [0, '#9edbc0'], [1, '#d3efc4']) +
      depth('h2', 560, 760, [0, '#6cc79a'], [1, '#b4e29c']) +
      depth('h3', 700, 900, [0, '#7fcf74'], [1, '#4fae6a']) +
      depth('h4', 930, H, [0, '#4fae5f'], [1, '#24805a']) +
      depth('river', 640, H, [0, '#d8f6f2'], [0.3, '#7fd8e2'], [1, '#2f9cc0']) +
      depth('stone', 646, 800, [0, '#f7dfc2'], [1, '#dcb8a8']) +
      glow('halo', [0, '#fff8cc', 0.95], [0.25, '#ffeeb0', 0.5], [1, '#ffe9a0', 0]) +
      lit('sun', 0.4, 0.36, [0, '#fffbe0'], [0.7, '#ffe27a'], [1, '#ffc94a']) +
      down('spray', [0, '#fff', 0.9], [1, '#fff', 0.1]) +
      cloudDefs('#ffffff', '#c4e2f2') +
      '<clipPath id="falls"><path d="M1296 470H1330V640H1296Z"/></clipPath>' +
      vehicles({ glass: '#d7f3ff', tire: '#333a4d', hub: '#e9eef5', head: '#fff3b0', tail: '#e23b3b', shade: '#1b2b44' }),
    body:
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>` +
      at(1400, 176, `<circle r="400" fill="url(#halo)"/>${[[150, 0.2], [118, 0.34]].map(([size, a], i) => `<circle class="breathe" r="${size}" fill="#fff6c4" opacity="${a}" ${pace(6, i * 2)}/>`).join('')}<circle r="86" fill="url(#sun)"/>`) +
      lane(0, 'west', 300, 70, Array.from({ length: 6 }, (_, i) => [400 * i + r(0, 160), use('cloud', 0, r(110, 300), r(0.5, 0.8))])) +
      at(0, 118, moving('plane', 46, 12, plane)) +
      // Heaped clouds along the horizon, the peaks, a waterfall.
      lane(0, 'west', 420, 120, Array.from({ length: 7 }, (_, i) => [343 * i + r(0, 80), use('cloud', 0, r(598, 640), r(1.8, 2.6))])) +
      '<path d="M-20 660V560L90 470L170 530L300 420L420 540L520 480L640 580L760 500L880 590L1010 470L1120 540L1240 400L1360 510L1460 440L1620 560V660Z" fill="url(#m0)"/><path d="M300 420L420 540L380 530L350 548L318 520L290 540L262 452ZM1240 400L1360 510L1316 502L1290 530L1256 496L1222 520L1196 445ZM1010 470L1066 505L1040 520L1008 504L982 520L964 509ZM90 470L142 509L112 518L84 502L56 512L48 505Z" fill="#fff" opacity=".85"/>' +
      hill([[-20, 610], [240, 548], [560, 640], [880, 590], [1130, 610], [1330, 480], [1620, 520]], 'url(#h1)') +
      '<path d="M1290 640C1284 580 1286 520 1296 484H1330C1342 520 1344 580 1340 640Z" fill="#7fb8a8"/><path d="M1296 484H1330V640H1296Z" fill="#7fd8e2"/><g clip-path="url(#falls)"><g class="fall"><path d="M1301 440v60M1301 520v60M1301 600v60M1311 420v80M1311 520v50M1311 590v80M1321 450v50M1321 520v80M1321 620v50" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></g><ellipse class="breathe" cx="1313" cy="642" rx="46" ry="13" fill="#fff" opacity=".8" style="animation-duration:2s"/>' +
      hill([[-20, 640], [180, 590], [520, 690], [880, 660], [1180, 680], [1400, 600], [1620, 560]], 'url(#h2)') +
      field([388, 640], [560, 676], [640, 800], [250, 800], 16, ['#a58be0', '#c3aef0', '#7fc98a'], -14) +
      field([1040, 664], [1250, 640], [1420, 800], [960, 800], 14, ['#f7d676', '#ffe9a0', '#e8bb58'], 16) +
      field([110, 604], [250, 612], [236, 760], [30, 760], 9, ['#8fd98a', '#6cc47e'], -8) +
      cypress(330, 640, 0.7) + cypress(352, 650, 0.86) + cypress(372, 652, 0.66) + cypress(1000, 668, 0.7) + cypress(1022, 672, 0.9) +
      house(1384, 622, 56, 38, '#fff1d6', '#e8745a') + house(1530, 580, 60, 44, '#ffdf9e', '#d9603f') + at(1462, 600, church, 0.95) + house(1424, 640, 50, 34, '#ffffff', '#3f8f9f') + house(1556, 634, 58, 38, '#ffd3c2', '#e8745a') + cypress(1376, 624, 0.8) + cypress(1522, 632, 0.9) +
      at(1128, 664, mill, 0.82) +
      // The river comes down the valley and under everything.
      '<path d="M700 690C760 700 860 706 850 730C838 760 660 770 640 820C620 880 560 940 470 1020H1130C1110 940 1050 890 960 850C900 822 900 790 930 760C960 730 900 700 800 688Z" fill="url(#river)"/>' +
      times(24, i => { const t = r(0, 1) ** 0.6; const y = 716 + 270 * t; return `<path class="glint" d="M${n(780 + r(-1, 1) * (50 + 190 * t))} ${n(y)}h${n(r(18, 30) + 60 * t)}" stroke="#fff" stroke-width="${n(1.6 + 1.8 * t)}" stroke-linecap="round" ${pace(r(2.4, 5), r(0, 5))}/>` }) +
      viaduct() + at(0, 647, moving('puffer', 44, 15, engine)) +
      `<path d="M640 800H930V808C900 822 660 822 640 808Z" fill="url(#river)"/>` +
      hill([[-20, 790], [240, 776], [470, 800], [655, 846]], 'url(#h3)').replace(`V${H + 20}Z`, `C650 890 560 950 440 ${H + 20}Z`) +
      `<path d="M${W + 20} ${H + 20}V770C1500 760 1300 776 1150 790C1040 800 960 812 940 846C980 890 1100 940 1150 ${H + 20}Z" fill="url(#h3)"/>` +
      tree(470, 836, 0.9, '#3a9a6a', '#7fd07a') + tree(540, 850, 0.66, '#4fae6a', '#9fdc80') + tree(1090, 836, 0.8, '#3a9a6a', '#7fd07a') + tree(1170, 822, 1.05, '#4fae6a', '#9fdc80') + tree(1580, 800, 1.2, '#3a9a6a', '#7fd07a') +
      sheep(1260, 826, 0.95, 0) + sheep(1330, 846, 1.1, 1) + sheep(1430, 824, 0.9, 2) + sheep(1500, 850, 1.1, 3) + sheep(400, 846, 1, 1.4) +
      at(800, 852, moving('drift', 40, 8, moving('bob', 3, 0, rower)), 0.85) +
      // Everybody's balloon is up.
      at(560, 214, moving('floaty', 19, 3, balloon('#3f8fc0', '#fff6e6', '#ffc94a')), 0.42) +
      at(1080, 300, moving('floaty', 17, 9, balloon('#16a5a0', '#fff6e6', '#ff8f6b')), 0.52) +
      at(1240, 180, moving('floaty', 21, 13, balloon('#ffc94a', '#ff8f6b', '#fff6e6')), 0.36) +
      at(1478, 390, moving('floaty', 12, 2, balloon('#e8574f', '#ffc94a', '#fff6e6')), 1.16) +
      lane(270, 'east', 60, 22, [0, 1, 2, 3, 4].map(i => [300 + i * 38, at(0, Math.abs(i - 2) * 16, bird('#33557a', 0.42 + i * 0.04, i * 0.13))]).concat([0, 1, 2].map(i => [1500 + i * 46, at(0, 90 + i * 14, bird('#33557a', 0.5, i * 0.2))]))) +
      // The road, and its low bridge over the water.
      `<path d="M-20 ${ROAD - 14}H${W + 20}V${ROAD + 58}H-20Z" fill="#f1ddc6"/><path fill-rule="evenodd" d="M520 ${ROAD + 50}H1080V990H520ZM556 990V966a66 32 0 0 1 132 0V990ZM734 990V966a66 32 0 0 1 132 0V990ZM912 990V966a66 32 0 0 1 132 0V990Z" fill="url(#stone)"/><path d="M556 966a66 32 0 0 1 132 0M734 966a66 32 0 0 1 132 0M912 966a66 32 0 0 1 132 0" stroke="#fff6e6" stroke-width="4" fill="none"/>` +
      `<path d="M-20 ${ROAD - 8}H${W + 20}V${ROAD + 52}H-20Z" fill="#7f8aa6"/><path d="M0 ${ROAD + 21}H${W}" stroke="#fff" stroke-opacity=".85" stroke-width="3" stroke-dasharray="34 30"/>` +
      lane(ROAD + 14, 'west', 26, 6, traffic(8, 2, 0.62)) +
      lane(ROAD + 47, 'east', 21, 11, traffic(6, 5, 0.86)) +
      `<path d="M500 ${ROAD + 50}H1100V${ROAD + 60}H500ZM500 ${ROAD + 66}H1100V${ROAD + 70}H500Z${times(13, i => `M${502 + i * 49} ${ROAD + 50}h8v20h-8z`)}" fill="#fff6e6"/>` +
      `<path d="M-20 ${H + 20}V930C120 924 300 926 420 940C500 952 540 980 560 ${H + 20}ZM${W + 20} ${H + 20}V926C1480 922 1300 926 1180 940C1100 952 1060 980 1040 ${H + 20}Z" fill="url(#h4)"/>` +
      at(720, 994, moving('drift', 30, 3, moving('bob', 2.6, 0, duck))) + at(800, 996, moving('drift', 34, 12, moving('bob', 3, 1, duck)), 0.8) +
      times(40, i => { const x = i % 2 ? r(20, 480) : r(1120, 1590); return `<circle cx="${n(x)}" cy="${n(r(952, 994))}" r="${n(r(2.4, 5))}" fill="${['#fff', '#ffe27a', '#ff9dc0', '#c3aef0'][i % 4]}"/>` }) +
      oak + at(356, 500, swing) +
      at(1296, 994, bike, 1.05) +
      [[1398, 1024, 0.84], [1462, 1010, 1.02], [1524, 1022, 0.9], [1580, 1006, 1.12], [1432, 1040, 0.7]].map(([x, y, s], i) => sunflower(x, y, s, i)).join('') +
      at(430, 930, butterfly('#ff8f6b', 0), 0.7) + at(1220, 940, butterfly('#ffc94a', 1), 0.7) + at(1350, 800, butterfly('#5b8def', 2), 0.6),
  })
}
