// Spring by the river: blossom coming down, and the fast train under the mountain.
import { at, depth, down, glow, H, lane, moving, n, pace, passing, seeded, sky, svg, times, use, W } from './kit.js'
import { bird, FLAP } from './scene-sunny.js'

const BANK = 800

export function sakura() {
  const r = seeded(91731)

  // Long bars of mist, as in an old print.
  const mist = (x, y, w, h, color, alpha) =>
    `<path d="M${x} ${y}h${w}a${h / 2} ${h / 2} 0 0 1 0 ${h}h-${n(w * 0.22)}a${n(h * 0.35)} ${n(h * 0.35)} 0 0 0 0 ${n(h * 0.7)}h${n(w * 0.1)}a${h / 2} ${h / 2} 0 0 1 0 ${h}h-${n(w * 0.7)}a${h / 2} ${h / 2} 0 0 1 0 -${h}h${n(w * 0.08)}a${n(h * 0.35)} ${n(h * 0.35)} 0 0 0 0 -${n(h * 0.7)}h-${n(w * 0.26)}a${h / 2} ${h / 2} 0 0 1 0 -${h}z" fill="${color}" opacity="${alpha}"/>`
  const puff = (x, y, s, i) => {
    const colors = [['#f58fb4', '#ffb3cc', '#ffd3e0'], ['#f27ba6', '#ffa3c1', '#ffc9da']][i % 2]
    return at(x, y, `<ellipse cy="2" rx="30" ry="5" fill="#5a3a4a" opacity=".16"/><path d="M-4 0C-3 -20 -10 -30 -16 -40L-11 -42C-6 -34 -1 -30 0 -26C3 -34 8 -40 14 -44L18 -41C10 -32 4 -20 5 0Z" fill="#7d4f4a"/>${moving('sway', r(4, 6), r(0, 6), `<path d="M-46 -44C-58 -64 -38 -80 -28 -76C-26 -98 2 -102 10 -88C28 -98 48 -82 42 -66C58 -54 46 -36 30 -40C18 -30 2 -32 -4 -38C-18 -28 -38 -30 -46 -44Z" fill="${colors[0]}"/><path d="M-38 -54C-44 -68 -28 -76 -22 -70C-18 -88 4 -90 10 -78C22 -84 36 -74 32 -62C22 -54 12 -56 6 -58C-4 -48 -26 -46 -38 -54Z" fill="${colors[1]}"/><path d="M-20 -72C-14 -84 0 -84 6 -76C-2 -68 -12 -66 -20 -72Z" fill="${colors[2]}"/>`)}`, s)
  }
  const pagoda = () => {
    let out = '<path d="M-92 0H92V-14H-92Z" fill="#d9c7b4"/>'
    let y = -14
    for (let i = 0; i < 5; i += 1) {
      const w = 62 - i * 8
      const tall = 46 - i * 3
      out +=
        `<path d="M${-w} ${y}V${y - tall}H${w}V${y}Z" fill="#e2483d"/><path d="M${-w + 8} ${y}V${y - tall + 10}H${w - 8}V${y}Z" fill="#fff3e6"/><path d="${times(4, k => `M${n(-w + 8 + ((w * 2 - 16) / 5) * (k + 1) - 2)} ${y}v${-tall + 10}h4v${tall - 10}z`)}M${-w} ${y - 8}H${w}V${y - 4}H${-w}Z" fill="#e2483d"/>` +
        `<path d="M${-w - 40} ${y - tall + 4}C${-w - 18} ${y - tall - 4} ${-w} ${y - tall - 16} ${-w + 14} ${y - tall - 26}H${w - 14}C${w} ${y - tall - 16} ${w + 18} ${y - tall - 4} ${w + 40} ${y - tall + 4}C${w + 18} ${y - tall + 7} ${-w - 18} ${y - tall + 7} ${-w - 40} ${y - tall + 4}Z" fill="#3b4a6b"/><path d="M${-w - 40} ${y - tall + 4}C${-w - 18} ${y - tall + 7} ${w + 18} ${y - tall + 7} ${w + 40} ${y - tall + 4}" stroke="#f0b94a" stroke-width="2.4" fill="none"/>`
      y -= tall + 22
    }
    return `${out}<path d="M-2 ${y + 4}V${y - 62}H2V${y + 4}ZM-8 ${y - 8}H8V${y - 12}H-8ZM-7 ${y - 22}H7V${y - 26}H-7ZM-6 ${y - 36}H6V${y - 40}H-6Z" fill="#f0b94a"/>`
  }
  const lantern = (x, y, long, s, i) =>
    at(x, y, moving('rock', 3.2 + (i % 3) * 0.6, i * 1.2, `<path d="M-1 0H1V${long}H-1Z" fill="#7d4f4a"/><g transform="translate(0 ${long})"><path d="M-13 0H13V7H-13ZM-13 63H13V70H-13Z" fill="#3b2f3f"/><path d="M-14 7C-34 18 -34 52 -14 63H14C34 52 34 18 14 7Z" fill="#ee4b46"/><path d="M-7 7C-15 18 -15 52 -7 63H7C15 52 15 18 7 7Z" fill="#ff7466"/><path d="M-27 22H27M-29 35H29M-27 48H27" stroke="#b92f34" stroke-opacity=".5" stroke-width="1.6"/><path d="M-1 70H1V92H-1ZM-4 88H4V102H-4Z" fill="#f0b94a"/></g>`), s)
  const train =
    times(6, i => `<g transform="translate(${i * 152} 0)"><path d="M0 -38H149V-4H0Z" fill="#fff"/><path d="M0 -17H149V-10H0Z" fill="#2866c4"/><path d="M0 -38H149V-34H0Z" fill="#dfe8f2"/><path d="${times(10, k => `M${8 + k * 14} -30h9v8h-9z`)}" fill="#48566f"/></g>`) +
    '<path d="M912 -38H960C1010 -36 1048 -20 1072 -8C1070 -4 1060 -4 1050 -4H912Z" fill="#fff"/><path d="M912 -17H1040C1052 -15 1062 -12 1072 -8L1068 -5C1050 -10 1040 -10 912 -10Z" fill="#2866c4"/><path d="M966 -34C984 -32 998 -26 1008 -21H972Z" fill="#48566f"/><path d="M920 -30h9v8h-9zM934 -30h9v8h-9z" fill="#48566f"/><circle cx="1052" cy="-13" r="3" fill="#ffe27a"/>'
  const fish = (a, b) =>
    `<path d="M0 0C-14 -15 -46 -16 -62 -4C-70 -14 -84 -18 -92 -16C-86 -8 -86 4 -92 14C-82 14 -70 8 -62 4C-46 16 -14 15 0 0Z" fill="${a}"/><path d="M-10 -9C-18 -14 -28 -13 -32 -11C-28 -2 -18 2 -10 -9ZM-42 11C-36 2 -48 -4 -54 -6C-60 -2 -54 8 -42 11Z" fill="${b}"/><path d="M-24 12C-28 22 -38 24 -42 22C-40 16 -36 12 -32 12ZM-24 -12C-28 -22 -38 -24 -42 -22C-40 -16 -36 -12 -32 -12Z" fill="${a}" opacity=".8"/><circle cx="-7" cy="-4" r="1.7" fill="#33304a"/>`
  const punt =
    '<path d="M-96 -4C-60 10 60 10 104 -10C96 14 70 22 40 22H-50C-76 22 -92 12 -96 -4Z" fill="#8a5a3c"/><path d="M-90 2C-50 14 50 14 98 -2" stroke="#c98f5a" stroke-width="3" fill="none"/>' +
    '<path d="M-14 6C-16 -20 -10 -34 0 -34C10 -34 16 -20 14 6Z" fill="#3b6fb5"/><circle cy="-42" r="8" fill="#e9b48c"/><path d="M-24 -42L0 -60L24 -42Z" fill="#e3c27a"/><path d="M40 6C40 -14 44 -24 52 -24C60 -24 64 -14 64 6Z" fill="#ee4b46"/><circle cx="52" cy="-31" r="7" fill="#e9b48c"/><path d="M45 -32C44 -42 60 -42 59 -32Z" fill="#33304a"/><g class="pole"><path d="M-44 60L-4 -66" stroke="#7d4f4a" stroke-width="3.4" stroke-linecap="round"/></g>'
  const flower = (x, y, s, i) => use(`bloom${i % 2}`, x, y, s)
  const branch = (count, reach, fall) => {
    const twigs = [[0.3, 0.4, 0.46], [0.48, 0.56, 0.62], [0.66, 0.8, 0.58], [0.2, 0.2, 0.42]]
    const spot = t => [reach * t, fall * (0.15 * t + 0.35 * t * t)]
    let wood = `M0 -16C${n(reach * 0.35)} ${n(fall * 0.02)} ${n(reach * 0.65)} ${n(fall * 0.18)} ${reach} ${n(fall * 0.5)}C${n(reach * 0.62)} ${n(fall * 0.24)} ${n(reach * 0.32)} ${n(fall * 0.14)} 0 14Z`
    const spots = []
    for (const [a, c, d] of twigs) {
      const [x, y] = spot(a)
      const [ex, ey] = [reach * c, fall * d]
      wood += `M${n(x - 4)} ${n(y)}Q${n(x + 6)} ${n((y + ey) / 2)} ${n(ex)} ${n(ey)}Q${n(x + 14)} ${n((y + ey) / 2)} ${n(x + 7)} ${n(y)}Z`
      for (let i = 0; i < 5; i += 1) {
        const t = r(0.35, 1.05)
        spots.push([x + (ex - x) * t + r(-15, 15), y + (ey - y) * t + r(-15, 15)])
      }
    }
    for (let i = 0; i < count; i += 1) {
      const [x, y] = spot(r(0.02, 1.02))
      spots.push([x + r(-20, 20), y + r(-18, 26)])
    }
    return `<path d="${wood}" fill="#7d4f4a"/>${spots.map(([x, y], i) => flower(x, y, r(0.75, 1.35), i)).join('')}`
  }
  const petals = times(48, i => {
    const x = i % 3 === 0 ? r(300, 1500) : i % 2 ? r(0, 520) : r(1180, 1760)
    return at(x, r(-60, 900) - 0, `<g class="petal" ${pace(r(11, 21), r(0, 21))}><path d="M0 -8C7 -6 8 4 0 9C-8 4 -7 -6 0 -8Z" fill="${['#ff9dbd', '#ffc2d5', '#f783ab'][i % 3]}"/></g>`)
  })
  const lily = (x, y, s, bloom) =>
    at(x, y, moving('bob', 5, x / 90, `<path d="M0 0L30 -8C34 8 14 14 -4 13C-28 12 -38 2 -30 -7C-22 -15 14 -16 26 -11Z" fill="#4fae86"/>${bloom ? '<path d="M-14 -6C-14 -18 -8 -22 -4 -24C0 -20 2 -14 1 -8C4 -16 10 -18 14 -18C14 -10 8 -3 0 -2C-8 -1 -12 -3 -14 -6Z" fill="#ffc2d5"/><path d="M-7 -4C-8 -14 -4 -20 -1 -22C4 -16 5 -9 2 -3Z" fill="#fff"/>' : ''}`), s)

  // Carp streamers: each rides the same wind, a moment after the one above.
  const streamer = (color, light, i) =>
    at(0, i * 50, `<g class="wind" ${pace(2.6, 2.6 - i * 0.35)}><path d="M6 -16C40 -26 76 -8 112 -16C134 -21 146 -30 164 -32C156 -14 156 -4 166 14C146 10 132 6 112 10C76 18 40 8 6 16Z" fill="${color}"/><path d="M6 4C40 -2 76 12 112 4C130 0 146 4 160 4L166 14C146 10 132 6 112 10C76 18 40 8 6 16Z" fill="${light}"/><ellipse cx="6" rx="5" ry="16" fill="${light}"/><circle cx="24" cy="-7" r="7" fill="#fff"/><circle cx="25" cy="-7" r="3.4" fill="#33304a"/><path d="M44 -14q9 9 0 20M60 -13q9 9 0 21M76 -12q9 9 0 21M92 -13q9 9 0 21" stroke="#fff" stroke-opacity=".75" stroke-width="3" fill="none"/></g>`)
  const pole = `<path d="M-4 0L-2.5 -330H2.5L4 0Z" fill="#7d4f4a"/><circle cy="-336" r="9" fill="#f0b94a"/>${at(2, -304, streamer('#3b4a6b', '#8fb0de', 0) + streamer('#ee4b46', '#ffb3a8', 1) + streamer('#3f9f8f', '#a8e0cc', 2) + streamer('#f0a03c', '#ffe0a0', 3))}`
  const crane = (seconds, i) =>
    `<path d="M-46 4L-14 0L18 -3L50 -10L64 -8L50 -5L20 6C4 12 -10 8 -18 5L-46 7Z" fill="#fff"/><path d="M50 -10L64 -8L50 -5Z" fill="#33304a"/><circle cx="47" cy="-9" r="3" fill="#ee4b46"/><path d="M-46 4L-66 7L-46 7Z" fill="#33304a"/><g class="flap" ${pace(seconds, i)}><path d="M-12 0C-22 -26 -20 -46 -32 -62C-8 -54 14 -30 18 -2Z" fill="#fff"/><path d="M-32 -62C-26 -52 -22 -40 -20 -28L-34 -44Z" fill="#33304a"/></g>`
  // Somebody in their good kimono, out with the dog.
  const stroller =
    '<path d="M-24 -4C-22 -50 -20 -80 -12 -96H14C24 -78 26 -48 26 -4Z" fill="#5b6fc0"/><path d="M4 -96H14C24 -78 26 -48 26 -4H12C14 -40 12 -70 4 -96Z" fill="#43549c"/><path d="M-19 -72H23V-54H-21Z" fill="#f0b94a"/><path d="M-26 -74H-14V-50H-26Z" fill="#ee4b46"/>' +
    [[-12, -30], [6, -18], [-2, -44], [16, -38], [-16, -12], [-6, -84]].map(([x, y]) => at(x, y, times(5, k => `<circle cx="0" cy="-3.4" r="2.6" transform="rotate(${k * 72})" fill="#ffd3e0"/>`))).join('') +
    '<path d="M-10 -92C-28 -84 -34 -66 -30 -46L-14 -50Z" fill="#6a7fd0"/><path d="M-20 -4H-4V2H-20ZM6 -4H22V2H6Z" fill="#7d4f4a"/><path d="M-4 -104H6V-94H-4Z" fill="#f2c7a8"/><circle cx="1" cy="-114" r="14" fill="#f2c7a8"/><path d="M-14 -112C-18 -138 20 -138 16 -112C10 -120 -4 -122 -14 -112Z" fill="#33304a"/><circle cx="-2" cy="-134" r="9" fill="#33304a"/><circle cx="8" cy="-134" r="4" fill="#ffb3cc"/>' +
    '<path d="M18 -78L44 -190" stroke="#7d4f4a" stroke-width="3.6"/><path d="M-40 -168C-14 -212 80 -224 122 -186C96 -186 74 -184 44 -182C14 -178 -14 -174 -40 -168Z" fill="#fff3e6"/><path d="M44 -206C30 -200 18 -190 12 -178M44 -206C52 -200 66 -192 78 -186" stroke="#e2487c" stroke-width="2.4" fill="none"/><path d="M-40 -168C-14 -174 96 -190 122 -186" stroke="#e2487c" stroke-width="5" fill="none"/>'
  const shiba =
    '<path d="M-26 0V-22C-34 -40 4 -44 20 -40L30 -54C36 -60 50 -58 52 -48L62 -44C62 -38 54 -36 48 -36C46 -26 40 -20 32 -18V0H24L22 -14H-12L-18 0Z" fill="#e8964a"/><path d="M52 -48L62 -44C62 -38 54 -36 48 -36C44 -38 44 -46 52 -48ZM20 -18C28 -16 34 -20 38 -28C30 -28 22 -26 20 -18Z" fill="#fff3e6"/><path d="M30 -54L30 -68L40 -58ZM42 -58L48 -69L51 -54Z" fill="#c9743a"/><circle cx="46" cy="-49" r="2.2" fill="#33304a"/><circle cx="61" cy="-44" r="2.6" fill="#33304a"/><path d="M26 -38L38 -32" stroke="#3b4a6b" stroke-width="4.6"/><g class="tailwag"><path d="M-26 -28C-44 -30 -46 -52 -30 -52C-20 -52 -20 -40 -28 -40" stroke="#e8964a" stroke-width="9" stroke-linecap="round" fill="none"/></g>'
  const stoneLamp = '<path d="M-20 0H20V-8H-20ZM-8 -8H8V-50H-8ZM-20 -50H20V-58H-20ZM-14 -58H14V-80H-14ZM-28 -80C-14 -86 -8 -94 0 -100C8 -94 14 -86 28 -80Z" fill="#a8a4b8"/><path d="M2 -8H8V-50H2ZM4 -58H14V-80H4ZM0 -100C8 -94 14 -86 28 -80H8Z" fill="#8a86a0"/><path class="breathe" d="M-8 -76H8V-62H-8Z" fill="#ffe08a" style="animation-duration:3s"/>'
  const bridge = '<path d="M-150 40C-90 -44 90 -44 150 40H132C78 -20 -78 -20 -132 40Z" fill="#c23a34"/><path d="M-160 20C-96 -66 96 -66 160 20L156 27C92 -54 -92 -54 -156 27Z" fill="#e2483d"/><path d="M-160 -8C-96 -94 96 -94 160 -8" stroke="#e2483d" stroke-width="6" fill="none"/><path d="M-150 14V-12M-110 -18V-48M-66 -40V-70M-22 -48V-78M22 -48V-78M66 -40V-70M110 -18V-48M150 14V-12" stroke="#c23a34" stroke-width="7"/><path d="M-154 -12h8v-7h-8zM-26 -78h8v-7h-8zM18 -78h8v-7h-8zM146 -12h8v-7h-8z" fill="#f0b94a"/>'

  return svg({
    vars: [],
    css:
      FLAP +
      '@keyframes sway{from{transform:rotate(-1.8deg)}to{transform:rotate(2.2deg)}}.sway{animation:sway 5s ease-in-out infinite alternate}' +
      '@keyframes bough{from{transform:rotate(-1.4deg)}to{transform:rotate(1.8deg)}}.bough{animation:bough 6s ease-in-out infinite alternate}' +
      '@keyframes petal{0%{transform:translate(120px,-520px) rotate(0);opacity:0}10%{opacity:1}30%{transform:translate(20px,-250px) rotate(190deg)}55%{transform:translate(50px,20px) rotate(330deg)}80%{transform:translate(-90px,290px) rotate(560deg);opacity:1}100%{transform:translate(-80px,480px) rotate(720deg);opacity:0}}.petal{animation:petal 15s linear infinite}' +
      '@keyframes pole{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}.pole{animation:pole 3s ease-in-out infinite alternate}' +
      '@keyframes wag{from{transform:skewY(-5deg)}to{transform:skewY(5deg)}}.wag{animation:wag .9s ease-in-out infinite alternate}' +
      '@keyframes wind{from{transform:rotate(-7deg) skewY(-5deg)}to{transform:rotate(9deg) skewY(7deg)}}.wind{animation:wind 2.6s ease-in-out infinite alternate}' +
      '@keyframes tailwag{from{transform:rotate(-9deg)}to{transform:rotate(14deg)}}.tailwag{transform-origin:-26px -28px;animation:tailwag .45s ease-in-out infinite alternate}' +
      passing('train', -1160, 1700, 0, 26),
    defs:
      depth('sky', 0, 720, [0, '#8fd3f0'], [0.4, '#c9ebf5'], [0.72, '#fde6e6'], [1, '#fff4e6']) +
      depth('range', 470, 720, [0, '#a9c3e0'], [1, '#f3e6ee']) +
      depth('shore', 930, H, [0, '#7fc97a'], [1, '#4a9f72']) +
      depth('fuji', 300, 740, [0, '#5f83c4'], [0.5, '#8fb0de'], [1, '#d5e4f1']) +
      depth('hill1', 610, 760, [0, '#9cc9b4'], [1, '#d3e8cf']) +
      depth('hill2', 680, 810, [0, '#6dbb83'], [1, '#a8d99a']) +
      depth('river', BANK, H, [0, '#9fe0e2'], [0.5, '#5fc3d0'], [1, '#3aa6bd']) +
      glow('halo', [0, '#ffd9c9', 0.9], [0.5, '#ffd9c9', 0.35], [1, '#ffd9c9', 0]) +
      [['#ffb3cc', '#ffe0ea'], ['#ff94b7', '#ffcede']].map(([outer, inner], i) => `<g id="bloom${i}">${times(5, k => `<path d="M0 0C-9 -6 -8 -16 -2.5 -17L0 -14L2.5 -17C8 -16 9 -6 0 0Z" transform="rotate(${k * 72})" fill="${k % 2 ? outer : inner}"/>`)}<circle r="3.2" fill="#e2487c"/></g>`).join(''),
    body:
      sky +
      at(1420, 300, '<circle r="260" fill="url(#halo)"/><circle r="104" fill="#ff6a5e"/>') +
      `<g class="drift" style="animation-duration:60s">${mist(1190, 168, 330, 22, '#fff', 0.9)}${mist(240, 260, 300, 20, '#fff', 0.85)}</g>` +
      // Ranges fading into the haze, then the mountain.
      '<path d="M-20 720V600L70 540L150 586L260 500L350 570L440 530L560 610L700 560L820 640L1300 640L1400 560L1500 600L1620 530V720Z" fill="url(#range)" opacity=".7"/>' +
      '<path d="M470 742C700 690 880 560 1010 396C1034 368 1048 358 1068 358C1084 364 1100 356 1118 360C1136 362 1146 372 1164 396C1290 560 1440 690 1660 742Z" fill="url(#fuji)"/><path d="M1010 396C1034 368 1048 358 1068 358C1084 364 1100 356 1118 360C1136 362 1146 372 1164 396C1190 430 1212 458 1236 486C1214 480 1206 500 1190 482C1176 500 1166 530 1150 496C1138 480 1128 520 1112 548C1098 520 1090 482 1076 500C1060 526 1052 496 1040 480C1026 500 1010 520 996 490C982 500 962 498 936 488C964 458 988 426 1010 396Z" fill="#fff"/><path d="M1118 360C1136 362 1146 372 1164 396C1190 430 1212 458 1236 486C1214 480 1206 500 1190 482C1180 462 1150 420 1118 360Z" fill="#dbe7f5"/>' +
      `<g class="drift" style="animation-duration:46s;animation-delay:-20s">${mist(840, 560, 420, 24, '#fff', 0.85)}${mist(1330, 610, 260, 20, '#fff', 0.8)}</g>` +
      `<path d="M-20 ${BANK}V650C120 600 260 620 420 670C600 720 800 690 980 700C1200 712 1400 640 ${W + 20} 660V${BANK}Z" fill="url(#hill1)"/>` +
      times(15, i => { const x = 20 + i * 112 + r(-30, 30); return at(x, 706 + r(-10, 12), `<path d="M-20 0C-26 -14 -12 -24 -4 -20C4 -30 22 -22 20 -8C24 -2 18 2 12 1H-14Z" fill="${['#ffb3cc', '#f7a0bf', '#8cc79a'][i % 3]}"/>`, r(0.8, 1.3)) }) +
      // The line, and what goes by on it.
      `<path d="M-20 736H${W + 20}V748H-20Z" fill="#c9d3df"/><path d="M-20 736H${W + 20}V739H-20Z" fill="#fff"/><path d="${times(17, i => `M${i * 104 - 30} 748h16v60h-16z`)}" fill="#b4c0cf"/>` +
      at(0, 736, moving('train', 30, 4, train)) +
      `<path d="M-20 ${H}V752C100 744 240 760 380 782C600 806 900 790 1120 796C1300 800 1460 770 ${W + 20} 762V${H}Z" fill="url(#hill2)"/>` +
      at(176, 786, pagoda(), 1.16) +
      puff(40, 806, 1.35, 0) + puff(330, 806, 1.2, 1) + puff(424, 812, 0.9, 0) + puff(1240, 808, 1, 1) + puff(1330, 804, 1.3, 0) + puff(1560, 800, 1.55, 1) +
      `<rect y="${BANK + 12}" width="${W}" height="${H - BANK}" fill="url(#river)"/><path d="M760 ${BANK + 14}H1460L1160 958C1130 972 1060 972 1030 958Z" fill="#5f83c4" opacity=".13"/><path d="M960 900L1030 958C1060 972 1130 972 1160 958L1230 900L1190 912L1150 896L1100 914L1050 896L1000 912Z" fill="#fff" opacity=".34"/><path d="M-20 ${BANK + 10}H${W + 20}V${BANK + 17}H-20Z" fill="#d9c7b4"/>` +
      times(30, () => `<path class="glint" d="M${n(r(0, W))} ${n(r(BANK + 28, 992))}h${n(r(30, 100))}" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round" ${pace(r(3, 6), r(0, 6))}/>`) +
      at(1246, 812, pole) +
      '<path d="M428 830C440 800 460 790 480 786H616C640 790 660 800 672 830Z" fill="url(#river)"/>' + at(548, 778, bridge, 0.92) +
      // The gate in the water, on the right.
      at(1506, 900, '<path d="M-62 0L-54 -196H-38L-44 0ZM62 0L54 -196H38L44 0Z" fill="#e2483d"/><path d="M-70 -150H70V-134H-70ZM-5 -190H5V-150H-5Z" fill="#e2483d"/><path d="M-104 -214C-60 -202 60 -202 104 -214L98 -190C60 -182 -60 -182 -98 -190Z" fill="#e2483d"/><path d="M-110 -224C-60 -211 60 -211 110 -224L104 -212C60 -200 -60 -200 -104 -212Z" fill="#33304a"/><path d="M-66 -10H-40V2H-66ZM66 -10H40V2H66Z" fill="#33304a"/><path class="glint" d="M-62 6H-42L-46 66H-56ZM62 6H42L46 66H56Z" fill="#e2483d" opacity=".4" style="animation-name:none;opacity:.35"/>') +
      lane(866, 'east', 130, 50, [[420, moving('bob', 4, 0, punt)], [1640, moving('bob', 4.6, 2, punt)]]) +
      lane(936, 'west', 90, 30, [[200, `<g class="wag">${fish('#ff7a4d', '#fff')}</g>`], [560, `<g class="wag" style="animation-delay:-.4s">${fish('#fff', '#ee4b46')}</g>`], [1300, `<g class="wag">${fish('#ffc04d', '#ff7a4d')}</g>`], [1900, `<g class="wag" style="animation-delay:-.6s">${fish('#fff', '#ee4b46')}</g>`]]) +
      lane(968, 'east', 76, 12, [[90, `<g class="wag">${fish('#fff', '#ff7a4d')}</g>`], [900, `<g class="wag" style="animation-delay:-.3s">${fish('#ee4b46', '#fff')}</g>`], [1500, `<g class="wag">${fish('#ffc04d', '#fff')}</g>`], [2160, `<g class="wag" style="animation-delay:-.5s">${fish('#ff7a4d', '#fff')}</g>`]]) +
      lily(90, 920, 1.1, true) + lily(210, 960, 1.3, false) + lily(310, 900, 0.9, true) + lily(1130, 960, 1.1, true) +
      lane(300, 'east', 80, 20, [[420, crane(0.9, 0)], [520, at(0, 44, crane(1, 0.4), 0.84)], [600, at(0, -34, crane(0.94, 0.8), 0.72)], [1700, at(0, 70, crane(1, 0.2), 0.9)], [1800, at(0, 24, crane(0.92, 0.6), 0.76)]]) +
      // The near bank.
      `<path d="M${W + 20} ${H + 20}V926C1520 922 1420 934 1340 950C1260 966 1200 984 1170 ${H + 20}Z" fill="url(#shore)"/><path d="M${W + 20} 926C1520 922 1420 934 1340 950C1260 966 1200 984 1170 ${H + 20}" stroke="#d3f0b4" stroke-width="3" fill="none"/>` +
      times(16, i => `<circle cx="${n(r(1290, 1590))}" cy="${n(r(966, 996))}" r="${n(r(2.4, 4.2))}" fill="${['#fff', '#ffc2d5', '#ffe08a'][i % 3]}"/>`) +
      at(1566, 984, stoneLamp, 1.05) + at(1424, 988, stroller, 0.98) + at(1320, 990, shiba, 0.94) +
      at(-14, 20, moving('bough', 7, 0, branch(30, 500, 190))) +
      `<g transform="translate(${W + 14} -6) scale(-1 1)">${moving('bough', 8, 3, branch(26, 400, 200))}</g>` +
      lantern(66, 38, 60, 0.95, 0) + lantern(1540, 30, 84, 1, 1) + lantern(1462, 40, 40, 0.8, 2) +
      petals,
  })
}
