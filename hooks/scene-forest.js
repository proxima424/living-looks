// A lake under the northern lights: a cabin with somebody home, a fire on the far
// bank, a stag at the water's edge and one canoe going across.
import { across, at, calm, depth, down, edge, glow, H, lit, moving, n, pace, passing, seeded, shape, stars, svg, times, W } from './kit.js'

const SHORE = 690

/** A pine in two tones: the whole tree, and the side the lights fall on. */
function pine(r, x, base, height, wide, tiers) {
  const top = base - height
  const side = sign => {
    const points = []
    for (let i = 1; i <= tiers; i += 1) {
      const t = i / tiers
      const reach = (wide / 2) * t ** 0.85 * r(0.8, 1.1)
      const y = top + height * 0.94 * t
      points.push([x + sign * reach, y + height * 0.014])
      if (i < tiers) {
        points.push([x + sign * reach * r(0.3, 0.44), y - (height / tiers) * 0.12])
      }
    }
    return points
  }
  const trunk = Math.max(1, wide * 0.035)
  const left = side(-1)
  const right = side(1)

  return {
    all: shape([[x, top], ...right, [x + trunk, base - height * 0.05], [x + trunk, base + 6], [x - trunk, base + 6], [x - trunk, base - height * 0.05], ...left.slice().reverse()]),
    lit: s => shape([[x, top], ...(s < 0 ? left : right).map(([px, py], i) => [i % 2 ? px * 0.8 + x * 0.2 : px, py]), [x + s * trunk, base - height * 0.06], ...times2(tiers, i => [x + s * wide * 0.07 * (i % 2 ? 2.2 : 0.6) * (1 - i / tiers), base - height * 0.06 - (height * 0.9 * i) / tiers])]),
  }
}
const times2 = (count, make) => Array.from({ length: count }, (_, i) => make(i))

