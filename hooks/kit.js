// What every scene is drawn with. A scene is one SVG: flat vector shapes, moved
// by CSS on transform and opacity alone so it stays cheap. Every moving part also
// has a resting place in the plain markup: that still picture is what a person who
// asked for reduced motion gets.
//
// The chat covers the middle half of the window. So the busy and the bright sit at
// the sides and along the foot, and the middle stays calm.

export const W = 1600
export const H = 1000

/** The same "random" numbers each time, so a scene never reshuffles on reload. */
export function seeded(seed) {
  let s = seed
  return (from, to) => {
    s = (s * 16807) % 2147483647
    return from + (s / 2147483647) * (to - from)
  }
}

export const n = value => String(Math.round(value * 10) / 10)
export const times = (count, make) => Array.from({ length: count }, (_, i) => make(i)).join('')
/** 0 in the middle of the picture, 1 at its left and right edges. */
export const edge = x => Math.min(1, Math.abs(x - W / 2) / (W / 2))

/** A closed shape in whole units, each point written as a step from the last. */
export function shape(points) {
  const at = points.map(([x, y]) => [Math.round(x), Math.round(y)])
  const steps = at.slice(1).map(([x, y], i) => `${x - at[i][0]} ${y - at[i][1]}`)
  return `M${at[0][0]} ${at[0][1]}l${steps.join(' ')}z`
}

/** A color is raw, or the name of one of the scene's own `vars`. */
export const ink = color => (color.startsWith('#') ? color : `var(--${color})`)
const stops = list =>
  list.map(([at, color, opacity = 1]) => `<stop offset="${at}" style="stop-color:${ink(color)};stop-opacity:${opacity}"/>`).join('')
/** Top to bottom of whatever it fills, or left to right. */
export const down = (id, ...list) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops(list)}</linearGradient>`
export const across = (id, ...list) => `<linearGradient id="${id}">${stops(list)}</linearGradient>`
/** Between two heights of the picture: how distance fades into haze. */
export const depth = (id, y0, y1, ...list) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${n(y0)}" x2="0" y2="${n(y1)}">${stops(list)}</linearGradient>`
export const glow = (id, ...list) => `<radialGradient id="${id}">${stops(list)}</radialGradient>`
/** A glow with its bright point off center. */
export const lit = (id, fx, fy, ...list) =>
  `<radialGradient id="${id}" cx=".5" cy=".5" r=".5" fx="${fx}" fy="${fy}">${stops(list)}</radialGradient>`

/** A start partway through and a pace of its own, so no two parts move together. */
export const pace = (seconds, offset) => `style="animation-duration:${n(seconds)}s;animation-delay:-${n(offset)}s"`
/** A part in its place, moved by the motion `name`. */
export const moving = (name, seconds, offset, inner) => `<g class="${name}" ${pace(seconds, offset)}>${inner}</g>`
export const at = (x, y, inner, scale = 1) =>
  `<g transform="translate(${n(x)} ${n(y)})${scale === 1 ? '' : ` scale(${scale})`}">${inner}</g>`
export const use = (id, x, y, scale = 1, color) =>
  `<use href="#${id}" transform="translate(${n(x)} ${n(y)})${scale === 1 ? '' : ` scale(${typeof scale === 'number' ? Math.round(scale * 100) / 100 : scale})`}"${color ? ` style="color:${color}"` : ''}/>`

export function svg({ vars = [], css = '', defs = '', body }) {
  const colors = vars.map(([name, value]) => `--${name}:${value}`).join(';')

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">` +
    `<style>${colors && `svg{${colors}}`}${MOTION}${css}</style>` +
    `<defs>${defs}</defs>${body}</svg>`
  )
}

/** Dusk down the middle of a night scene, where the words go; the sides stay bright. */
export const calm = (color, strength) =>
  `<linearGradient id="calm">${stops([[0.1, color, 0], [0.27, color, strength], [0.74, color, strength], [0.86, color, 0]])}</linearGradient><rect width="${W}" height="${H}" fill="url(#calm)"/>`

