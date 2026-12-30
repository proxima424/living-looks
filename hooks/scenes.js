import { cyberpunk } from './scene-cyberpunk.js'
import { forest } from './scene-forest.js'
import { miami } from './scene-miami.js'
import { neon } from './scene-neon.js'
import { orbit } from './scene-orbit.js'
import { sakura } from './scene-sakura.js'
import { sunny } from './scene-sunny.js'
import { techno } from './scene-techno.js'
import { tide } from './scene-tide.js'

const SCENES = {
  neon: [neon, 'A neon city at night: cars in the street, flying traffic overhead, a big wheel turning, a noodle stall open late and a train passing in front of the setting sun'],
  cyberpunk: [cyberpunk, 'A narrow street between tall towers in the rain, with a dragon made of light swimming between them, traffic, neon signs and a robot under an umbrella'],
  techno: [techno, 'A city built on a giant turning record, its towers rising and falling like sound levels, with people dancing in the grooves and a mirror ball for a moon'],
  orbit: [orbit, 'A ringed planet and a spiral galaxy, with a colony under glass on a moon, a turning space station, a rocket and an astronaut waving'],
  forest: [forest, 'Northern lights over snowy peaks and a lake, with a lit cabin, a campfire, a stag and somebody out in a canoe'],
  tide: [tide, 'A small sailboat under the moon, and beneath it a whale, jellyfish, a turtle, a brass submarine and a sunken ship'],
  sunny: [sunny, 'A bright valley with hot-air balloons, a steam train on a stone viaduct, a rowing boat, and a child on a swing under a great tree'],
  miami: [miami, 'A beach front at noon: palms, pastel hotels, sailboats, dolphins, skaters and open-top cars'],
  sakura: [sakura, 'Cherry blossom falling by a river, with a pagoda, carp streamers, cranes and a fast train under a snowy mountain'],
}
const drawn = new Map()

export const isScene = name => Object.hasOwn(SCENES, name)

/** Drawn the first time it's asked for, then kept: a hook has little time to run. */
export function sceneOf(name) {
  if (!drawn.has(name)) {
    const [draw, alt] = SCENES[name]
    drawn.set(name, { source: draw(), alt })
  }
  return drawn.get(name)
}
