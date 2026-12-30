// Down in the street of a wet, crowded city: traffic comes out of the haze and
// passes on both sides, and overhead.
import { at, calm, depth, down, edge, glow, H, lane, moving, n, pace, passing, seeded, shape, stars, svg, times, W } from './kit.js'
import { levels, sign } from './scene-neon.js'

const CX = 800
const CY = 600

export function cyberpunk() {
  const r = seeded(60413)

  // Five blocks a side, the nearest darkest. Each shows its front, and a sliver of
  // the side that runs away toward the haze.
  const blocks = [
    { d: 118, top: 236, base: 648, front: '#12514f', side: '#1c6f69', cell: 3, chance: 0.3 },
    { d: 214, top: 128, base: 690, front: '#0c3b3e', side: '#155552', cell: 4, chance: 0.26 },
    { d: 342, top: 40, base: 752, front: '#08282d', side: '#0f4041', cell: 6, chance: 0.22 },
    { d: 486, top: -30, base: 838, front: '#05191e', side: '#0b2d30', cell: 8, chance: 0.2 },
    { d: 650, top: -30, base: 990, front: '#020c10', side: '#071e22', cell: 11, chance: 0.13 },
  ]
  const block = (b, i, s) => {
    const x = CX + s * b.d
    const next = blocks[i + 1]
    const wide = (next ? next.d : 830) - b.d
    const f = 0.13
    const lit = ['', '', '']
    const gap = b.cell * 0.95
    for (let y = Math.max(b.top, -10) + b.cell * 3; y < b.base - b.cell * 5; y += b.cell * 2 + gap) {
      const floor = r(0, 1) < 0.2 ? 2.4 : r(0.1, 1.1)
      for (let c = 1; c * (b.cell + gap) < wide - b.cell; c += 1) {
        if (r(0, 1) < b.chance * floor) {
          const wx = s > 0 ? x + c * (b.cell + gap) : x - c * (b.cell + gap) - b.cell
          lit[Math.floor(r(0, 2.99))] += `M${Math.round(wx)} ${Math.round(y)}h${b.cell}v${Math.round(b.cell * 1.5)}h-${b.cell}z`
        }
      }
    }
    // Ledges, vents and pipes that break the edge.
    let clutter = ''
    for (let y = b.top + 60; y < b.base - 60; y += r(40, 100)) {
      const out = b.cell * r(0.8, 2)
      clutter += shape([[x, y], [x - s * out, y], [x - s * out, y + b.cell * r(0.8, 2.2)], [x, y + b.cell * 2]])
    }
    const roof = b.top > 0 ? shape([[x + s * wide * 0.2, b.top + 2], [x + s * wide * 0.2, b.top - 26], [x + s * wide * 0.55, b.top - 26], [x + s * wide * 0.55, b.top + 2]]) + `M${n(x + s * wide * 0.7)} ${b.top}v-58h2v58z` : ''

    return (
      `<path d="${shape([[x, b.top], [x - s * b.d * f, b.top + (CY - b.top) * f], [x - s * b.d * f, b.base + (CY - b.base) * f], [x, b.base]])}" fill="${b.side}"/>` +
      `<path d="${shape([[x, b.top], [x + s * 840, b.top], [x + s * 840, b.base + 20], [x, b.base]])}${clutter}${roof}" fill="${b.front}"/>` +
      `<path d="M${x} ${b.top}V${b.base}" stroke="#39e6cf" stroke-opacity="${n(0.5 - i * 0.08)}" stroke-width="1.4"/>` +
      lit.map((d, j) => `<path class="breathe" d="${d}" fill="${['#ffd66b', '#5ff0dc', '#ffb067'][j]}" opacity=".8" ${pace(9 + j * 4, j * 3 + i)}/>`).join('')
    )
  }
  const both = i => block(blocks[i], i, -1) + block(blocks[i], i, 1)

  // Whatever comes toward you starts as a dot at the end of the street. It's drawn
  // where it ends up, around the vanishing point, and grown from there.
  const come = (name, seconds, offset, x, y, inner) => moving(name, seconds, offset, at(x, y, inner))
  const car = color =>
    `<ellipse cy="46" rx="104" ry="13" fill="#000" opacity=".55"/><path d="M-80 34C-84 4 -78 -8 -62 -12L-44 -44C-40 -52 -34 -54 -24 -54H24C34 -54 40 -52 44 -44L62 -12C78 -8 84 4 80 34Z" fill="${color}"/>` +
    '<path d="M-48 -14L-36 -42C-34 -46 -30 -47 -24 -47H24C30 -47 34 -46 36 -42L48 -14Z" fill="#061417"/><path d="M-80 34H-54V48H-78ZM80 34H54V48H78Z" fill="#020607"/><path d="M-30 14H30V22H-30Z" fill="#03090b"/>'
  const facing = color => car(color) + '<circle cx="-60" cy="4" r="52" fill="url(#g-lamp)"/><circle cx="60" cy="4" r="52" fill="url(#g-lamp)"/><path d="M-72 0h24v8h-24zM48 0h24v8h-24z" fill="#fffbe6"/>'
  const leaving = color => car(color) + '<ellipse cx="-60" cy="4" rx="40" ry="26" fill="url(#g-red)"/><ellipse cx="60" cy="4" rx="40" ry="26" fill="url(#g-red)"/><path d="M-74 0h28v7h-28zM46 0h28v7h-28z" fill="#ff4a57"/>'
  const flyer = trim =>
    `<ellipse cy="26" rx="100" ry="22" fill="url(#g-cyan)"/><path d="M-96 6C-92 -8 -70 -12 -52 -14L-30 -34C-24 -38 24 -38 30 -34L52 -14C70 -12 92 -8 96 6L70 20H-70Z" fill="#071a1e"/><path d="M-40 -14L-26 -30H26L40 -14Z" fill="#2fb7ad"/><path d="M-90 8H90" stroke="${trim}" stroke-width="4"/>` +
    '<circle cx="-66" cy="4" r="34" fill="url(#g-lamp)"/><circle cx="66" cy="4" r="34" fill="url(#g-lamp)"/><circle cx="-66" cy="4" r="6" fill="#fffbe6"/><circle cx="66" cy="4" r="6" fill="#fffbe6"/>'

  // A dragon made of light. Every link of it rises and falls a beat after the one
  // before, and that alone is what makes it swim.
  const LINKS = 27
  let along = 0
  const spine = Array.from({ length: LINKS }, (_, i) => {
    const big = i < 3 ? 0.8 + i * 0.09 : 1.06 * (1 - ((i - 3) / LINKS) ** 1.7 * 0.86)
    const x = along
    along += 36 * big
    return { big, x }
  })
  const dragon =
    Array.from({ length: LINKS }, (_, k) => {
      const i = LINKS - 1 - k
      const { big, x } = spine[i]
      const link =
        '<path d="M-23 -26C-8 -34 12 -34 25 -25V24C12 34 -8 34 -23 26C-31 10 -31 -10 -23 -26Z" fill="url(#hide)"/><path d="M-14 -28L6 -62L20 -27Z" fill="#ffd45c" fill-opacity=".85"/><path d="M-20 14C-6 22 12 22 25 14V24C12 34 -8 34 -23 26Z" fill="#ffe9a8" fill-opacity=".8"/><path d="M-12 -18Q0 -4 -12 10M4 -20Q16 -4 4 12" stroke="#ffe9a8" stroke-opacity=".7" stroke-width="2" fill="none"/>' +
        (i === 5 || i === 14 ? '<path d="M-4 22C-10 44 -26 50 -34 66M-34 66l-14 2M-34 66l-8 12M-34 66l5 13" stroke="#ff5a6b" stroke-width="8" stroke-linecap="round" fill="none"/>' : '') +
        (i === LINKS - 1 ? '<path d="M18 0C50 -34 80 -30 104 -50C96 -18 108 -8 126 0C104 6 98 22 104 46C78 30 48 32 18 0Z" fill="#ffd45c" fill-opacity=".85"/>' : '')
      return at(x, 0, `<g class="swim" style="animation-delay:-${Math.round((20 - i * 0.16) * 100) / 100}s">${at(0, 0, link, Math.round(big * 100) / 100)}</g>`)
    }).join('') +
    '<g class="swim" style="animation-delay:-20.2s"><path d="M4 -34C30 -66 54 -62 74 -76C66 -46 52 -30 24 -18ZM10 28C34 44 50 44 66 58C46 62 22 54 2 34Z" fill="#ffd45c" fill-opacity=".9"/>' +
    '<path d="M-10 -30C4 -58 30 -72 58 -76M4 -48C8 -62 10 -72 24 -86" stroke="#ffe9a8" stroke-width="7" stroke-linecap="round" fill="none"/>' +
    '<path d="M22 -28C0 -44 -30 -36 -44 -20L-86 -16C-98 -14 -102 -2 -92 2L-46 6L-84 14C-88 22 -80 28 -70 28L-30 30C0 36 22 28 26 14Z" fill="url(#hide)"/><path d="M-88 2l5 9l6 -8l6 8l6 -7l6 6l8 -9" fill="#fff"/><circle cx="-24" cy="-14" r="8" fill="#fff6c9"/><circle cx="-26" cy="-14" r="3.6" fill="#1a0408"/><path d="M-38 -26L-14 -22" stroke="#7a0f2c" stroke-width="5" stroke-linecap="round"/><circle cx="-88" cy="-8" r="3" fill="#7a0f2c"/>' +
    '<g class="tail" style="transform-origin:-84px 0"><path d="M-86 -12C-126 -30 -136 -4 -176 -22M-84 6C-116 14 -134 40 -170 30" stroke="#ffd45c" stroke-width="3.4" stroke-linecap="round" fill="none"/></g></g>'

  const rain = (count, long, alpha, seconds) => {
    let d = ''
    for (let i = 0; i < count; ) {
      const x = r(-120, 1720)
      if (r(0, 1) < 0.3 + 0.7 * edge(x)) {
        d += `M${Math.round(x)} ${Math.round(r(0, 1000))}l${n(-long * 0.115)} ${long}`
        i += 1
      }
    }
    return `<g class="rain" stroke="#b9fff4" stroke-opacity="${alpha}" stroke-width="1.2" style="animation-duration:${seconds}s"><path d="${d}"/><path d="${d}" transform="translate(115 -1000)"/></g>`
  }
  const walker = (umbrella, i) =>
    moving('step', 0.9, i * 0.3, `<path d="M-46 -112C-44 -150 44 -150 46 -112C36 -120 26 -120 16 -112C8 -120 -8 -120 -16 -112C-26 -120 -36 -120 -46 -112Z" fill="${umbrella}"/><path d="M0 -140V-66" stroke="#010607" stroke-width="3"/><circle cx="4" cy="-94" r="10" fill="#010607"/><path d="M-12 -80C-8 -88 16 -88 20 -80L24 -22H-16ZM-10 -24L-14 2H-4L2 -24ZM10 -24L18 2H26L20 -24Z" fill="#010607"/><path d="M-46 -112C-44 -150 44 -150 46 -112" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/><path d="M20 -80L24 -22" stroke="${umbrella}" stroke-width="2.4"/>`)
  // Machines that sell cans, and the robot that looks after them.
  const machine = (hue, i) =>
    `<ellipse cy="-70" rx="120" ry="120" fill="url(#g-${hue})"/><path d="M-42 0V-154H42V0Z" fill="#06191d"/><path d="M42 0V-154L54 -148V-4Z" fill="#020a0c"/><path d="M-36 -148H36V-128H-36Z" style="fill:var(--${hue})"/><path d="M-34 -122H20V-34H-34Z" fill="#d9fff5" opacity=".92"/>` +
    times(12, k => `<rect x="${-30 + (k % 4) * 12.5}" y="${-117 + Math.floor(k / 4) * 28}" width="9" height="19" rx="2.5" fill="${['#ff3a48', '#1fa89a', '#e0a21e', '#7a3fd0', '#ff3fa0'][(k * 3 + i) % 5]}"/>`) +
    '<path d="M25 -118H35V-96H25ZM-30 -24H16V-10H-30Z" fill="#020a0c"/><circle class="twinkle" cx="30" cy="-84" r="3" fill="#ffe347" style="animation-duration:1.6s"/>'
  const robot =
    '<ellipse cy="2" rx="40" ry="8" fill="#000" opacity=".5"/><path d="M-22 -14H-8V0H-26ZM8 -14H22L26 0H8Z" fill="#1c6f69"/><g class="hover"><path d="M-34 -84C-34 -96 34 -96 34 -84V-24C34 -10 -34 -10 -34 -24Z" fill="#e8d9b0"/><path d="M-34 -84C-34 -96 -10 -94 0 -94V-14C-20 -14 -34 -14 -34 -24Z" fill="#fff" opacity=".28"/><path d="M-20 -66H20V-38H-20Z" fill="#06191d"/><path class="breathe" d="M-14 -52h6l4 -8l6 16l4 -8h8" stroke="#35f5e0" stroke-width="3" fill="none" style="animation-duration:1.4s"/><path d="M-28 -136C-28 -148 28 -148 28 -136V-104C28 -94 -28 -94 -28 -104Z" fill="#e8d9b0"/><path d="M-20 -132H20V-108H-20Z" fill="#06191d"/><g class="peek"><circle cx="-2" cy="-120" r="7" fill="#ff3a48"/><circle cx="-4" cy="-122" r="2.4" fill="#fff"/></g><path d="M0 -144V-158" stroke="#e8d9b0" stroke-width="4"/><circle class="twinkle" cy="-161" r="5" fill="#ffe347" style="animation-duration:1.8s"/><path d="M34 -74C56 -72 60 -92 58 -106M-34 -74C-52 -66 -54 -50 -52 -40" stroke="#b8a878" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M58 -106V-204" stroke="#020a0c" stroke-width="4"/><path d="M0 -180C8 -224 108 -224 116 -180C104 -190 92 -190 80 -181C70 -189 46 -189 36 -181C24 -190 12 -190 0 -180Z" fill="#ff3fa0"/><path d="M0 -180C8 -224 108 -224 116 -180" stroke="#ffc0e0" stroke-width="2.4" fill="none"/></g>'
  const wire = (y, sag, from, to) => `M${from} ${y}Q${(from + to) / 2} ${y + sag} ${to} ${y - 14}`

  return svg({
    vars: [['ink', '#010709'], ['cyan', '#35f5e0'], ['pink', '#ff3fa0'], ['yellow', '#ffe347'], ['red', '#ff3a48'], ['star', '#bdf5ec']],
    css:
      '@keyframes near{0%{transform:scale(.025);opacity:0}12%{opacity:1}100%{transform:scale(1);opacity:1}}' +
      '@keyframes off{0%{transform:scale(1);opacity:1}88%{opacity:1}100%{transform:scale(.025);opacity:0}}' +
      '.near{animation:near 9s cubic-bezier(.7,.02,.95,.45) infinite}.off{animation:off 9s cubic-bezier(.05,.55,.3,.98) infinite}' +
      '@keyframes rain{to{transform:translate(-115px,1000px)}}.rain{animation:rain 2s linear infinite}' +
      '@keyframes tail{from{transform:skewY(-9deg)}to{transform:skewY(9deg)}}.tail{transform-origin:306px 0;animation:tail 1.6s ease-in-out infinite alternate}' +
      '@keyframes step{from{transform:translateY(0)}to{transform:translateY(-5px)}}.step{animation:step .9s ease-in-out infinite alternate}' +
      '@keyframes look{0%,18%{transform:translateX(-20px)}26%,52%{transform:translateX(18px)}60%,100%{transform:translateX(0)}}.look{animation:look 11s ease-in-out infinite}' +
      '@keyframes lid{0%,46%,50%,95%,100%{transform:scaleY(0)}48%,97.5%{transform:scaleY(1)}}.lid{animation:lid 11s linear infinite}' +
      '@keyframes faulty{0%,61%,65%,100%{opacity:1}63%{opacity:.25}80%{opacity:.85}}.faulty{animation:faulty 9s linear infinite}' +
      '@keyframes chase{to{transform:translateY(-44px)}}.chase{animation:chase 1.8s linear infinite}' +
      '@keyframes swim{from{transform:translateY(-44px) rotate(-7deg)}to{transform:translateY(44px) rotate(7deg)}}.swim{animation:swim 2s ease-in-out infinite alternate}' +
      '@keyframes peek{0%,20%{transform:translateX(-8px)}30%,55%{transform:translateX(10px)}65%,100%{transform:translateX(0)}}.peek{animation:peek 7s ease-in-out infinite}' +
      '@keyframes hover{from{transform:translateY(-6px) rotate(-2deg)}to{transform:translateY(6px) rotate(2deg)}}.hover{animation:hover 2.2s ease-in-out infinite alternate}' +
      passing('dragon', 1780, -1080, 60, 100),
    defs:
      depth('sky', 0, 680, [0, '#02080b'], [0.35, '#052128'], [0.75, '#0f5553'], [1, '#2b9a88']) +
      depth('road', 640, H, [0, '#1f7a70'], [0.22, '#0b3436'], [1, '#020a0d']) +
      glow('haze', [0, '#7dffe2', 0.5], [0.3, '#35c9b4', 0.26], [0.65, '#1a8a80', 0.09], [1, '#0f5553', 0]) +
      glow('g-lamp', [0, '#fff6cf', 0.85], [0.3, '#fff1b8', 0.3], [1, '#fff1b8', 0]) +
      ['cyan', 'pink', 'yellow', 'red'].map(c => glow(`g-${c}`, [0, c, 0.42], [0.35, c, 0.14], [1, c, 0]) + down(`w-${c}`, [0, c, 0.4], [1, c, 0])).join('') +
      glow('steam', [0, '#8fe8da', 0.26], [1, '#8fe8da', 0]) + down('hide', [0, '#ff3fa0', 0.95], [0.6, '#ff3a48', 0.85], [1, '#ff8a3c', 0.8]) +
      '<clipPath id="eye"><path d="M-104 0C-60 -58 60 -58 104 0C60 58 -60 58 -104 0Z"/></clipPath><clipPath id="panel"><rect width="66" height="176"/></clipPath>',
    body:
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>` +
      stars(r, 24, 220) +
      both(0) +
      `<circle class="breathe" cx="${CX}" cy="${CY + 10}" r="560" fill="url(#haze)" style="animation-duration:12s"/>` +
      both(1) +
      // Walkways slung between the far blocks.
      `<path d="M586 372H1014V380H586ZM586 372V360M1014 372V360M640 470H960V476H640Z" fill="#0c3b3e"/><path d="M586 372H1014M640 470H960" stroke="#ffd66b" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="3 9"/>` +
      at(CX, CY, come('near', 13, 1, -520, -470, flyer('#ffe347')) + come('near', 13, 7.6, 610, -520, flyer('#ff3fa0')) + come('off', 15, 4, 470, -330, flyer('#35f5e0')) + come('off', 15, 11, -640, -350, flyer('#ff3a48'))) +
      both(2) +
      sign(r, 474, 300, 3, 6, 'yellow', 8) +
      sign(r, 1092, 250, 4, 6, 'red', 9) +
      `<g fill="none" stroke="#010709" stroke-width="2.6"><path d="${wire(120, 90, 440, 1160)}${wire(212, 120, 440, 1160)}${wire(60, 150, 300, 1300)}"/></g>` +
      both(3) +
      sign(r, 318, 396, 4, 9, 'cyan', 10) +
      sign(r, 338, 130, 3, 8, 'red', 7, 'faulty') +
      sign(r, 1236, 470, 4, 8, 'yellow', 9) +
      `<g opacity=".74">${at(0, 236, moving('dragon', 62, 25, dragon))}</g>` +
      // The street, and everything on it.
      `<path d="M${CX - 122} 636H${CX + 122}L${W + 700} ${H + 60}H-700Z" fill="#0a2a2d"/><path d="M${CX - 104} 640L-100 ${H + 60}M${CX + 104} 640L${W + 100} ${H + 60}" stroke="#39e6cf" stroke-opacity=".45" stroke-width="2"/>` +
      `<path d="M${CX - 100} 642H${CX + 100}L${W + 60} ${H + 60}H-60Z" fill="url(#road)"/>` +
      `<path d="M${CX - 34} 642H${CX + 34}L${CX + 520} ${H}H${CX - 520}Z" fill="#7dffe2" opacity=".07"/>` +
      times(16, i => {
        const c = ['cyan', 'yellow', 'red', 'pink'][i % 4]
        const side = i % 2 ? 1 : -1
        const x = CX + side * r(150, 700)
        return `<rect x="${n(x)}" y="${n(700 + Math.abs(x - CX) * 0.2)}" width="${n(r(5, 22))}" height="${n(r(90, 190))}" fill="url(#w-${c})"/>`
      }) +
      at(CX, CY, times(7, i => come('near', 7, i, -2, 400, '<path d="M-16 -90H16L22 0H-22Z" fill="#d9fff5" opacity=".5"/>'))) +
      at(CX, CY, come('off', 10, 2, 330, 330, leaving('#0d3a40')) + come('off', 10, 7, 560, 350, leaving('#3b1524')) + come('near', 9, 0.5, -400, 350, facing('#123c44')) + come('near', 9, 3.7, -640, 360, facing('#4a3a10')) + come('near', 9, 6.4, -330, 330, facing('#3a1230'))) +
      both(4) +
      // A billboard that watches, and one that scrolls.
      at(1524, 318, '<rect x="-60" y="-132" width="150" height="264" rx="4" fill="#031417" stroke="#35f5e0" stroke-opacity=".5" stroke-width="1.6"/>' +
        `<g transform="translate(8 -44) scale(.56)"><g clip-path="url(#eye)"><path d="M-110 -70H110V70H-110Z" fill="#d6fff5"/><g class="look"><circle r="46" fill="#ff3a48"/><circle r="34" fill="none" stroke="#7a0f1c" stroke-width="5" stroke-dasharray="4 6"/><circle r="20" fill="#0a0204"/><circle cx="-12" cy="-14" r="7" fill="#fff"/></g><path class="lid" transform="scale(1 0)" d="M-110 -62H110V62H-110Z" fill="#0b3a3c"/></g><path d="M-104 0C-60 -58 60 -58 104 0C60 58 -60 58 -104 0Z" fill="none" stroke="#35f5e0" stroke-width="5"/></g>` +
        `${levels(r, -44, 112, 12, 7, 74, ['yellow', 'red', 'yellow'], 3)}`) +
      at(48, 210, `<rect x="-5" y="-5" width="76" height="186" rx="4" fill="#031417" stroke="#ff3fa0" stroke-opacity=".6" stroke-width="1.6"/><g clip-path="url(#panel)"><g class="chase">${times(6, i => `<path d="M6 ${i * 44 + 30}L33 ${i * 44}L60 ${i * 44 + 30}V${i * 44 + 42}L33 ${i * 44 + 12}L6 ${i * 44 + 42}Z" fill="#ff3fa0" opacity="${n(0.35 + (i % 2) * 0.5)}"/>`)}</g></g>`) +
      sign(r, 104, 470, 4, 13, 'pink', 8) +
      sign(r, 1476, 640, 3, 12, 'cyan', 11) +
      at(226, 964, machine('cyan', 0)) + at(322, 964, machine('pink', 3)) + at(1366, 976, robot, 1.1) +
      [420, 1240].map((x, i) => at(x, 900, times(4, j => moving('puff', 7, j * 1.75 + i, '<circle r="46" fill="url(#steam)"/>')))).join('') +
      times(16, () => at(r(120, 1480), r(800, 985), `<ellipse class="ring" rx="15" ry="4.5" fill="none" stroke="#b9fff4" stroke-width="1.2" ${pace(r(1.2, 2), r(0, 2))}/>`)) +
      lane(1004, 'east', 170, 40, [[180, walker('#ff3fa0', 0)], [330, walker('#24b8aa', 1)], [1020, walker('#e0c22e', 2)], [1700, walker('#ff3a48', 3)], [2100, walker('#24b8aa', 4)]]) +
      lane(1012, 'west', 140, 90, [[60, walker('#e0c22e', 2)], [800, walker('#ff3fa0', 1)], [1500, walker('#24b8aa', 0)]]) +
      calm('#010709', 0.36) +
      rain(90, 24, 0.2, 2.6) +
      rain(50, 44, 0.24, 1.7),
  })
}