export const sky = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`

/** Lanes repeat every STRETCH and slide by exactly that, so a loop has no seam. */
export const STRETCH = 2400

const MOTION =
  `@keyframes east{to{transform:translateX(${STRETCH}px)}}` +
  `@keyframes west{to{transform:translateX(-${STRETCH}px)}}` +
  '@keyframes drift{from{transform:translateX(-80px)}to{transform:translateX(80px)}}' +
  '@keyframes breathe{from{opacity:.6}to{opacity:1}}' +
  '@keyframes twinkle{from{opacity:.15}to{opacity:.95}}' +
  '@keyframes glint{from{transform:scaleX(.4);opacity:.15}to{transform:scaleX(1.1);opacity:.9}}' +
  '@keyframes bob{from{transform:translateY(-7px)}to{transform:translateY(7px)}}' +
  '@keyframes rock{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}' +
  '@keyframes spin{to{transform:rotate(360deg)}}' +
  '@keyframes level{from{transform:scaleY(.18)}to{transform:scaleY(1)}}' +
  '@keyframes ring{from{transform:scale(.1);opacity:.9}to{transform:scale(1);opacity:0}}' +
  '@keyframes puff{0%{transform:translate(0,0) scale(.35);opacity:0}20%{opacity:.8}100%{transform:translate(26px,-120px) scale(1.7);opacity:0}}' +
  '.east{animation:east 20s linear infinite}.west{animation:west 20s linear infinite}' +
  '.drift{animation:drift 50s ease-in-out infinite alternate}' +
  '.breathe{animation:breathe 9s ease-in-out infinite alternate}' +
  '.twinkle{animation:twinkle 6s ease-in-out infinite alternate}' +
  '.glint{transform-box:fill-box;transform-origin:50% 50%;animation:glint 5s ease-in-out infinite alternate}' +
  '.bob{animation:bob 6s ease-in-out infinite alternate}' +
  '.rock{animation:rock 5s ease-in-out infinite alternate}' +
  '.spin{animation:spin 20s linear infinite}' +
  '.level{transform-box:fill-box;transform-origin:50% 100%;animation:level 1s ease-in-out infinite alternate}' +
  '.ring{animation:ring 5s ease-out infinite}' +
  '.puff{animation:puff 7s ease-out infinite}'

/** Things along a road, as [place, markup], sliding one way for ever. */
export function lane(y, toward, seconds, offset, things) {
  const one = things.map(([x, inner]) => at(x, 0, toward === 'east' ? inner : `<g transform="scale(-1 1)">${inner}</g>`)).join('')
  const copies = toward === 'east' ? [-STRETCH, 0] : [0, STRETCH]

  return at(0, y, moving(toward, seconds, offset, copies.map(x => at(x, 0, one)).join('')))
}

/** One passer-by per loop: across in `share` percent of it, then out of sight. */
export const passing = (name, fromX, toX, rise, share) =>
  `@keyframes ${name}{0%{transform:translate(${fromX}px,0)}${share}%,100%{transform:translate(${toX}px,${rise}px)}}` +
  `.${name}{animation:${name} 30s linear infinite}`

export const stars = (r, count, low, color = 'star') =>
  `<g style="fill:${ink(color)}">` +
  times(count, i => {
    const dot = `cx="${n(r(0, W))}" cy="${n(low * r(0, 1) ** 1.4)}" r="${n(r(0.5, 1.5))}"`
    return i % 3 === 0
      ? `<circle class="twinkle" ${dot} ${pace(r(4, 9), r(0, 9))}/>`
      : `<circle ${dot} opacity="${n(r(0.2, 0.8))}"/>`
  }) +
  '</g>'

// ---------------------------------------------------------------- vehicles

const wheel = (x, tire, hub, size = 7.5) =>
  `<circle cx="${x}" cy="${-size + 0.5}" r="${size}" fill="${tire}"/><circle cx="${x}" cy="${-size + 0.5}" r="${n(size * 0.45)}" fill="${hub}"/>`

/**
 * Cars seen from the side, about 100 long, wheels on 0 and facing east. The body
 * takes the color it's used with. At night they throw light ahead and behind.
 */
export function vehicles({ glass, tire, hub, head, tail, shade = '#000', night = false, skin = '#e9b48c' }) {
  const lights = (front, y) =>
    `<rect x="${front - 5}" y="${y}" width="5" height="4" rx="1.5" fill="${head}"/><rect x="0" y="${y}" width="4" height="4.5" rx="1" fill="${tail}"/>` +
    (night
      ? `<path d="M${front} ${y + 1}L${front + 150} ${y - 16}V6L${front} ${y + 5}Z" fill="url(#beam)"/><ellipse cx="0" cy="${y + 2}" rx="17" ry="9" fill="url(#brake)"/>`
      : '')
  const under = long => `<ellipse cx="${long / 2}" cy="1" rx="${long * 0.52}" ry="3.4" fill="${shade}" opacity="${night ? 0.6 : 0.16}"/>`
  const car = (id, long, inner) => `<g id="${id}">${under(long)}${inner}</g>`

  return (
    (night ? across('beam', [0, head, 0.42], [1, head, 0]) + glow('brake', [0, tail, 0.6], [1, tail, 0]) : '') +
    car(
      'sedan',
      100,
      '<path d="M2 -10C1 -17 4 -20 12 -21L24 -23C32 -33 40 -36 52 -36C64 -36 70 -32 78 -23L92 -20C98 -18 100 -15 99 -8L97 -6H4Z" fill="currentColor"/>' +
        `<path d="M29 -23C35 -31 41 -33 50 -33V-23ZM54 -33C62 -33 67 -30 73 -23H54Z" fill="${glass}"/>` +
        `<path d="M6 -14H96" stroke="${shade}" stroke-opacity=".18" stroke-width="1.6"/>` +
        wheel(22, tire, hub) + wheel(78, tire, hub) + lights(99, -18),
    ) +
    car(
      'sport',
      100,
      '<path d="M1 -9C1 -16 6 -19 16 -19L34 -21C42 -28 50 -30 58 -29L74 -20L94 -14C99 -12 100 -9 98 -5H4ZM2 -18L-2 -25H13L11 -18Z" fill="currentColor"/>' +
        `<path d="M40 -21C46 -26 51 -27 57 -26L67 -20Z" fill="${glass}"/><path d="M8 -11H94" stroke="${shade}" stroke-opacity=".2" stroke-width="1.6"/>` +
        wheel(21, tire, hub, 8) + wheel(79, tire, hub, 8) + lights(98, -14),
    ) +
    car(
      'open',
      100,
      `<circle cx="47" cy="-29" r="5" fill="${skin}"/><path d="M42 -30C41 -36 52 -37 52 -31L36 -27Z" fill="${tail}"/><path d="M41 -18C41 -25 53 -25 54 -18Z" fill="${glass}"/>` +
        `<path d="M61 -20L68 -32" stroke="${glass}" stroke-width="2.4" stroke-linecap="round"/>` +
        '<path d="M2 -9C1 -17 5 -20 14 -21L38 -20L42 -17H57L62 -20L90 -19C98 -17 100 -12 98 -6H4Z" fill="currentColor"/>' +
        `<path d="M6 -13H96" stroke="#fff" stroke-opacity=".55" stroke-width="1.8"/>` +
        wheel(22, tire, hub) + wheel(78, tire, hub) + lights(98, -17),
    ) +
    car(
      'van',
      100,
      '<path d="M2 -10V-38C2 -42 4 -44 8 -44H64C73 -44 78 -40 84 -28L95 -24C99 -22 100 -19 99 -8L97 -6H4Z" fill="currentColor"/>' +
        `<path d="M58 -39H65C71 -39 74 -36 78 -27H58ZM32 -39H53V-27H32ZM8 -39H27V-27H8Z" fill="${glass}"/>` +
        wheel(22, tire, hub) + wheel(78, tire, hub) + lights(99, -19),
    ) +
    car(
      'bus',
      176,
      '<rect x="0" y="-60" width="176" height="54" rx="7" fill="currentColor"/>' +
        `<path d="M9 -52h22v17h-22zM36 -52h22v17h-22zM63 -52h22v17h-22zM90 -52h22v17h-22zM117 -52h22v17h-22zM146 -52h24v22h-24z" fill="${glass}"/>` +
        `<path d="M0 -24H176" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>` +
        wheel(36, tire, hub, 9) + wheel(136, tire, hub, 9) + lights(176, -18),
    ) +
    car(
      'truck',
      150,
      `<rect x="0" y="-62" width="104" height="54" rx="3" fill="currentColor"/><path d="M106 -44H128C132 -44 134 -42 136 -38L143 -26C149 -25 150 -22 150 -17V-8H106Z" fill="currentColor"/><path d="M106 -44V-8M10 -52H94M10 -44H70" stroke="${shade}" stroke-opacity=".3" stroke-width="2.4" fill="none"/>` +
        `<path d="M113 -38H127C130 -38 131 -36 133 -33L137 -26H113Z" fill="${glass}"/>` +
        wheel(24, tire, hub, 9) + wheel(82, tire, hub, 9) + wheel(130, tire, hub, 9) + lights(150, -18),
    ) +
    car(
      'moped',
      54,
      `<path d="M20 -22C20 -36 26 -42 33 -40C38 -38 38 -30 34 -24L44 -20" stroke="${shade === '#000' ? '#1b2036' : shade}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="35" cy="-48" r="7" fill="currentColor"/><path d="M36 -50h6v4h-6z" fill="${glass}"/>` +
        '<path d="M4 -14C6 -22 14 -22 22 -21L30 -14L40 -14L44 -27L49 -26L48 -10L30 -8H8Z" fill="currentColor"/>' +
        wheel(9, tire, hub, 7) + wheel(46, tire, hub, 7) + lights(52, -24),
    )
  )
}
