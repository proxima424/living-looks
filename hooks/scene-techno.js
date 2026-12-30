// A city on a record. The disc turns under it, the towers are the levels, a tram
// rides the groove, and the tonearm hangs over it all like a crane.
import { across, at, calm, depth, down, glow, H, lit, moving, n, pace, seeded, svg, times, W } from './kit.js'

const CX = 800
const CY = 800
const FLAT = 0.3

export function techno() {
  const r = seeded(909)
  const LIME = '#c6ff3d'
  const BLUE = '#4d6bff'
  const PINK = '#ff3d9a'
  const CYAN = '#3df0ff'

  /** A point on the disc, `far` from its middle. */
  const on = (deg, far) => [CX + far * Math.cos((deg * Math.PI) / 180), CY + far * FLAT * Math.sin((deg * Math.PI) / 180)]

  // Towers stand round the far edge of the disc, the tall ones at the sides. Each
  // is a stack of lamps, and its lit part rises and falls like a level.
  const tower = (deg, far, high, wide, hue, i) => {
    const [x, y] = on(deg, far)
    const rows = Math.floor(high / 15)
    const slots = times(rows, k => `M${n(-wide / 2 + 4)} ${n(-high + 7 + k * 15)}h${n(wide - 8)}v6h-${n(wide - 8)}z`)
    return at(x, y,
      `<path d="M${n(-wide / 2)} 6V${n(-high)}H${n(wide / 2)}V6Z" fill="url(#body)"/><path d="M${n(wide / 2)} 6V${n(-high)}l${n(wide * 0.26)} -7V2z" fill="#05060f"/><path d="M${n(-wide / 2)} ${n(-high)}H${n(wide / 2)}l${n(wide * 0.26)} -7H${n(-wide / 2 + wide * 0.26)}z" fill="#2a3170"/>` +
        `<path d="${slots}" fill="#1b2150"/>` +
        `<g class="lift" ${pace(1.5 + (i % 5) * 0.32, i * 0.37)}><path d="M${n(-wide / 2 + 4)} 0V${n(-high * 0.82)}H${n(wide / 2 - 4)}V0Z" fill="url(#up-${hue})"/></g>` +
        `<path d="${times(rows, k => `M${n(-wide / 2 + 3)} ${n(-high + 13 + k * 15)}h${n(wide - 6)}v7h-${n(wide - 6)}z`)}" fill="#0a0c1e"/>` +
        (i % 3 === 0 ? `<path d="M0 ${n(-high)}v-26" stroke="#3a438c" stroke-width="2"/><circle class="twinkle" cy="${n(-high - 27)}" r="3" fill="${PINK}" ${pace(2.4, i)}/>` : ''))
  }
  const ringOf = []
  for (const [far, count, tall, wide] of [[752, 27, 1.35, 30], [704, 23, 0.8, 34]]) {
    for (let i = 0; i < count; i += 1) {
      const deg = 212 + (i * 116) / (count - 1)
      const side = Math.abs(i / (count - 1) - 0.5) * 2
      ringOf.push([deg, far, tall * (44 + 190 * side ** 1.5) * r(0.62, 1.3), wide + r(-5, 8), ['cyan', 'pink', 'lime'][(i + (far > 720 ? 1 : 0)) % 3], ringOf.length])
    }
  }

  const groove = (far, color, opacity, wide = 1.2) => `<circle r="${far}" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${wide}"/>`
  const disc =
    // Its thickness, then its face; the shine stays put while the label turns.
    `<ellipse cx="${CX}" cy="${CY + 26}" rx="792" ry="${n(792 * FLAT)}" fill="#02030a"/><ellipse cx="${CX}" cy="${CY + 26}" rx="792" ry="${n(792 * FLAT)}" fill="none" stroke="${BLUE}" stroke-opacity=".5" stroke-width="2"/>` +
    `<ellipse cx="${CX}" cy="${CY}" rx="792" ry="${n(792 * FLAT)}" fill="#090b1a"/>` +
    `<g transform="translate(${CX} ${CY}) scale(1 ${FLAT})"><g fill="none">${[770, 752, 736, 716, 640, 622, 606, 590, 572, 556, 540, 522, 506, 470, 452, 436, 420, 402, 386, 350, 334, 316, 300, 284].map((far, i) => groove(far, '#6f7ed8', i % 4 ? 0.2 : 0.42)).join('')}</g>` +
    [[-28, 20], [152, 20], [58, 9], [238, 9], [-70, 6], [110, 6]].map(([a, w]) => `<path d="M0 0L${n(786 * Math.cos(((a - w) * Math.PI) / 180))} ${n(786 * Math.sin(((a - w) * Math.PI) / 180))}A786 786 0 0 1 ${n(786 * Math.cos(((a + w) * Math.PI) / 180))} ${n(786 * Math.sin(((a + w) * Math.PI) / 180))}Z" fill="url(#shine)"/>`).join('') +
    `<circle r="672" fill="none" stroke="${LIME}" stroke-width="9" stroke-opacity=".9"/><circle r="672" fill="none" stroke="#fff" stroke-width="2"/><circle r="488" fill="none" stroke="${PINK}" stroke-width="5" stroke-opacity=".85"/><circle r="368" fill="none" stroke="${CYAN}" stroke-width="4" stroke-opacity=".8"/>` +
    // What turns: dust of light in the grooves, and the label.
    `<g class="spin" style="animation-duration:36s"><g fill="none" stroke-linecap="round"><path d="M640 0A640 640 0 0 1 554 320M-606 0A606 606 0 0 1 -525 -303" stroke="${LIME}" stroke-width="5" stroke-opacity=".7"/><path d="M0 540A540 540 0 0 1 -270 468M0 -572A572 572 0 0 1 286 -495" stroke="${CYAN}" stroke-width="5" stroke-opacity=".7"/><path d="M420 0A420 420 0 0 1 210 364M-436 0A436 436 0 0 1 -218 -378" stroke="${PINK}" stroke-width="5" stroke-opacity=".7"/></g>` +
    `<circle r="246" fill="url(#label)"/><circle r="246" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4"/><path d="M0 0L246 0A246 246 0 0 1 0 246ZM0 0L-246 0A246 246 0 0 1 0 -246Z" fill="#fff" opacity=".14"/><circle r="170" fill="none" stroke="#12081c" stroke-opacity=".6" stroke-width="10" stroke-dasharray="60 34"/><path d="M-120 -40h60v80h-60zM60 -40h22v80h-22zM98 -40h22v80h-22z" fill="#12081c" opacity=".7"/></g>` +
    `<circle r="30" fill="#0a0c1e"/></g><path d="M${CX - 9} ${CY}V${CY - 30}a9 5 0 0 1 18 0V${CY}Z" fill="#c9d2ff"/>` +
    [0, 1, 2].map(i => `<g transform="translate(${CX} ${CY}) scale(1 ${FLAT})"><circle class="ring" r="700" fill="none" stroke="${LIME}" stroke-width="6" ${pace(6, i * 2)}/></g>`).join('')

  // A tram on the lime groove. A turn inside a squash runs a circle seen at a slant.
  const tram = (offset, color) => {
    const steps = 48
    const id = `ride${offset}`
    const frames = Array.from({ length: steps + 1 }, (_, k) => {
      const [x, y] = on((k / steps) * 360 + offset * 180, 672)
      return `${n((k / steps) * 100)}%{transform:translate(${n(x)}px,${n(y)}px) scale(${n((0.62 + (0.5 * (y - (CY - 202))) / 404) * 10) / 10})}`
    }).join('')
    return {
      css: `@keyframes ${id}{${frames}}.${id}{animation:${id} 64s linear infinite}`,
      draw: `<g class="${id}"><ellipse cy="4" rx="60" ry="16" fill="url(#under)"/><rect x="-46" y="-34" width="92" height="34" rx="12" fill="${color}"/><path d="M-38 -26h76v12h-76z" fill="#0a0c1e"/><path d="M-34 -24h12v8h-12zM-14 -24h12v8h-12zM6 -24h12v8h-12zM26 -24h10v8h-10z" fill="#fff6c9"/><path d="M-40 -6h80" stroke="#fff" stroke-opacity=".6" stroke-width="2.4"/></g>`,
    }
  }
  const trams = [tram(0, PINK), tram(1, CYAN)]

  // The rack at each side: a modular synth, all knobs and cables.
  const knob = (x, y, size, hue, i) =>
    at(x, y, `<circle r="${size + 7}" fill="none" stroke="${hue}" stroke-opacity=".7" stroke-width="3" stroke-dasharray="${n(size * 3.4)} 200" transform="rotate(130)"/><circle cy="3" r="${size}" fill="#02030a"/><circle r="${size}" fill="url(#knob)"/><g class="turn" ${pace(6 + (i % 5), i * 1.7)}><path d="M0 ${n(-size * 0.3)}V${n(-size * 0.86)}" stroke="${hue}" stroke-width="4" stroke-linecap="round"/></g>`)
  const jack = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#59639c"/><circle cx="${x}" cy="${y}" r="4.5" fill="#02030a"/>`
  const cable = (x1, y1, x2, y2, sag, color) => `<path d="M${x1} ${y1}C${x1} ${y1 + sag} ${x2} ${y2 + sag} ${x2} ${y2}" stroke="#02030a" stroke-width="10" stroke-opacity=".5" fill="none" transform="translate(5 8)"/><path d="M${x1} ${y1}C${x1} ${y1 + sag} ${x2} ${y2 + sag} ${x2} ${y2}" stroke="${color}" stroke-width="7" stroke-linecap="round" fill="none"/>`
  const wave = (turns, tall, square) => {
    let d = 'M0 0'
    for (let x = 0; x <= 480; x += square ? 30 : 6) {
      d += square ? `V${(x / 30) % 2 ? tall : -tall}h30` : `L${x} ${n(tall * Math.sin((x / 120) * Math.PI * 2 * turns) * (0.6 + 0.4 * Math.sin((x / 120) * Math.PI * 2)))}`
    }
    return d
  }
  const rack = flip =>
    `<path d="M0 0H232V${H}H0Z" fill="url(#rack)"/><path d="M232 0V${H}" stroke="${flip ? PINK : LIME}" stroke-opacity=".8" stroke-width="2.4"/><path d="M8 262H224M8 494H224M8 742H224" stroke="#02030a" stroke-width="7"/><path d="M8 266H224M8 498H224M8 746H224" stroke="#3a438c" stroke-opacity=".7" stroke-width="1.6"/>` +
    [[16, 16], [216, 16], [16, 250], [216, 250], [16, 278], [216, 278], [16, 482], [216, 482], [16, 512], [216, 512], [16, 728], [216, 728]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#59639c"/>`).join('') +
    // A scope.
    `<rect x="30" y="38" width="172" height="112" rx="10" fill="#02060a" stroke="#3a438c" stroke-width="3"/><path d="M30 94H202M73 38V150M116 38V150M159 38V150" stroke="${LIME}" stroke-opacity=".16"/><g clip-path="url(#screen)"><g transform="translate(34 94)"><path class="scope" d="${wave(flip ? 2 : 1, 34, false)}" fill="none" stroke="${flip ? PINK : LIME}" stroke-width="3.4"/></g></g>` +
    knob(56, 204, 20, LIME, flip ? 1 : 2) + knob(116, 204, 20, CYAN, 3) + knob(176, 204, 20, PINK, flip ? 4 : 5) +
    // A step sequencer: a light runs across it.
    times(16, k => {
      const x = 30 + (k % 4) * 45
      const y = 296 + Math.floor(k / 4) * 45
      const lit = [0, 3, 6, 8, 10, 12, 15].includes(flip ? 15 - k : k)
      return `<rect x="${x}" y="${y}" width="37" height="36" rx="7" fill="${lit ? [PINK, CYAN, LIME, BLUE][Math.floor(k / 4)] : '#1b2150'}" fill-opacity="${lit ? 0.85 : 1}"/><rect class="step" x="${x}" y="${y}" width="37" height="36" rx="7" fill="#fff" opacity="0" style="animation-delay:${n(k * 0.5 - 8)}s"/>`
    }) +
    // Sliders and patch cables.
    times(4, k => `<path d="M${44 + k * 48} 526V640" stroke="#02030a" stroke-width="7" stroke-linecap="round"/>` + at(44 + k * 48, 584, `<g class="slide" ${pace(5 + k * 1.3, k * 2)}><rect x="-14" y="-9" width="28" height="18" rx="4" fill="#c9d2ff"/><path d="M-14 0h28" stroke="${[LIME, CYAN, PINK, BLUE][k]}" stroke-width="4"/></g>`)) +
    [44, 92, 140, 188].map(x => jack(x, 676) + jack(x, 708)).join('') +
    // The speaker at the foot.
    `<g transform="translate(116 872)"><circle r="104" fill="#05060f" stroke="#3a438c" stroke-width="3"/><g class="thump"><circle r="86" fill="url(#cone)"/><circle r="86" fill="none" stroke="${flip ? PINK : LIME}" stroke-width="4"/><circle r="62" fill="none" stroke="#02030a" stroke-width="3"/><circle r="34" fill="url(#cap)"/></g></g>` +
    cable(44, 676, 140, 708, 110, PINK) + cable(92, 708, 188, 676, 74, CYAN) + cable(140, 676, 44, 708, 40, LIME)

  // Beams from behind the skyline, each sweeping on its own.
  const beam = (x, lean, hue, i) => at(x, 690, `<g transform="rotate(${lean})"><g class="sweep" ${pace(9 + i, i * 2.3)}><path d="M-3 0L-46 -900H46L3 0Z" fill="url(#beam-${hue})"/></g></g>`)
  const arm =
    `<ellipse cx="1290" cy="700" rx="74" ry="24" fill="#02030a"/><path d="M1232 690V640a58 18 0 0 1 116 0V690a58 18 0 0 1 -116 0Z" fill="url(#steel)"/><ellipse cx="1290" cy="640" rx="58" ry="18" fill="#dfe5ff"/><ellipse cx="1290" cy="640" rx="34" ry="10" fill="#59639c"/>` +
    '<g class="arm"><path d="M1290 632L1400 560" stroke="#8b96d8" stroke-width="16" stroke-linecap="round"/><path d="M1384 536L1424 530L1434 586L1394 592Z" fill="#59639c"/><path d="M1290 628C1180 566 1130 640 1066 772" stroke="#02030a" stroke-opacity=".5" stroke-width="16" fill="none" transform="translate(8 14)"/><path d="M1290 628C1180 566 1130 640 1066 772" stroke="#dfe5ff" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M1290 624C1182 562 1128 636 1064 766" stroke="#fff" stroke-width="3" fill="none"/>' +
    `<path d="M1078 744L1094 758L1052 822L1018 820L1024 796Z" fill="${PINK}"/><path d="M1024 796L1078 744L1084 750L1032 800Z" fill="#ffb0d6"/><path d="M1034 820L1030 834" stroke="#fff" stroke-width="3"/><circle cx="1030" cy="834" r="60" fill="url(#needle)"/><circle class="twinkle" cx="1030" cy="834" r="5" fill="#fff" style="animation-duration:1.1s"/></g>`

  // The moon is a mirror ball: rows of tiles, a few of them catching the light.
  const ball = at(1262, 178, `<circle class="breathe" r="230" fill="url(#moonlight)" style="animation-duration:5s"/><path d="M0 -300V-96" stroke="#59639c" stroke-width="3"/><circle r="96" fill="url(#mirror)"/><g fill="none" stroke="#0b0d2c" stroke-opacity=".55" stroke-width="2">${[-72, -48, -24, 0, 24, 48, 72].map(y => `<path d="M${n(-Math.sqrt(9216 - y * y))} ${y}Q0 ${n(y + 12)} ${n(Math.sqrt(9216 - y * y))} ${y}"/>`).join('')}${[20, 42, 64, 82].map(x => `<ellipse rx="${x}" ry="96"/>`).join('')}<path d="M0 -96V96"/></g>` +
    times(16, i => {
      const row = [-60, -36, -12, 12, 36, 60][i % 6]
      return `<rect class="twinkle" x="${n(r(-0.72, 0.6) * Math.sqrt(9216 - row * row))}" y="${row}" width="17" height="19" fill="${['#fff', LIME, PINK, CYAN][i % 4]}" ${pace(r(2.4, 5), r(0, 5))}/>`
    }) + '<path d="M-14 -108H14V-92H-14Z" fill="#8b96d8"/>')

  // People on the disc, dancing.
  const dancer = (x, y, big, hue, i) =>
    at(x, y, `<ellipse cy="2" rx="16" ry="5" fill="#02030a"/><g class="jump" ${pace(0.9 + (i % 3) * 0.12, i * 0.31)}><path d="M-9 0L-6 -24H6L9 0H3L0 -16L-3 0Z" fill="#2a3170"/><path d="M-9 -22C-10 -46 10 -46 9 -22Z" fill="${hue}"/><path d="M-8 -40L-20 -60M8 -40L${i % 2 ? 20 : 22} ${i % 2 ? -58 : -30}" stroke="${hue}" stroke-width="5" stroke-linecap="round"/><circle cy="-51" r="8" fill="#ffc9a3"/><path d="M-9 -51a9 9 0 0 1 18 0" stroke="#fff" stroke-width="3" fill="none"/></g>`, n(big * 0.62))

  return svg({
    css:
      '@keyframes lift{from{transform:scaleY(.16)}to{transform:scaleY(1)}}.lift{animation:lift 1.6s ease-in-out infinite alternate}' +
      '@keyframes sweep{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}.sweep{animation:sweep 9s ease-in-out infinite alternate}' +
      '@keyframes turn{0%{transform:rotate(-110deg)}40%{transform:rotate(20deg)}70%{transform:rotate(-30deg)}100%{transform:rotate(110deg)}}.turn{animation:turn 8s ease-in-out infinite alternate}' +
      '@keyframes slide{from{transform:translateY(-46px)}to{transform:translateY(46px)}}.slide{animation:slide 6s ease-in-out infinite alternate}' +
      '@keyframes step{0%{opacity:.85}9%{opacity:0}100%{opacity:0}}.step{animation:step 8s linear infinite}' +
      '@keyframes scope{to{transform:translateX(-240px)}}.scope{animation:scope 5s linear infinite}' +
      '@keyframes thump{0%{transform:scale(1.06)}45%,100%{transform:scale(1)}}.thump{animation:thump 1s ease-out infinite}' +
      '@keyframes arm{from{transform:rotate(-1.2deg)}to{transform:rotate(1.6deg)}}.arm{transform-origin:1290px 640px;animation:arm 7s ease-in-out infinite alternate}' +
      '@keyframes jump{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-13px) rotate(4deg)}}.jump{animation:jump 1s ease-in-out infinite alternate}' +
      trams.map(one => one.css).join(''),
    defs:
      '<clipPath id="screen"><rect x="32" y="40" width="168" height="108" rx="8"/></clipPath>' +
      depth('sky', 0, 760, [0, '#04040e'], [0.45, '#0b0d2c'], [0.8, '#231a5c'], [1, '#55309a']) +
      depth('floor', 700, H, [0, '#1a1550'], [0.3, '#0a0a24'], [1, '#03030b']) +
      depth('body', 380, 760, [0, '#1d2358'], [1, '#0f1230']) +
      down('up-lime', [0, LIME], [1, '#1f9c6a']) + down('up-cyan', [0, CYAN], [1, BLUE]) + down('up-pink', [0, PINK], [1, '#6a2fd0']) +
      ['lime', 'cyan', 'pink'].map(k => down(`beam-${k}`, [0, { lime: LIME, cyan: CYAN, pink: PINK }[k], 0], [0.6, { lime: LIME, cyan: CYAN, pink: PINK }[k], 0.1], [1, { lime: LIME, cyan: CYAN, pink: PINK }[k], 0.42])).join('') +
      glow('shine', [0, '#c9d2ff', 0.1], [0.55, '#8b9cff', 0.22], [1, '#8b9cff', 0.04]) +
      across('label', [0, '#c4552c'], [0.5, '#b3246e'], [1, '#6228b8']) +
      down('steel', [0, '#8b96d8'], [1, '#2a3170']) +
      across('rack', [0, '#141838'], [1, '#0a0c1e']) +
      lit('knob', 0.35, 0.25, [0, '#8b96d8'], [1, '#232a5c']) +
      glow('cone', [0, '#2a3170'], [0.6, '#10132c'], [1, '#1b2150']) + lit('cap', 0.35, 0.3, [0, '#8b96d8'], [1, '#10132c']) +
      glow('needle', [0, '#ffd0e8', 0.8], [0.3, PINK, 0.3], [1, PINK, 0]) +
      lit('mirror', 0.34, 0.28, [0, '#ffffff'], [0.35, '#b8c4ff'], [1, '#3a2f86']) + glow('moonlight', [0, '#c9b8ff', 0.5], [0.45, '#a050ff', 0.16], [1, '#a050ff', 0]) +
      glow('under', [0, '#fff', 0.35], [1, '#fff', 0]) +
      glow('sun', [0, '#ff7ac0', 0.55], [0.4, '#a050ff', 0.26], [1, '#a050ff', 0]),
    body:
      `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect y="700" width="${W}" height="300" fill="url(#floor)"/>` +
      `<g fill="#c9d2ff">${times(70, i => `<circle ${i % 3 ? '' : `class="twinkle" ${pace(r(4, 8), r(0, 8))}`} cx="${n(r(240, 1360))}" cy="${n(r(0, 420))}" r="${n(r(0.6, 1.6))}" opacity=".6"/>`)}</g>` +
      ball +
      `<ellipse class="breathe" cx="${CX}" cy="650" rx="720" ry="330" fill="url(#sun)" style="animation-duration:4s"/>` +
      beam(420, -14, 'lime', 0) + beam(520, 12, 'cyan', 1) + beam(660, -20, 'pink', 2) + beam(940, 20, 'pink', 3) + beam(1080, -12, 'cyan', 4) + beam(1180, 14, 'lime', 5) +
      disc +
      ringOf.sort((a, b) => Math.sin((a[0] * Math.PI) / 180) - Math.sin((b[0] * Math.PI) / 180)).map(one => tower(...one)).join('') +
      dancer(690, 720, 0.62, CYAN, 0) + dancer(760, 706, 0.6, PINK, 1) + dancer(860, 708, 0.6, LIME, 2) + dancer(940, 722, 0.64, '#ff8a3c', 3) +
      dancer(330, 850, 0.95, PINK, 4) + dancer(402, 884, 1.05, LIME, 5) + dancer(1190, 880, 1.05, CYAN, 6) + dancer(1262, 850, 0.95, '#ff8a3c', 7) + dancer(480, 838, 0.9, CYAN, 8) +
      trams.map(one => one.draw).join('') +
      arm +
      times(26, i => {
        const [x, y] = on(20 + i * 5.7 + r(-2, 2), r(280, 690))
        return dancer(x, y, 0.9 + (y - CY) / 420, [CYAN, PINK, LIME, '#ff8a3c'][i % 4], i + 9)
      }) +
      calm('#05050f', 0.42) +
      rack(false) + `<g transform="translate(${W} 0) scale(-1 1)">${rack(true)}</g>`,
  })
}