export function forest() {
  const r = seeded(4127)

  // A curtain of light is pleated: strips side by side, each a little brighter
  // or dimmer than the next, their feet all along one slow curve. They brighten
  // in runs, one after the other, so a wave of light travels down it.
  const curtain = (fill, y, sway, tall, lead, strength, step) => {
    const foot = x => y + sway * Math.sin((x / W) * 5.4 + lead) + sway * 0.42 * Math.sin((x / W) * 13 + lead * 1.7)
    let out = ''
    let run = ''
    let count = 0
    for (let x = -120; x < W + 120; x += step) {
      const high = tall * (0.72 + 0.3 * Math.sin((x / W) * 17 + lead * 3) + r(-0.1, 0.1))
      const light = strength * (0.42 + 0.58 * edge(x)) * (0.74 + 0.26 * Math.sin(count * 0.7 + lead)) * r(0.86, 1.08)
      run += `<path d="M${x} ${Math.round(foot(x))}L${x + step + 1} ${Math.round(foot(x + step))}V${Math.round(foot(x) - high)}H${x}Z" opacity="${n(light * 10) / 10}"/>`
      count += 1
      if (count % 8 === 0) {
        out += `<g class="breathe" ${pace(5.5, 60 - count * 0.55)}>${run}</g>`
        run = ''
      }
    }
    return `<g class="drift" ${pace(46 + lead * 4, lead * 9)}><g fill="url(#${fill})">${out}${run}</g></g>`
  }

  // Peaks: a dark body, a face turned to the light, and snow that keeps to both.
  const peak = (x, top, wide, base) => {
    const h = base - top
    const zig = [[0, 0], [0.05, 0.1], [-0.02, 0.2], [0.07, 0.34], [0.01, 0.48], [0.12, 0.7], [0.06, 1]].map(([a, b]) => [x + a * wide, top + b * h])
    const slope = (s, t) => [x + s * wide * 0.5 * t ** 1.08, top + h * t]
    const snowL = [[x, top], slope(-1, 0.12), slope(-1, 0.34), [x - wide * 0.11, top + h * 0.28], [x - wide * 0.085, top + h * 0.42], [x - wide * 0.045, top + h * 0.3], zig[3], zig[2], zig[1]]
    const snowR = [[x, top], zig[1], zig[2], zig[3], [x + wide * 0.09, top + h * 0.46], [x + wide * 0.115, top + h * 0.3], [x + wide * 0.15, top + h * 0.42], slope(1, 0.36), slope(1, 0.14)]
    return (
      `<path d="${shape([[x, top], slope(-1, 0.2), slope(-1, 0.5), slope(-1, 1), slope(1, 1), slope(1, 0.5), slope(1, 0.2)])}" fill="url(#rock)"/>` +
      `<path d="${shape([[x, top], slope(-1, 0.2), slope(-1, 0.5), slope(-1, 1), ...zig.slice(1).reverse()])}" fill="#3f8f8c" opacity=".3"/>` +
      `<path d="${shape(snowL)}" fill="#c8f7ea" opacity=".85"/><path d="${shape(snowR)}" fill="#6fa9b8" opacity=".6"/>`
    )
  }
  const row = (step, base, low, high, lift, tiers) => {
    let d = ''
    for (let x = -20; x < W + 20; x += step * r(0.55, 1.45)) {
      const height = r(low, high) * (1 + lift * edge(x) ** 2.2)
      d += pine(r, x, base + r(-2, 5), height, height * r(0.32, 0.44), tiers).all
    }
    return d
  }
  const far = row(17, 654, 22, 46, 0.5, 3)
  const mid = row(30, SHORE, 44, 92, 0.9, 5)
  const tree = (x, base, height, wide, tiers, s) => {
    const one = pine(r, x, base, height, wide, tiers)
    return `<path d="${one.all}" fill="#030c11"/><path d="${one.lit(s)}" fill="#0f3a3b" opacity=".8"/>`
  }

  const cabin =
    '<path d="M-86 0V-62H86V0Z" fill="#2a1a16"/><path d="M-86 -52H86M-86 -40H86M-86 -28H86M-86 -16H86M-86 -4H86" stroke="#4a2c20" stroke-width="3"/>' +
    '<path d="M44 -96V-140H64V-84Z" fill="#33262a"/><path d="M40 -144H68V-136H40Z" fill="#c8f7ea" opacity=".8"/>' +
    '<path d="M-106 -56L-62 -118H62L106 -56Z" fill="#122a30"/><path d="M-106 -56L-62 -118H62L66 -112C40 -104 20 -110 -4 -106C-30 -102 -44 -108 -60 -98C-72 -84 -84 -70 -92 -58Z" fill="#c8f7ea" opacity=".78"/>' +
    '<ellipse cx="-8" cy="-26" rx="150" ry="90" fill="url(#warm)"/>' +
    '<path d="M-68 -46H-34V-18H-68ZM30 -46H64V-18H30Z" fill="#ffc860"/><path d="M-51 -46V-18M-68 -32H-34M47 -46V-18M30 -32H64" stroke="#5a3322" stroke-width="3"/><path d="M-60 -18v-9a5 5 0 0 1 9 0v9z" fill="#5a3322"/>' +
    '<path d="M-18 -50H14V0H-18Z" fill="#6b3a26"/><path d="M-10 -42H6V-26H-10Z" fill="#ffdf94"/><circle cx="8" cy="-20" r="2" fill="#ffdf94"/>' +
    '<path d="M-30 0H28L36 10H-38Z" fill="#4a2c20"/>'
  const smoke = times(4, i => at(54, -146, moving('puff', 9, i * 2.25, '<circle r="15" fill="#9fc9cc" fill-opacity=".34"/>')))
  const dock =
    '<path d="M0 0L210 26V34L0 10Z" fill="#5a3a2a"/><path d="M0 10L210 34V40L0 16Z" fill="#2c1a14"/><path d="M40 6V44M104 14V52M168 22V62M204 26V68" stroke="#2c1a14" stroke-width="6"/><path d="M200 26V-34H214" stroke="#4a2c20" stroke-width="5" fill="none"/>' +
    '<circle cx="214" cy="-20" r="52" fill="url(#warm)"/><path d="M208 -30H220V-12H208Z" fill="#ffd98a"/><path d="M206 -34H222V-29H206ZM207 -13H221V-9H207Z" fill="#2c1a14"/>'

  const camp =
    // The tent, lit from inside; the fire; somebody and a dog.
    '<path d="M60 0L132 -88L212 0Z" fill="#d9793c"/><path d="M132 -88L212 0H168Z" fill="#9c4a2c"/><path d="M132 -88L106 0H158Z" fill="#ffcf7a"/><path d="M132 -88L122 0H142Z" fill="#fff0bf"/><path d="M132 -88V-98M60 0L44 8M212 0L228 8" stroke="#3a2418" stroke-width="3"/>' +
    '<circle cx="0" cy="-10" r="150" fill="url(#warm)"/><g class="breathe" style="animation-duration:1.6s"><circle cx="0" cy="-14" r="66" fill="url(#warm)"/></g>' +
    '<path d="M-26 2L22 -8M-22 -8L26 2" stroke="#4a2c20" stroke-width="8" stroke-linecap="round"/>' +
    '<g class="flame"><path d="M-17 -4C-26 -26 -8 -34 -8 -54C6 -44 6 -34 12 -38C22 -24 22 -12 15 -4Z" fill="#ff8a3c"/></g><g class="flame" style="animation-duration:.9s;animation-delay:-.4s"><path d="M-9 -4C-14 -18 -2 -24 -1 -36C9 -26 13 -14 7 -4Z" fill="#ffe08a"/></g>' +
    times(5, i => at(r(-8, 8), -40, moving('ember', 4.5, i * 0.9, '<circle r="2.2" fill="#ffc46e"/>'))) +
    '<path d="M-104 4C-108 -24 -98 -46 -80 -48C-64 -46 -60 -30 -62 -16L-38 -14L-34 4H-46L-50 -2L-74 4Z" fill="#1b3a4a"/><path d="M-66 -44C-60 -34 -60 -26 -62 -16L-38 -14L-34 4" stroke="#ff9d4f" stroke-width="3" fill="none"/><circle cx="-78" cy="-60" r="12" fill="#c98a62"/><path d="M-91 -60C-92 -78 -66 -80 -65 -63L-90 -58Z" fill="#c2473a"/><circle cx="-79" cy="-78" r="4.6" fill="#f3e6d2"/><path d="M-70 -36L-46 -30" stroke="#1b3a4a" stroke-width="8" stroke-linecap="round"/><path d="M-48 -38h10v10h-10z" fill="#f3e6d2"/>' +
    '<path d="M-164 4C-168 -14 -156 -24 -140 -22C-132 -34 -120 -36 -114 -28L-104 -24L-112 -18C-114 -8 -116 -2 -116 4Z" fill="#a9673c"/><path d="M-134 -28L-138 -40L-126 -33Z" fill="#7a4526"/><g class="wag"><path d="M-162 -4C-174 -8 -180 -16 -178 -26" stroke="#a9673c" stroke-width="6" stroke-linecap="round" fill="none"/></g>'

  const stag =
    '<path d="M-58 -62C-40 -72 0 -70 26 -72C36 -84 40 -98 46 -112L62 -122L82 -112L84 -106L64 -100C60 -80 50 -58 40 -50L38 0H30L26 -40C10 -34 -22 -34 -36 -40L-40 -24L-36 0H-44L-52 -26C-58 -38 -62 -50 -58 -62Z" fill="#040d12"/><path d="M8 -40L4 0H-3L-2 -38ZM-46 -36L-58 0H-65L-58 -30Z" fill="#040d12"/>' +
    '<path d="M56 -120C44 -136 28 -138 24 -160M46 -132C44 -144 46 -152 40 -164M36 -140C28 -142 22 -140 14 -146M62 -121C66 -138 82 -140 86 -160M70 -134C70 -146 66 -152 72 -166M78 -144C86 -144 92 -144 98 -150" stroke="#040d12" stroke-width="4.5" stroke-linecap="round" fill="none"/>' +
    '<path d="M-58 -62C-40 -72 0 -70 26 -72C36 -84 40 -98 46 -112L62 -122" stroke="#7ff0cc" stroke-opacity=".7" stroke-width="2.4" fill="none"/>'
  const canoe =
    '<path d="M-4 26C-60 26 -100 34 -140 32M10 30C-40 36 -70 42 -110 42" stroke="#b9ffe9" stroke-opacity=".4" stroke-width="2" fill="none"/><path d="M-78 -12C-60 6 60 6 80 -14C78 8 60 18 40 18H-40C-60 18 -76 8 -78 -12Z" fill="#8a4230"/><path d="M-78 -12C-60 6 60 6 80 -14" stroke="#f0b080" stroke-width="3" fill="none"/>' +
    '<path d="M-34 4C-38 -26 -28 -38 -18 -38C-6 -38 -2 -24 -4 4Z" fill="#22505a"/><circle cx="-18" cy="-48" r="9" fill="#c98a62"/><path d="M-28 -49C-28 -62 -8 -62 -8 -49Z" fill="#c2473a"/><g class="paddle"><path d="M-12 -28L22 30" stroke="#d9a877" stroke-width="4" stroke-linecap="round"/><path d="M16 22l14 20l-10 4z" fill="#d9a877"/></g>' +
    '<circle cx="66" cy="-26" r="60" fill="url(#warm)"/><path d="M66 -10V-22" stroke="#d9a877" stroke-width="3"/><path d="M61 -34h10v12h-10z" fill="#ffe2a0"/>'
  const owl =
    '<path d="M-16 0C-22 -26 -14 -44 0 -44C14 -44 22 -26 16 0Z" fill="#3b2a2a"/><path d="M-14 -40L-16 -54L-4 -45ZM14 -40L16 -54L4 -45Z" fill="#3b2a2a"/><path d="M-9 -4C-10 -18 10 -18 9 -4Z" fill="#8a6a55"/><circle cx="-7" cy="-31" r="7" fill="#ffe08a"/><circle cx="7" cy="-31" r="7" fill="#ffe08a"/><circle cx="-6" cy="-31" r="3.4" fill="#1a0f10"/><circle cx="8" cy="-31" r="3.4" fill="#1a0f10"/><path d="M-3 -26h6l-3 7z" fill="#e58a3c"/>'
  const shroom = (x, y, s, i) =>
    at(x, y, `<ellipse cy="-18" rx="46" ry="42" fill="url(#cap)" class="breathe" ${pace(5 + i, i * 2)}/><path d="M-4 0C-3 -10 -3 -16 -4 -24H4C3 -16 4 -10 5 0Z" fill="#d6fff2"/><path d="M-19 -22C-17 -44 17 -44 19 -22C8 -17 -8 -17 -19 -22Z" fill="#3fdcc0"/><path d="M-9 -34a3 3 0 1 0 .1 0M6 -30a2.4 2.4 0 1 0 .1 0" fill="#e4fff8"/>`, s)
  const fern = (x, y, s, i) =>
    `<g class="sway" style="transform-origin:${x}px ${y}px;animation-duration:${n(5 + (i % 4))}s;animation-delay:-${n(i * 1.1)}s">${at(x, y, [-62, -30, 0, 30, 60].map(a => `<path transform="rotate(${a})" d="M0 0C-3 -30 -3 -60 4 -92C10 -60 8 -30 0 0ZM0 -20l-16 -12l16 4zM1 -40l-15 -14l16 6zM2 -58l-11 -12l12 5zM0 -20l17 -11l-16 3zM2 -40l16 -13l-15 5zM3 -58l12 -11l-11 5z"/>`).join(''), s)}</g>`
  const firefly = i => {
    const x = i % 2 === 0 ? r(30, 430) : r(1200, 1570)
    return at(x, r(640, 940), `<g class="fly${i % 3}" ${pace(r(18, 30), r(0, 30))}><g class="lamp" ${pace(r(4, 7), r(0, 7))}><circle r="17" fill="url(#fire)"/><circle r="2" fill="#fffbd0"/></g></g>`, n(r(0.7, 1.2)))
  }

  return svg({
    vars: [['star', '#dcefff']],
    css:
      '@keyframes lamp{0%,100%{opacity:.08}45%,60%{opacity:1}}.lamp{animation:lamp 5s ease-in-out infinite}' +
      '@keyframes f0{25%{transform:translate(40px,-30px)}50%{transform:translate(74px,8px)}75%{transform:translate(26px,36px)}}' +
      '@keyframes f1{33%{transform:translate(-48px,-34px)}66%{transform:translate(22px,-58px)}}' +
      '@keyframes f2{33%{transform:translate(50px,26px)}66%{transform:translate(-30px,40px)}}' +
      '.fly0{animation:f0 24s ease-in-out infinite}.fly1{animation:f1 24s ease-in-out infinite}.fly2{animation:f2 24s ease-in-out infinite}' +
      '@keyframes shoot{0%{transform:translate(0,0);opacity:0}1%{opacity:.9}5%{transform:translate(-420px,180px);opacity:0}100%{transform:translate(-420px,180px);opacity:0}}.shoot{opacity:0;animation:shoot 21s linear infinite}' +
      '@keyframes flame{from{transform:scale(.92,1.08) skewX(-5deg)}to{transform:scale(1.08,.88) skewX(6deg)}}.flame{animation:flame .7s ease-in-out infinite alternate}' +
      '@keyframes ember{0%{transform:translate(0,0);opacity:0}10%{opacity:1}60%{transform:translate(16px,-90px);opacity:.8}100%{transform:translate(-8px,-170px);opacity:0}}.ember{animation:ember 4s ease-out infinite}' +
      '@keyframes wag{from{transform:rotate(-10deg)}to{transform:rotate(16deg)}}.wag{transform-origin:-160px -4px;animation:wag .6s ease-in-out infinite alternate}' +
      '@keyframes paddle{from{transform:rotate(-13deg)}to{transform:rotate(20deg)}}.paddle{transform-origin:-12px -28px;animation:paddle 1.8s ease-in-out infinite alternate}' +
      '@keyframes sway{from{transform:rotate(-3deg)}to{transform:rotate(4deg)}}.sway{animation:sway 6s ease-in-out infinite alternate}' +
      passing('canoe', 560, 1120, 10, 100) + '.canoe{animation-direction:alternate;animation-timing-function:ease-in-out}',
    defs:
      depth('sky', 0, SHORE, [0, '#050918'], [0.4, '#081a30'], [0.75, '#0f3a4c'], [1, '#2a7672']) +
      down('a1', [0, '#2fe0c0', 0], [0.4, '#22e09a', 0.28], [0.86, '#3dffa6', 0.8], [0.96, '#b4ffd8', 0.95], [1, '#3dffa6', 0]) +
      down('a2', [0, '#5a7bff', 0], [0.5, '#2f9cf0', 0.28], [0.92, '#4fe8f0', 0.62], [1, '#4fe8e0', 0]) +
      down('a3', [0, '#ff5fb8', 0], [0.4, '#d050f0', 0.36], [0.9, '#8a50ff', 0.6], [1, '#8a5cf0', 0]) +
      glow('halo', [0, '#e8fff6', 0.5], [0.12, '#d6e6e4', 0.2], [0.45, '#d6e6e4', 0.06], [1, '#d6e6e4', 0]) +
      lit('orb', 0.35, 0.3, [0, '#fbfff8'], [0.7, '#dfece2'], [1, '#9fbdbb']) +
      depth('rock', 330, SHORE, [0, '#0d2b3d'], [0.7, '#1a5560'], [1, '#2c7a78']) +
      depth('far', 590, 662, [0, '#0f3d46'], [1, '#226a69']) +
      depth('mid', 540, SHORE, [0, '#061a20'], [1, '#0f3a40']) +
      depth('lake', SHORE, H, [0, '#2a7a74'], [0.14, '#165056'], [0.5, '#0a2a36'], [1, '#04121a']) +
      across('streak', [0, '#8fffd0', 0], [0.5, '#8fffd0', 0.2], [1, '#8fffd0', 0]) +
      depth('fade', SHORE, 940, [0, '#0f3a40', 0], [1, '#04121a']) +
      glow('mist', [0, '#8fe0d0', 0.4], [0.5, '#8fe0d0', 0.14], [1, '#8fe0d0', 0]) +
      glow('warm', [0, '#ffb04f', 0.6], [0.4, '#ff8a3c', 0.18], [1, '#ff8a3c', 0]) +
      glow('cap', [0, '#3fffd8', 0.5], [0.5, '#3fdcc0', 0.13], [1, '#3fdcc0', 0]) +
      glow('fire', [0, '#e9e27a', 0.75], [0.3, '#e9e27a', 0.22], [1, '#e9e27a', 0]) +
      across('tail', [0, '#fff'], [1, '#fff', 0]),
    body:
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>` +
      stars(r, 120, 520) +
      curtain('a3', 250, 50, 280, 2.2, 0.95, 18) +
      curtain('a2', 330, 60, 240, 4.1, 0.9, 20) +
      `<circle class="breathe" cx="1290" cy="120" r="260" fill="url(#halo)" style="animation-duration:14s"/>` +
      at(1290, 120, '<circle r="40" fill="url(#orb)"/><g fill="#a9c4bd" opacity=".55"><circle cx="-13" cy="-10" r="8"/><circle cx="10" cy="-15" r="5"/><circle cx="13" cy="8" r="10"/><circle cx="-10" cy="16" r="5"/></g>') +
      curtain('a1', 400, 66, 320, 0.6, 1, 16) +
      '<g class="shoot"><path d="M1130 90L1250 38" stroke="url(#tail)" stroke-width="2.4" stroke-linecap="round"/></g>' +
      peak(180, 420, 560, 670) + peak(560, 452, 480, 670) + peak(1380, 400, 620, 670) + peak(1040, 440, 520, 670) + peak(800, 356, 700, 670) +
      times(3, () => `<ellipse class="drift" cx="${n(r(0, W))}" cy="${n(r(628, 650))}" rx="${n(r(420, 640))}" ry="${n(r(26, 40))}" fill="url(#mist)" ${pace(r(44, 66), r(0, 66))}/>`) +
      `<path d="${far}" fill="url(#far)"/><rect y="652" width="${W}" height="42" fill="#226a69"/>` +
      times(3, () => `<ellipse class="drift" cx="${n(r(0, W))}" cy="${n(r(664, 682))}" rx="${n(r(380, 600))}" ry="${n(r(18, 30))}" fill="url(#mist)" ${pace(r(38, 58), r(0, 58))}/>`) +
      `<path id="pines" d="${mid}" fill="url(#mid)"/>` +
      `<rect y="${SHORE}" width="${W}" height="${H - SHORE}" fill="url(#lake)"/>` +
      `<path d="M470 ${SHORE}L800 960L1130 ${SHORE}Z" fill="#0d3440" opacity=".5"/>` +
      `<use href="#pines" transform="matrix(1 0 0 -.8 0 ${n(SHORE * 1.8)})" opacity=".55"/>` +
      times(13, i => `<rect class="breathe" x="${n(i * 128 - 50 + r(-30, 30))}" y="${SHORE}" width="${n(r(70, 150))}" height="${H - SHORE}" fill="url(#streak)" ${pace(5.5, 60 - i * 3)}/>`) +
      `<rect y="${SHORE}" width="${W}" height="${H - SHORE}" fill="url(#fade)" opacity=".6"/>` +
      times(40, i => {
        const y = SHORE + 8 + 230 * (i / 40) ** 1.4
        const wide = r(26, 70) * (1 + (y - SHORE) / 150)
        return `<rect class="glint" x="${n(r(60, 1540) - wide / 2)}" y="${n(y)}" width="${n(wide)}" height="1.8" rx=".9" fill="#a9ffe0" ${pace(r(4, 8), r(0, 8))}/>`
      }) +
      at(0, 800, `<g class="canoe" style="animation-duration:80s">${moving('bob', 4, 0, canoe)}</g>`) +
      at(690, 900, times(2, i => `<ellipse class="ring" rx="70" ry="13" fill="none" stroke="#b9ffe9" stroke-width="2" ${pace(7, i * 1.2)}/>`)) +
      // The near bank, left: the cabin and its dock.
      '<path d="M-20 800C60 772 170 776 280 792C350 806 420 836 400 856C370 880 300 884 262 912C230 940 220 980 214 1020H-20Z" fill="#06171c"/><path d="M-20 800C60 772 170 776 280 792C350 806 420 836 400 856" stroke="#5fd8b8" stroke-opacity=".5" stroke-width="2.4" fill="none"/>' +
      at(352, 832, dock) + tree(330, 806, 200, 84, 8, 1) + tree(128, 800, 260, 104, 9, 1) + at(222, 800, smoke + cabin, 1.02) +
      // And right: the stag on its stone, the fire.
      `<path d="M${W + 20} 800C1540 786 1420 796 1330 812C1250 820 1180 832 1170 852C1180 872 1260 880 1300 904C1350 930 1370 980 1376 1020H${W + 20}Z" fill="#06171c"/><path d="M${W + 20} 800C1540 786 1420 796 1330 812C1250 820 1180 832 1170 852" stroke="#5fd8b8" stroke-opacity=".5" stroke-width="2.4" fill="none"/>` +
      `<g transform="translate(1216 832) scale(-.8 .8)">${stag}</g>` +
      tree(1452, 812, 230, 92, 9, -1) + at(1372, 880, camp, 0.88) +
      tree(20, 1000, 760, 280, 18, 1) + tree(96, 1010, 330, 140, 11, 1) + tree(1590, 1000, 700, 260, 17, -1) + tree(1540, 1016, 220, 100, 9, -1) +
      at(84, 560, `<path d="M-96 2C-50 -4 0 -2 44 4" stroke="#030c11" stroke-width="9" stroke-linecap="round" fill="none"/>${owl}`, 0.9) +
      `<g fill="#0b2c2c">${[[190, 1010, 1.2], [270, 1016, 0.9], [60, 1012, 1.3], [1440, 1014, 1.2], [1360, 1018, 0.9], [1560, 1010, 1.3]].map(([x, y, s], i) => fern(x, y, s, i)).join('')}</g>` +
      shroom(236, 988, 1, 0) + shroom(150, 978, 0.7, 1) + shroom(1400, 984, 0.9, 2) + shroom(1470, 990, 0.65, 3) +
      calm('#050918', 0.4) +
      times(20, firefly),
  })
}
