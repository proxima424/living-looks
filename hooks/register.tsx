import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import type { LookName } from '../types'
import { makeColors } from './make-colors.js'
import { isScene, sceneOf } from './scenes.js'
import { THUMBS } from './thumbs.js'

const NAME = 'living-looks'
const PANE = 'looks'
const KEY = 'choice'
const FIRST = 'neon'

/** What this session shows, so the catalogue can mark it. */
const current = atom({ plugin: 'living-looks', key: 'look' } as const, FIRST, { shape: 'look-1' })

type Made = ReturnType<typeof makeColors>
type Mode = 'light' | 'dark'
type Look = {
  mode: Mode
  about: string
  /** How much of the page's own color lies over the scene, 0 to 1. */
  veil?: number
  /** How round the person's bubble is. */
  radius?: number
  /** Its opposite number: what `light` or `dark` turns it into. */
  other: LookName
  colors: () => Made
}
type Five = [accent: string, danger: string, success: string, warning: string, pro: string]

// Shades that read on a tinted page, where the stock diff colors wash out.
const git = {
  added: '#1f6b34',
  removed: '#a02c22',
  modified: '#7d5200',
  merged: '#6540a0',
  closed: '#a02c22',
  conflicting: '#8f3f00',
  draft: '#4c5560',
}
const roles = ([accent, danger, success, warning, pro]: Five) => ({ accent, danger, success, warning, pro })

/** Page, card, panel, menu, then text from strongest to faintest. */
const night = (label: string, five: Five, [s0, s1, s2, s3, t0, t1, t2]: string[]) => () =>
  makeColors({
    label,
    only: 'dark',
    roles: roles(five),
    dark: {
      gray: {
        anchors: {
          'surface-0': s0!,
          'surface-1': s1!,
          'surface-2': s2!,
          'surface-3': s3!,
          'text-primary': t0!,
          'text-secondary': t1!,
          'text-muted': t2!,
        },
      },
    },
  })
/** Page, card, panel, then text from strongest to faintest. */
const day = (label: string, five: Five, [s0, s1, s2, t0, t1, t2]: string[]) => () =>
  makeColors({
    label,
    only: 'light',
    roles: roles(five),
    light: {
      gray: {
        anchors: {
          'surface-0': s0!,
          'surface-1': s1!,
          'surface-2': s2!,
          'text-primary': t0!,
          'text-secondary': t1!,
          'text-muted': t2!,
        },
      },
      git,
    },
  })

