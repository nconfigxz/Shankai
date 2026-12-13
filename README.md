# Shenkai

<p align="center"><img src="shenkai-logo-transparent.png" alt="Shenkai" width="600"></p>

**The long road of the blade.** A pixel art samurai duel game that runs in your browser. No installs, no build step. One good cut can end a fight, so every move matters.

![A duel on the road](docs/duel.jpg)

![Main menu](docs/menu.jpg)

## How it plays

You control one samurai with two sticks. The left stick moves your body and the right stick moves your sword. A slow drag guides the blade, while a quick swipe cuts. The faster you swipe, the harder it lands.

| Action | How to do it |
| --- | --- |
| Walk | Drag the left stick |
| Dash | Flick the left stick to one side |
| Crouch | Pull the left stick down |
| Cut | Swipe the right stick |
| Lunge | Flick both sticks toward the enemy |

A short tutorial teaches all of this the first time you play.

## Skills

Drag the right stick far past its edge to open the skill ring.

![Skill ring](docs/skill-ring.jpg)

| Icon | Skill | Ready when |
| --- | --- | --- |
| White arrow | Charged Slash | Short cooldown |
| Z | Zone | Cooldown |
| Red X | Thousand Cuts | Red meter is full |
| Gold sword | Heaven Splitter | Gold meter is full |

### Charged Slash
Hold to gather power, then release a long drawing cut.

![Charged Slash](docs/charged-slash.jpg)

### Zone
Time slows for your enemy while you stay fast.

![Zone](docs/zone.jpg)

## Ultimates

Dealing damage fills your meters.

### Thousand Cuts
The red meter. Swipe anywhere on screen and every swipe slices.

![Thousand Cuts](docs/thousand-cuts.jpg)

### Heaven Splitter
The gold meter and your strongest skill. Kneel, plant the sword, and watch.

![Heaven Splitter stance](docs/heaven-splitter-kneel.jpg)

![Heaven Splitter strike](docs/heaven-splitter.jpg)

## Impact frames

Big moments flash the whole screen. Each skill has its own colors, flipping from dark to light.

| Skill | Dark frame | Light frame |
| --- | --- | --- |
| Zone | ![Zone dark](docs/impact-zone-dark.jpg) | ![Zone light](docs/impact-zone-light.jpg) |
| Thousand Cuts | ![Thousand Cuts dark](docs/impact-cuts-dark.jpg) | ![Thousand Cuts light](docs/impact-cuts-light.jpg) |
| Heaven Splitter | ![Heaven Splitter dark](docs/impact-splitter-dark.jpg) | ![Heaven Splitter light](docs/impact-splitter-light.jpg) |

## Wounds and gore

> Warning: this game shows blood and dismemberment.

Hits land where the blade touches. Arms can be lost, swords can drop, and bleeding drains you. Your wounds follow you into the next duel, and you can tend them after a win.

![Aftermath of a duel](docs/gore.jpg)

## Smart opponents

The enemy plays with the same two sticks you do. It gets no extra speed or damage. It only gets better at reading you.

* Changes mood mid fight: pressing, probing, baiting or showing off
* Dashes in, cuts, and slips back out
* Punishes your missed swings
* Sometimes taunts you to come closer, then springs the trap
* Comes in different temperaments, from Patient to Blitz to Aura Farmer
* Sharpens its judgement as your win streak grows

## The road

Win to keep walking. Each duel brings a new opponent and a new place, with changing landscapes and skies. Lose, and your run ends.

## Run it

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. On a phone, turn it sideways and go fullscreen.

## Under the hood

| File | Purpose |
| --- | --- |
| `index.html` | The whole game: physics, combat, AI, art and audio |
| `api/presence.js` | Optional serverless function that counts players online |
| `docs/` | Screenshots for this page |

Plain JavaScript and HTML canvas. Progress is saved in your browser.

Shenkai
