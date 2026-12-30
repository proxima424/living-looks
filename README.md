# Living Looks

Eleven looks for the Claude desktop app. Nine of them have a moving scene behind your chat, so there is something to watch while Claude works.

![Nine of the looks, moving](images/preview.webp)

## Install

**In the desktop app:** click **+** next to the prompt box, then **Plugins**, then **Add marketplace**. Enter `proxima424/living-looks`, then choose **Add plugin**.

**In a terminal session of Claude Code:**

```
/plugin install living-looks --marketplace proxima424/living-looks
```

Answer `y` to add the marketplace, then pick a scope. The user scope turns it on in all your sessions.

**From a shell:**

```bash
claude plugin install living-looks --marketplace proxima424/living-looks
```

The scenes are drawn in the desktop app. Start a new chat after installing, and it opens in `neon`.

## Use

| Type | What it does |
|---|---|
| `/look` | Opens the catalogue, so you can pick with a click |
| `/look tide` | Switches to a look by name |
| `/look next` | Steps to the next look |
| `/look light` or `/look dark` | Switches to the light or dark partner of the look you have |
| `/look off` | **Goes back to the app's normal look** |

One `/look` changes every open chat, and new chats start with it.

To remove it completely, type `/look off` first, then uninstall the plugin.

## Dark looks

### neon

A city after dark, with a big wheel, a ramen stall and cars that never stop.

![The neon look behind a sample chat](images/neon.webp)

### cyberpunk

A wet street, and a dragon made of light swimming between the towers.

![The cyberpunk look behind a sample chat](images/cyberpunk.webp)

### techno

A whole city on one spinning record. The towers are the level meters.

![The techno look behind a sample chat](images/techno.webp)

### orbit

A ringed planet, a spiral galaxy and a small town under glass.

![The orbit look behind a sample chat](images/orbit.webp)

### forest

Northern lights over a lake, with a warm cabin, a campfire and a canoe.

![The forest look behind a sample chat](images/forest.webp)

### tide

A small boat above, and a whale below.

![The tide look behind a sample chat](images/tide.webp)

### ink

Warm and lamp-lit. Nothing moves.

![The ink look behind a sample chat](images/ink.webp)

## Light looks

### sunny

Balloons, a steam train and a swing in the big tree.

![The sunny look behind a sample chat](images/sunny.webp)

### miami

Neon's city at noon, with palms, dolphins and open-top cars.

![The miami look behind a sample chat](images/miami.webp)

### sakura

Falling blossom, carp streamers and a fast train under the mountain.

![The sakura look behind a sample chat](images/sakura.webp)

### paper

Cream paper. Nothing moves.

![The paper look behind a sample chat](images/paper.webp)

The pictures are previews: the plugin's own scenes and main colors in a simplified app window, with made-up chats. The real app's layout differs a little.

## Good to know

- **Pure vector.** Each scene is one SVG, drawn by code and moved with CSS. The files in `images/` are only for this page.
- **Reduced motion.** Each scene has a still version, for people who ask their system for less motion.
- **Private.** It makes no network requests and does not read your chats. It saves one small file, `~/.claude/living-looks.json`, with the name of the look you picked.