const LOOKS: Record<LookName, Look> = {
  neon: {
    mode: 'dark',
    about: 'a city after dark: cars, a big wheel, noodles at midnight',
    veil: 0.3,
    other: 'miami',
    colors: night('Neon', ['#e0349a', '#e04a4a', '#22a58c', '#d0912c', '#7a63f2'], ['#0b0915', '#130f20', '#1b162c', '#1f1933', '#f3eefc', '#cbc1df', '#aca2c4']),
  },
  cyberpunk: {
    mode: 'dark',
    about: 'a wet street, and a dragon made of light above it',
    veil: 0.3,
    radius: 4,
    other: 'miami',
    colors: night('Cyberpunk', ['#b89a00', '#e0434f', '#16a08f', '#d08a2c', '#d1408f'], ['#041013', '#0a1b1f', '#10272c', '#132c32', '#e6f7f4', '#bcd5d1', '#9dbcb8']),
  },
  techno: {
    mode: 'dark',
    about: 'a whole city on one spinning record',
    veil: 0.28,
    radius: 4,
    other: 'sunny',
    colors: night('Techno', ['#6f9a12', '#e0523a', '#2f9e6a', '#c9912a', '#5a78ff'], ['#070709', '#101116', '#181a21', '#1c1e26', '#f0f2f5', '#c6cad4', '#a3a8b5']),
  },
  orbit: {
    mode: 'dark',
    about: 'a ringed planet, a galaxy and a town under glass',
    veil: 0.28,
    other: 'sunny',
    colors: night('Orbit', ['#d9683a', '#e04a62', '#2aa38f', '#c9942c', '#7c6cf0'], ['#080a1a', '#10132a', '#1a1e3c', '#1e2244', '#eef0fc', '#c5cae4', '#a8afd0']),
  },
  forest: {
    mode: 'dark',
    about: 'northern lights, a warm cabin and a canoe',
    veil: 0.34,
    other: 'sunny',
    colors: night('Forest', ['#1fa676', '#d0503f', '#3f9f57', '#c08a2a', '#7d63cf'], ['#0a1215', '#101b1f', '#17252a', '#1a292f', '#e8f1ee', '#c2d2ce', '#a3b7b3']),
  },
  tide: {
    mode: 'dark',
    about: 'a small boat above, a whale below',
    veil: 0.34,
    other: 'sakura',
    colors: night('Tide', ['#1f8fc0', '#cf5145', '#2f9a78', '#c48c35', '#6b74cf'], ['#07101a', '#0e1a27', '#152434', '#18293a', '#e8f0f7', '#bfcedc', '#9db0c2']),
  },
  ink: {
    mode: 'dark',
    about: 'warm and lamp-lit, nothing moves',
    other: 'paper',
    colors: night('Ink', ['#2f5d8c', '#b3392f', '#4e7d3a', '#a86f14', '#6d4f94'], ['#1f1a15', '#28221b', '#2f2820', '#342c23', '#f0e7d7', '#cfc4b2', '#aca08d']),
  },
  sunny: {
    mode: 'light',
    about: 'balloons, a steam train and a swing in the big tree',
    veil: 0.26,
    other: 'orbit',
    colors: day('Sunny', ['#c2410c', '#b3261e', '#1f7a3d', '#8a5a00', '#6a42c2'], ['#eaf7ff', '#f5fbff', '#ffffff', '#0f2738', '#23415a', '#2f4d66']),
  },
  miami: {
    mode: 'light',
    about: "neon's city at noon: palms, dolphins, open-top cars",
    veil: 0.26,
    other: 'neon',
    colors: day('Miami', ['#c01463', '#b3261e', '#0f766e', '#8f4a00', '#6a42c2'], ['#fff3e8', '#fffaf4', '#ffffff', '#2b1838', '#46304f', '#533c5e']),
  },
  sakura: {
    mode: 'light',
    about: 'falling blossom, carp streamers and a fast train',
    veil: 0.28,
    other: 'tide',
    colors: day('Sakura', ['#b81f52', '#b3261e', '#1f7a4d', '#8a5a00', '#7a45b0'], ['#fff2f3', '#fffafa', '#ffffff', '#33202c', '#4c3541', '#59424e']),
  },
  paper: {
    mode: 'light',
    about: 'cream paper, nothing moves',
    other: 'ink',
    colors: day('Paper', ['#2f5d8c', '#b3392f', '#4e7d3a', '#a86f14', '#6d4f94'], ['#e2d2b1', '#e8dabd', '#eee2c9', '#241b11', '#3e3222', '#4d3f2c']),
  },
}
const NAMES = Object.keys(LOOKS) as LookName[]
const labelOf = (name: LookName) => name[0]!.toUpperCase() + name.slice(1)

const isLook = (value: unknown): value is LookName => NAMES.some(name => name === value)
/** A look by its name, or by enough of its start to tell it from the rest. */
function named(word: string): LookName | undefined {
  const close = word.length < 3 ? [] : NAMES.filter(name => name.startsWith(word))

  return isLook(word) ? word : close.length === 1 ? close[0] : undefined
}
const inMode = (look: LookName, mode: Mode): LookName => (LOOKS[look].mode === mode ? look : LOOKS[look].other)
const modeOf = (word: string): Mode | undefined =>
  word === 'light' || word === 'day' ? 'light' : word === 'dark' || word === 'night' ? 'dark' : undefined

/** The look a kept value names, or undefined where it names none. */
function lookIn(kept: unknown): LookName | 'off' | undefined {
  const { look, mode } = (kept ?? {}) as { look?: unknown; mode?: unknown }

  if (look === 'off') {
    return 'off'
  }

  // An earlier version kept a mode beside the name: its light looks are looks of their own now.
  return !isLook(look) ? undefined : mode === 'light' ? inMode(look, 'light') : look === 'paper' && mode === 'dark' ? 'ink' : look
}

