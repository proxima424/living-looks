// Neon's city at noon: the same big sun, the same drivers, and nothing gray in it.
import { at, depth, down, glow, H, lane, moving, n, pace, passing, seeded, shape, sky, svg, times, use, vehicles, W } from './kit.js'
import { bird, cloudDefs, FLAP } from './scene-sunny.js'
import { glyph } from './scene-neon.js'

const SEA = 640
const SUN = 1330

export function miami() {
  const r = seeded(30511)

  // Far towers, all pale glass.
  let far = ''
  for (let x = 470; x < 1230; ) {
    const w = r(20, 46)
    const tall = r(40, 150) * (1 - 0.35 * Math.abs((x - 850) / 380))
    far += shape(r(0, 1) < 0.3 ? [[x, SEA], [x, SEA - tall + 14], [x + w / 2, SEA - tall], [x + w, SEA - tall + 14], [x + w, SEA]] : [[x, SEA], [x, SEA - tall], [x + w, SEA - tall], [x + w, SEA]])
    x += w + r(-2, 9)
  }

  /** A hotel on the front: a stepped top, a fin with a sign, ribbons of window and awnings. */
  const hotel = (x, w, top, wall, trim, dark, rows, s) => {
    const mid = x + w / 2
    const foot = 846
    const gap = (foot - 96 - top) / rows
    return (
      `<path d="M${x} ${foot}V${top}H${x + w}V${foot}Z" fill="${wall}"/><path d="${shape([[mid - w * 0.32, top + 1], [mid - w * 0.32, top - 18], [mid - w * 0.2, top - 18], [mid - w * 0.2, top - 38], [mid + w * 0.2, top - 38], [mid + w * 0.2, top - 18], [mid + w * 0.32, top - 18], [mid + w * 0.32, top + 1]])}" fill="${wall}"/>` +
      `<path d="M${n(x + w * 0.82)} ${top}H${x + w}V${foot}H${n(x + w * 0.82)}Z" fill="${dark}" opacity=".16"/>` +
      `<path d="M${x - 5} ${top - 3}H${x + w + 5}V${top + 5}H${x - 5}Z" fill="${trim}"/>` +
      times(rows, i => {
        const y = top + 26 + i * gap
        return `<path d="M${x + 10} ${n(y)}H${n(mid - 17)}V${n(y + gap * 0.46)}H${x + 10}ZM${n(mid + 17)} ${n(y)}H${x + w - 10}V${n(y + gap * 0.46)}H${n(mid + 17)}Z" fill="#8be3ee"/><path d="M${x + 10} ${n(y)}H${n(mid - 17)}L${n(mid - 40)} ${n(y + gap * 0.46)}H${x + 10}ZM${n(mid + 17)} ${n(y)}H${n(mid + 46)}L${n(mid + 30)} ${n(y + gap * 0.46)}H${n(mid + 17)}Z" fill="#c9f6f7"/><path d="M${x - 3} ${n(y - 9)}H${n(mid - 13)}V${n(y - 4)}H${x - 3}ZM${n(mid + 13)} ${n(y - 9)}H${x + w + 3}V${n(y - 4)}H${n(mid + 13)}Z" fill="${trim}"/>`
      }) +
      `<path d="M${n(mid - 13)} ${top - 62}H${n(mid + 13)}V${foot - 74}H${n(mid - 13)}Z" fill="${trim}"/><g class="shine" ${pace(3.4, s * 1.3)}><path d="${times(5, i => glyph(r, mid - 7, top - 48 + i * 27, 7))}" fill="none" stroke="${dark}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      `<path d="M${x - 6} ${foot - 74}H${x + w + 6}V${foot - 66}H${x - 6}Z" fill="${dark}"/><path d="M${x + 6} ${foot - 66}H${x + w - 6}V${foot}H${x + 6}Z" fill="#167f95" opacity=".55"/>` +
      times(Math.floor(w / 18), i => `<path d="M${n(x + i * 18)} ${foot - 66}h18v18c0 9 -18 9 -18 0z" fill="${i % 2 ? '#fff' : trim}"/>`)
    )
  }
  const frond = (side, angle, long, fill) =>
    `<path d="M0 0C${n(long * 0.3)} ${n(-long * 0.24)} ${n(long * 0.72)} ${n(-long * 0.2)} ${long} ${n(long * 0.2)}C${n(long * 0.8)} ${n(long * 0.06)} ${n(long * 0.62)} ${n(long * 0.04)} ${n(long * 0.52)} ${n(long * 0.12)}C${n(long * 0.44)} 0 ${n(long * 0.3)} ${n(-long * 0.02)} ${n(long * 0.24)} ${n(long * 0.07)}C${n(long * 0.18)} 0 8 4 0 0Z" transform="${side < 0 ? 'scale(-1 1) ' : ''}rotate(${angle})" fill="${fill}"/>`
  const palmTop =
    [[1, -34, 112], [-1, -30, 116], [1, 30, 100], [-1, 34, 104]].map(([s, a, l]) => frond(s, a, l, '#0b8a78')).join('') +
    [[1, 62, 78], [-1, 66, 80], [1, 6, 122], [-1, 2, 120], [1, -62, 96], [-1, -68, 90]].map(([s, a, l], i) => frond(s, a, l, i % 4 < 2 ? '#10a888' : '#1cc79d')).join('') +
    '<circle cx="-7" cy="5" r="7" fill="#c9743b"/><circle cx="7" cy="7" r="7" fill="#b7622d"/>'
  const palm = (x, y, tall, lean, s, i) =>
    at(x, y, `<path d="M-7 0C-4 ${n(-tall * 0.4)} ${n(lean * 0.4 - 4)} ${n(-tall * 0.75)} ${lean - 3.5} ${-tall}H${lean + 3.5}C${n(lean * 0.4 + 5)} ${n(-tall * 0.75)} 6 ${n(-tall * 0.4)} 9 0Z" fill="#d99a62"/><path d="${times(Math.floor(tall / 22), k => { const t = (k + 0.6) / (tall / 22); return `M${n(lean * t * t - 5)} ${n(-tall * t)}h10` })}" stroke="#b7743f" stroke-width="2.4"/>${at(lean, -tall, moving('sway', 3.6 + (i % 3) * 0.7, i * 1.1, '<use href="#palmtop"/>'))}`, s)
  const parasol = (x, y, a, b, s) =>
    at(x, y, `<ellipse cx="8" cy="2" rx="40" ry="5" fill="#c98f5a" opacity=".45"/><path d="M-1.6 0V-52H1.6V0Z" fill="#fff"/><path d="M-38 -44C-32 -76 32 -76 38 -44Z" fill="${a}"/><path d="M-22 -44C-20 -68 -4 -68 0 -68C4 -68 20 -68 22 -44H8C8 -60 2 -68 0 -68C-2 -68 -8 -60 -8 -44Z" fill="${b}"/><path d="M14 0L36 -12L40 -10L20 2H50V5H12Z" fill="${a}"/>`, s)
  const sail = (a, b) => `<path d="M2 -74C34 -52 42 -26 42 -10H2Z" fill="${a}"/><path d="M-2 -66C-22 -44 -28 -24 -28 -10H-2Z" fill="${b}"/><path d="M-1 -78H1V-4H-1Z" fill="#7a4a3a"/><path d="M-36 -6H46C42 6 34 9 26 9H-20C-28 9 -34 4 -36 -6Z" fill="#fff"/><path d="M-34 0H44" stroke="${a}" stroke-width="3"/>`
  const yacht = '<path d="M-90 -8H92C84 10 74 14 60 14H-70C-82 14 -88 6 -90 -8Z" fill="#fff"/><path d="M-52 -8L-44 -26H34L54 -8ZM-30 -26L-24 -40H14L28 -26Z" fill="#fff"/><path d="M-40 -21H28L36 -13H-44ZM-20 -36H10L17 -30H-24Z" fill="#1a8fb0"/><path d="M-88 1H86" stroke="#ff4f8b" stroke-width="3.4"/>'
  const racer =
    '<path d="M-150 9C-110 -4 -70 2 -34 6C-70 12 -110 14 -150 9Z" fill="#fff" opacity=".9"/><path d="M-40 -2L34 -8L62 -14C56 2 44 10 30 10H-34C-40 8 -42 2 -40 -2Z" fill="#ff4f8b"/><path d="M-36 3H46" stroke="#fff" stroke-width="3"/><path d="M0 -6L12 -20L20 -19L18 -7Z" fill="#8be3ee"/><circle cx="-6" cy="-14" r="5" fill="#7a4a3a"/><path d="M-12 -4C-12 -11 0 -11 0 -4Z" fill="#ffd23f"/>' +
    '<path d="M-34 -2L-232 -196M-34 -2L-222 -190" stroke="#7a4a3a" stroke-opacity=".6" stroke-width="1.2"/><g transform="translate(-228 -200)"><path d="M-60 -52C-52 -108 52 -108 60 -52C46 -60 34 -60 22 -52C10 -60 -10 -60 -22 -52C-34 -60 -46 -60 -60 -52Z" fill="#ffd23f"/><path d="M-22 -52C-20 -90 -6 -94 0 -94C6 -94 20 -90 22 -52C10 -60 -10 -60 -22 -52Z" fill="#ff6b57"/><path d="M-58 -53L0 0M-22 -53L0 0M22 -53L0 0M58 -53L0 0" stroke="#7a4a3a" stroke-opacity=".6" stroke-width="1.2"/><circle cy="4" r="5.5" fill="#7a4a3a"/><path d="M-5 10H5L6 26H10L9 40H5L3 28L-3 28L-5 40H-9L-6 24Z" fill="#17a7c9"/></g>'
  const flamingo = (x, y, s, flip, i) =>
    `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M-4 0V-54M8 -54L14 -34L4 -26" stroke="#ff7a9c" stroke-width="3.4" fill="none" stroke-linejoin="round"/><path d="M-34 -66C-24 -88 14 -88 22 -68C22 -54 -8 -48 -34 -66Z" fill="#ff6f97"/><path d="M-34 -66C-22 -74 0 -76 10 -66C-4 -58 -20 -58 -34 -66Z" fill="#ff4f8b"/><g class="nodding" ${pace(3.8, i * 1.4)}><path d="M16 -72C40 -84 12 -104 24 -122C32 -132 46 -126 44 -114" stroke="#ff6f97" stroke-width="7.4" stroke-linecap="round" fill="none"/><path d="M40 -118C50 -118 52 -108 47 -100C44 -106 40 -108 38 -112Z" fill="#fff"/><path d="M47 -100C46 -104 44 -106 42 -108L50 -108Z" fill="#33304a"/><circle cx="37" cy="-120" r="1.9" fill="#33304a"/></g></g>`

  const kinds = ['open', 'sport', 'open', 'sedan', 'moped', 'open', 'van', 'sport', 'open', 'bus']
  const paints = ['#ff4f8b', '#19b8c9', '#ffc21f', '#ff6b57', '#fdfdfd', '#8a63e6', '#12b48e']
  const traffic = (count, first, scale) => {
    const things = []
    let x = r(0, 60)
    for (let i = 0; x < 2400 - 180 * scale; i += 1) {
      things.push([x, use(kinds[(i * 3 + first) % kinds.length], 0, 0, scale, paints[(i * 5 + first) % paints.length])])
      x += (2400 / count) * r(0.65, 1.3)
    }
    return things
  }
  const surf = (y, lead, color, alpha) => {
    let d = `M-140 ${y}`
    for (let x = -140; x < W + 140; x += 80) {
      d += `q40 ${lead} 80 0`
    }
    return `<path d="${d}V${y + 22}H-140Z" fill="${color}" opacity="${alpha}"/>`
  }

  // Three dolphins, each going round a circle that is mostly under water.
  const dolphin = '<path d="M-46 8C-34 -18 10 -30 44 -6L62 -4L48 4C30 12 0 2 -30 12L-52 30L-50 14L-66 6Z" fill="#4a7fb0"/><path d="M44 -6L62 -4L48 4C30 10 6 4 -16 8C6 -4 28 -2 44 -6Z" fill="#dff3fa"/><path d="M-4 -20L-14 -36L10 -20Z" fill="#3a6a9a"/><circle cx="38" cy="-7" r="2" fill="#1d2b44"/>'
  const leap = (x, i, s) => at(x, 764, `<g class="leap" ${pace(5.2, 5.2 - i * 0.5)}>${at(0, -66, dolphin, s)}</g>`)
  const tower =
    '<path d="M-50 0L-36 -56M50 0L36 -56M-18 0L-14 -56M18 0L14 -56M-46 -14H46M-60 0L-108 0L-52 -58" stroke="#fff" stroke-width="5" fill="none"/><path d="M-62 -62H62V-54H-62Z" fill="#fff3dc"/><path d="M-44 -118H44V-62H-44Z" fill="#ff8f9f"/><path d="M16 -118H44V-62H16Z" fill="#e8708a"/><path d="M-32 -106H-2V-84H-32ZM6 -106H34V-84H6Z" fill="#c8f7f7"/><path d="M-58 -118L-44 -142H44L58 -118Z" fill="#19b8c9"/><path d="M-58 -118H58V-112H-58Z" fill="#fff"/><path d="M-60 -76H60" stroke="#fff" stroke-width="4"/><path d="M0 -142V-184" stroke="#fff" stroke-width="3"/><g class="sway"><path d="M1 -184L36 -174L1 -162Z" fill="#ffc21f"/></g>'
  const seaplane =
    '<path d="M-330 -14C-300 -22 -270 -6 -240 -14C-210 -22 -180 -6 -150 -14V18C-180 26 -210 10 -240 18C-270 26 -300 10 -330 18Z" fill="#fff"/><path d="M-316 -6C-296 -10 -284 0 -264 -4M-252 -4C-232 -8 -220 6 -200 2M-190 0C-176 -4 -170 2 -160 0" stroke="#ff4f8b" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M-150 2L-60 -2" stroke="#33304a" stroke-width="1.6"/><path d="M-62 -6C-30 -16 24 -18 46 -10C56 -6 56 6 46 9C16 14 -36 8 -62 0Z" fill="#fff"/><path d="M-62 -4L-74 -30H-58L-40 -9ZM-62 0C-36 8 16 14 46 9L40 2C10 6 -30 2 -62 -4Z" fill="#ff6b57"/><path d="M-26 -24H34V-17H-26Z" fill="#ff6b57"/><path d="M-10 -17V-10M20 -17V-12M-16 10L-20 24M20 10L16 24" stroke="#33304a" stroke-width="2.4"/><path d="M-40 24H34C40 24 40 32 32 32H-32Z" fill="#19b8c9"/><path d="M8 -14H26L30 -8H6Z" fill="#6fdcf0"/><g class="prop"><path d="M54 -20H58V20H54Z" fill="#33304a" opacity=".6"/></g>'
  const skater = (shirt, pants, hair, i) =>
    `<ellipse cy="3" rx="34" ry="5" fill="#33304a" opacity=".16"/><g class="glide" ${pace(1.1, i * 0.5)}><path d="M4 -52L22 -26L10 -4M-2 -52L-18 -28L-38 -20" stroke="#e0a07a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M0 -6H22V2H0ZM-46 -26L-34 -14L-40 -8L-52 -20Z" fill="#fff"/><circle cx="4" cy="5" r="4" fill="#ff4f8b"/><circle cx="18" cy="5" r="4" fill="#ff4f8b"/><circle cx="-50" cy="-12" r="4" fill="#ff4f8b"/><path d="M-12 -64H14L12 -46C4 -42 -6 -42 -12 -48Z" fill="${pants}"/><path d="M-14 -62C-12 -92 -2 -100 10 -98C22 -96 20 -76 14 -62Z" fill="${shirt}"/><path d="M14 -90L36 -78L48 -90M0 -88L-22 -74L-34 -84" stroke="#e0a07a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="14" cy="-112" r="12" fill="#e0a07a"/><path d="M2 -108C-4 -130 26 -132 27 -116C18 -118 12 -118 10 -108C2 -96 -14 -98 -22 -92C-16 -102 -6 -102 2 -108Z" fill="${hair}"/><path d="M16 -114H28V-109H16Z" fill="#33304a"/></g>`
  const cart =
    '<ellipse cy="2" rx="84" ry="7" fill="#33304a" opacity=".16"/><path d="M-60 -70H50V-22H-60Z" fill="#fff"/><path d="M-60 -70H50V-60H-60ZM-60 -30H50V-22H-60Z" fill="#ff8f9f"/><path d="M50 -62H78" stroke="#33304a" stroke-width="4" stroke-linecap="round"/><path d="M-30 -52a10 10 0 0 1 20 0l-10 22z" fill="#ffc21f"/><path d="M-32 -52a12 12 0 0 1 24 0z" fill="#ff4f8b"/><path d="M4 -54h10v18h-10zM22 -54h10v18h-10z" fill="#19b8c9"/><circle cx="-34" cy="-12" r="14" fill="#33304a"/><circle cx="26" cy="-12" r="14" fill="#33304a"/><circle cx="-34" cy="-12" r="6" fill="#fff"/><circle cx="26" cy="-12" r="6" fill="#fff"/><path d="M-4 -70V-140" stroke="#fff" stroke-width="5"/><path d="M-84 -132C-76 -176 68 -176 76 -132C66 -124 54 -124 44 -132C34 -124 22 -124 12 -132C2 -124 -10 -124 -20 -132C-30 -124 -42 -124 -52 -132C-62 -124 -74 -124 -84 -132Z" fill="#19b8c9"/><path d="M-52 -132C-50 -164 -26 -166 -4 -166C-14 -160 -20 -148 -20 -132C-30 -124 -42 -124 -52 -132ZM12 -132C12 -148 6 -160 -4 -166C20 -166 42 -164 44 -132C34 -124 22 -124 12 -132Z" fill="#fff"/>'

  return svg({
    vars: [],
    css:
      FLAP +
      '@keyframes sway{from{transform:rotate(-4deg)}to{transform:rotate(4.5deg)}}.sway{animation:sway 4s ease-in-out infinite alternate}' +
      '@keyframes nodding{0%,45%{transform:rotate(0)}60%,85%{transform:rotate(12deg)}100%{transform:rotate(0)}}.nodding{transform-origin:16px -72px;animation:nodding 5s ease-in-out infinite}' +
      '@keyframes shine{from{opacity:.55}to{opacity:1}}.shine{animation:shine 3s ease-in-out infinite alternate}' +
      '@keyframes wash{from{transform:translate(-40px,-5px)}to{transform:translate(40px,7px)}}.wash{animation:wash 6s ease-in-out infinite alternate}' +
      '@keyframes leap{0%{transform:rotate(-100deg)}52%{transform:rotate(100deg)}100%{transform:rotate(260deg)}}.leap{animation:leap 5.2s linear infinite}' +
      '@keyframes prop{to{transform:scaleY(-1)}}.prop{animation:prop .4s linear infinite alternate}' +
      '@keyframes glide{from{transform:rotate(-3deg) translateY(0)}to{transform:rotate(4deg) translateY(-4px)}}.glide{animation:glide 1.1s ease-in-out infinite alternate}' +
      passing('seaplane', -120, 2100, -20, 76) +
      passing('racer', -100, 2060, 0, 62) +
      passing('yacht', 1760, -200, 0, 94),
    defs:
      `<clipPath id="above"><path d="M0 ${SEA}H${W}V730H0Z"/></clipPath>` +
      depth('sky', 0, SEA, [0, '#1fb6e8'], [0.4, '#6fdcf0'], [0.72, '#d5f4ea'], [0.88, '#ffe9c4'], [1, '#ffcfae']) +
      depth('sea', SEA, 772, [0, '#12a9c4'], [0.5, '#2cc8cf'], [1, '#8bead8']) +
      depth('sand', 756, 850, [0, '#ffe9bd'], [1, '#ffd694']) +
      depth('far', 480, SEA, [0, '#86cfe6'], [1, '#c5e9ea']) +
      down('s1', [0, '#ffe27a'], [1, '#ffae5c']) +
      glow('halo', [0, '#fff3c0', 0.85], [0.4, '#ffe6a6', 0.35], [1, '#ffe6a6', 0]) +
      `<g id="palmtop">${palmTop}</g>` +
      cloudDefs('#ffffff', '#ffd6cc') +
      vehicles({ glass: '#c9f6f7', tire: '#33304a', hub: '#ffffff', head: '#fff3b0', tail: '#e0334a', shade: '#33304a' }),
    body:
      sky +
      // The sun in flat rings, breathing outward.
      at(SUN, 430, '<circle r="470" fill="url(#halo)"/>' + [[236, 0.2], [198, 0.3], [164, 0.45]].map(([size, alpha], i) => `<circle class="breathe" r="${size}" fill="#fff1b0" opacity="${alpha}" ${pace(5, i * 1.6)}/>`).join('') + '<circle r="132" fill="url(#s1)"/>') +
      lane(0, 'west', 230, 60, Array.from({ length: 6 }, (_, i) => [i * 400 + r(0, 160), use('cloud', 0, r(110, 380), r(0.6, 1.15))])) +
      lane(250, 'east', 54, 12, [0, 1, 2, 3].map(i => [260 + i * 60, at(0, (i % 2) * 26 + i * 8, bird('#ffffff', 0.55 + i * 0.05, i * 0.2), 1.25)]).concat([0, 1, 2].map(i => [1480 + i * 66, at(0, 60 + (i % 2) * 30, bird('#ffffff', 0.6, i * 0.3), 1.1)]))) +
      lane(0, 'west', 420, 90, Array.from({ length: 7 }, (_, i) => [343 * i + r(0, 80), use('cloud', 0, r(600, 632), r(1.6, 2.5))])) +
      at(0, 150, moving('seaplane', 50, 13, seaplane)) +
      `<path d="${far}" fill="url(#far)"/>` +
      `<rect y="${SEA}" width="${W}" height="140" fill="url(#sea)"/>` +
      times(26, () => `<path class="glint" d="M${n(r(300, 1400))} ${n(r(SEA + 8, 744))}h${n(r(26, 80))}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" ${pace(r(2.4, 5), r(0, 5))}/>`) +
      times(12, i => `<path class="glint" d="M${n(SUN - 60 + r(-50, 50))} ${n(SEA + 8 + i * 8)}h${n(r(60, 130))}" stroke="#ffe27a" stroke-width="3.4" stroke-linecap="round" ${pace(r(2, 4), r(0, 4))}/>`) +
      at(0, 662, moving('yacht', 90, 34, moving('bob', 4, 0, yacht))) +
      lane(678, 'west', 150, 60, [[200, moving('rock', 4, 0, sail('#ff6b57', '#fff'))], [980, moving('rock', 4.6, 2, sail('#ffc21f', '#fff'))], [1700, moving('rock', 3.8, 1, sail('#ff4f8b', '#fff'))], [2100, moving('rock', 4.2, 3, sail('#8a63e6', '#fff'))]]) +
      at(0, 720, moving('racer', 30, 8, racer)) +
      `<g clip-path="url(#above)">${leap(660, 0, 0.8)}${leap(726, 1, 0.66)}${leap(1010, 5, 0.74)}</g>` +
      moving('wash', 5, 0, surf(746, -10, '#c8f7ea', 0.9)) + moving('wash', 6.4, 2, surf(758, 12, '#fff', 0.95)) +
      `<path d="M-20 768C300 758 700 776 1000 766C1300 758 1500 770 ${W + 20} 762V860H-20Z" fill="url(#sand)"/>` +
      parasol(420, 806, '#ff4f8b', '#fff', 0.9) + parasol(560, 826, '#19b8c9', '#fff', 1) + parasol(724, 808, '#ffc21f', '#fff', 0.84) + parasol(912, 824, '#ff6b57', '#fff', 1) + parasol(1080, 806, '#8a63e6', '#fff', 0.86) + parasol(1220, 826, '#19b8c9', '#fff', 1) +
      at(824, 822, tower, 0.86) +
      palm(498, 850, 190, 22, 0.8, 1) + palm(1136, 850, 178, -20, 0.8, 4) +
      hotel(-14, 128, 392, '#ff8f9f', '#fff3dc', '#d1345b', 7, 0) +
      hotel(118, 132, 506, '#ffd76a', '#ffffff', '#e8743b', 5, 1) +
      hotel(254, 112, 588, '#5fd8c4', '#fff3dc', '#0f8f8a', 4, 2) +
      hotel(1436, 118, 540, '#ffb27a', '#ffffff', '#d9533a', 5, 3) +
      hotel(1558, 110, 440, '#b79bf2', '#fff3dc', '#6a42c2', 6, 4) +
      // The strip.
      `<path d="M-20 846H${W + 20}V860H-20Z" fill="#fff3dc"/><path d="M-20 858H${W + 20}V936H-20Z" fill="#8f8fb0"/><path d="M-20 858H${W + 20}V862H-20Z" fill="#6f6f96"/><path d="M0 897H${W}" stroke="#ffe27a" stroke-width="3" stroke-dasharray="34 30"/>` +
      lane(888, 'west', 23, 6, traffic(9, 3, 0.68)) +
      lane(926, 'east', 18, 11, traffic(7, 1, 0.94)) +
      `<path d="M-20 936H${W + 20}V${H + 20}H-20Z" fill="#ffd3c2"/><path d="M-20 936H${W + 20}V944H-20Z" fill="#fff3dc"/><path d="${times(34, i => `M${i * 50 - 40} 944l-24 80h24l24 -80z`)}" fill="#ffb7a8"/>` +
      lane(978, 'east', 34, 8, [[200, skater('#19b8c9', '#ffc21f', '#7a3b2a', 0)], [1300, skater('#ff4f8b', '#8a63e6', '#33304a', 1)], [1420, skater('#ffc21f', '#19b8c9', '#ffb27a', 2)], [2200, skater('#8a63e6', '#ff6b57', '#7a3b2a', 3)]]) +
      at(1300, 992, cart, 0.94) +
      palm(58, 1010, 500, 36, 1.12, 0) + palm(1552, 1010, 470, -40, 1.16, 3) + palm(330, 1006, 330, -22, 0.92, 5) +
      flamingo(170, 992, 0.92, false, 0) + flamingo(248, 1000, 0.78, true, 1) + flamingo(1470, 996, 0.9, true, 2),
  })
}