/**
 * The one file every chat reads the choice from. The store won't do on its own:
 * each installed copy of this mod has a store of its own.
 */
async function sharedFile($: EngineInterface): Promise<string | undefined> {
  const home = (await $.env.get('HOME')) ?? (await $.env.get('USERPROFILE'))

  return home ? `${home}/.claude/${NAME}.json` : undefined
}

/** The look in the shared file; undefined where there's no file, or only half of one. */
async function sharedLook($: EngineInterface): Promise<LookName | 'off' | undefined> {
  try {
    const file = await sharedFile($)

    return file === undefined ? undefined : lookIn(JSON.parse(await $.fs.read(file)))
  } catch {
    return undefined
  }
}

/** Keeps a choice here, and where every other chat looks for it: true once it's there. */
async function keep($: EngineInterface, look: LookName | 'off'): Promise<boolean> {
  const kept = { look, mode: look === 'off' ? 'dark' : LOOKS[look].mode }
  await $.store.set(KEY, kept)

  try {
    const file = await sharedFile($)

    if (file === undefined) {
      return false
    }
    await $.fs.write(file, JSON.stringify(kept))

    return true
  } catch (error) {
    $.ui.log(`This look stays in this chat: ${String(error)}`)

    return false
  }
}

/** The shared choice, else the one stored here, else the first look. */
async function choice($: EngineInterface): Promise<LookName | 'off'> {
  return (await sharedLook($)) ?? lookIn(await $.store.get(KEY)) ?? FIRST
}

/** Paints a look, and answers why nothing draws it here, or undefined when it's drawn. */
async function paint($: EngineInterface, name: LookName): Promise<string | undefined> {
  const { mode, colors, veil = 0.3, radius = 18 } = LOOKS[name]
  const made = colors()
  const plain: ThemeSetArgs = {
    colors: made.theme,
    overrideColorScheme: mode,
    ...(isScene(name) ? { backdrop: { scene: name, glass: { blur: 0, opacity: veil } } } : {}),
  }
  const refused = made.problems.find(line => line.startsWith("Desktop won't paint"))

  if (refused !== undefined) {
    $.ui.log(`${name}: ${refused}`)
  }
  const style: ThemeStyle = {
    UserMessage: {
      color: 'text-primary',
      backgroundColor: 'surface-2',
      borderColor: 'border-strong',
      radius,
      paddingX: 16,
      paddingY: 10,
    },
  }

  try {
    const set = await $.theme.set({ ...plain, style })

    return set.isDrawn ? undefined : set.reason
  } catch (error) {
    // An older app may not take `style`: the look is still itself without it.
    $.ui.log(String(error))
    const set = await $.theme.set(plain)

    return set.isDrawn ? undefined : set.reason
  }
}

/** What this chat shows, so that only a real change repaints it. */
let shown: LookName | 'off' | undefined
/** What the shared file last said. Following its changes, not its difference from
 *  `shown`, keeps a look that couldn't be written there from being undone. */
let heard: LookName | 'off' | undefined
let isFollowing = false
/** How often an open chat checks whether another one changed the look. */
const FOLLOW_MS = 2000

/** Shows a look in this chat, or the app's own; answers as `paint` does. */
async function show($: EngineInterface, name: LookName | 'off'): Promise<string | undefined> {
  shown = name
  await update($, current, () => name)

  if (name === 'off') {
    await $.theme.clear()

    return undefined
  }

  return paint($, name)
}

/** Keeps a choice for every chat, open or yet to come, and shows it in this one. */
async function pick($: EngineInterface, name: LookName | 'off'): Promise<string | undefined> {
  shown = name

  if (await keep($, name)) {
    heard = name
  }

  return show($, name)
}

/** Takes up what another chat has picked since the last look at the shared file. */
async function follow($: EngineInterface): Promise<void> {
  if (isFollowing) {
    return
  }
  isFollowing = true

  try {
    const before = heard
    const now = await sharedLook($)

    // A pick made while the file was being read makes what was read old news.
    if (now !== undefined && now !== heard && heard === before) {
      heard = now

      if (now !== shown) {
        await show($, now)
      }
    }
  } catch (error) {
    $.ui.log(String(error))
  } finally {
    isFollowing = false
  }
}

const list = (now: LookName | 'off') =>
  NAMES.map(name => `- **${name}**${name === now ? ' (on now)' : ''}: ${LOOKS[name].about}`).join('\n')
const HOW = 'It changes every open chat. Type `/look miami` to switch, `/look next` to step through them, `/look light` or `/look dark` for the other side of the one you have, and `/look off` for the app\'s own look.'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'look',
      description: 'Change how the app looks: open the catalogue, or name a look',
      argumentHint: `[${NAMES.join('|')}|next|light|dark|off]`,
      immediate: true,
    })
    heard = await sharedLook($)
    const look = await choice($)

    if (look === 'off') {
      shown = look
      await update($, current, () => look)
    } else {
      await show($, look)
    }
    $.clock.every(FOLLOW_MS, () => void follow($))

    return next(e)
  })

  on('command.run', { command: 'look' }, async ($, e) => {
    const words = e.args.toLowerCase().split(/\s+/).filter(Boolean)
    const now = await choice($)

    if (words.length === 0) {
      const { isPlaced } = await $.ui.open({ id: PANE, title: 'Looks' })

      return { text: isPlaced ? `Pick one in the Looks pane. ${HOW}` : `${list(now)}\n\n${HOW}`, isTextDisplayOnly: true }
    }

    if (words.length === 1 && words[0] === 'off') {
      await pick($, 'off')

      return { text: "Back to the app's own look.", isTextDisplayOnly: true }
    }
    const strange = words.find(word => word !== 'next' && named(word) === undefined && modeOf(word) === undefined)

    if (strange !== undefined) {
      return { text: `There's no look called "${strange}".\n\n${list(now)}\n\n${HOW}`, isTextDisplayOnly: true }
    }
    const from = now === 'off' ? FIRST : now
    const said = words.map(named).find(isLook)
    const mode = words.map(modeOf).find(one => one !== undefined)
    const base = said ?? (words.includes('next') ? NAMES[(NAMES.indexOf(from) + 1) % NAMES.length]! : from)
    const look = mode === undefined ? base : inMode(base, mode)
    const reason = await pick($, look)
    const text = `${labelOf(look)}: ${LOOKS[look].about}.`

    return { text: reason === undefined ? text : `${text}\nIt isn't drawn here: ${reason}`, isTextDisplayOnly: true }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const kit = $.ui.resolve(e)
    const { Box, Button, Text } = kit
    // A terminal has no pictures: there the catalogue is names alone.
    const Svg = 'Svg' in kit ? kit.Svg : undefined
    const now = await read($, current)
    const shelf = (title: string, mode: Mode) => (
      <Box flexDirection="column" gap={1}>
        <Text bold>{title}</Text>
        <Box flexDirection="row" flexWrap="wrap" gap={1}>
          {NAMES.filter(name => LOOKS[name].mode === mode).map(name => (
            <Button
              key={name}
              label={`${labelOf(name)}: ${LOOKS[name].about}`}
              plain
              onPress={async () => {
                await pick($, name)
              }}
            >
              <Box flexDirection="column">
                {Svg === undefined ? null : <Svg source={THUMBS[name]} alt={LOOKS[name].about} width={176} height={99} />}
                <Text bold={name === now}>{name === now ? `${labelOf(name)} (on now)` : labelOf(name)}</Text>
              </Box>
            </Button>
          ))}
        </Box>
      </Box>
    )

    return (
      <Box flexDirection="column" gap={1}>
        {shelf('After dark', 'dark')}
        {shelf('Daytime', 'light')}
        <Button
          key="off"
          dimColor
          onPress={async () => {
            await pick($, 'off')
          }}
        >
          Use the app's own look
        </Button>
      </Box>
    )
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const { plugin, scene } = e.props

    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || plugin !== NAME || !isScene(scene)) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    const { source, alt } = sceneOf(scene)

    return <Svg source={source} alt={alt} isInteractive />
  })
}
