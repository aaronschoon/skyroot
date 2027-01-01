# Skyroot
A VR climbing game for Meta Quest (also plays with mouse and keyboard). Serve this folder over https and open `index.html`.

Credits
- Scanned cliffs, boulders, trees, ferns, grasses and flowers: Poly Haven (CC0)
- Rock, moss and bark textures: ambientCG (CC0)
- three.js r170 (MIT licence)
- People, from Sketchfab, all modified (simplified, recoloured, jointed, given moving faces and turned into further villagers):
  - Sorrel: "High Elf Chaman" by UFRE Studio, CC BY 4.0, https://sketchfab.com/3d-models/1896424f91c6416884a699cfe03e2fc2
  - Isaure: "EIRVANNA // The Ivory Frost Oracle" by 6 (Atahan3D), CC BY 4.0, https://sketchfab.com/3d-models/8956fbef43bf4db9a9cae95987bab55b
  - Mirel: "Dark Elf Spellblade in Obsidian Armor" by Pigcraft, CC BY 4.0, https://sketchfab.com/3d-models/02a8d62e2a1b465581a8c715131a38ea
  - Bryn: "High Elf Archer with Recurve Longbow" by Pigcraft, CC BY 4.0, https://sketchfab.com/3d-models/39e9bcca7106454cb4eab3255c29fd06
  - Oswin: "Elf Mage" by noobozkurt, CC0, https://sketchfab.com/3d-models/f5def0142f1d4a0aa790f2f91cc7a267
  - Veshka, the Hollow Queen: made with Meshy (https://www.meshy.ai) from our own description, CC BY 4.0; face, hair and lace redrawn, joints and wings added
  - Warden Seren: "AELTHORYS // The Ivory Dawnwarden" by 6 (Atahan3D), CC BY 4.0, https://sketchfab.com/3d-models/13e92a3b1c324ee58066441b2c69372c
  - The queen's guards: "Corrupted Fallen Priest - Dark Fantasy" by Pigcraft, CC BY 4.0, https://sketchfab.com/3d-models/1ab734d8c4464ae49d5b5091f3ea2afc
  - Bram the Far-Walker: "Fantasy Villager" by Galaxy Abundant, CC BY 4.0, https://sketchfab.com/3d-models/1154cacb04ef4057ba379138532bcb51
- The ruin below: "Collapsed Gothic Chapel Ruin" by Pigcraft, CC BY 4.0, https://sketchfab.com/3d-models/993a5bada2bd4f34846051f497eb38b3 (simplified, darkened)
- The town: goods, stalls and some surfaces from "Medieval Market Asset Pack" by vmatthew, CC BY 4.0, https://sketchfab.com/3d-models/medieval-market-asset-pack-006ffc4ac5f34a1782f567b07e6605f2 (a selection, simplified, pictures repacked)
- The stone rangers: "Elven ranger statue" by eon, CC BY 4.0, https://sketchfab.com/3d-models/elven-ranger-statue-71aec2d9f7724ae09992435ce8ff7258 (simplified, turned to weathered stone)
  - CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
- Narrator: Kokoro text to speech (Apache 2.0)
- World, creatures, plants, sound and music: made for this game

## The dragon
Wake the Heart and a sky dragon comes to the summit. Put a hand on her brow to climb on. She is earned: until then "Fly the dragon" is hidden in the menu and nothing answers the whistle in Wander.

- Headset: squeeze the grips to take the reins. Pull back to climb, push forward to dive, tip your hands to turn. Trigger is fire, A beats her wings. Let go and she follows the route herself.
- Computer: the mouse steers, hold the button for fire, Space for speed.
- In Wander, Y (or F) calls her, and sends her down to land. If you fall she comes by herself. Before you have won her, a fall puts you back where you last stood.

`dragon.js` is her body, `flight.js` is the riding and the route, `tools/gorge_bake.py` sculpts the gorge, the hollow mountain and the arches.

## The Mother Tree
On the way home she carries you over a lake with one enormous tree growing out of it. "Just wander" starts on its shore; the water holds your weight.

`garden.js` is the tree, the lake and its reflection, `turf.js` is the carpet of grass, ferns and wildflowers (every card is a photograph of a scanned plant; it keeps the nearest ones in a single draw call, and thins itself out if the headset falls behind), `wild.js` is the sky whales and the shoal that flies beside you. `tools/garden_bake.py` sculpts the island. The clouds are lit ahead of time by `tools/cloud_noise.py` and `tools/cloud_bake.py`, and the sea of cloud by `tools/sea_bake.py`.

## Real things, real shadows, one wind
`scan.js` loads the scanned cliffs, trees and plants (trimmed by `tools/scan/`), draws them, and keeps a shadow map of the world as the sun sees it. `breeze.js` is the leaves and petals on the wind, and the butterflies. A single gust value bends the grass and trees, drives the leaves and is what you hear: `sound.js` places waterfalls, rustling trees, the lake, birds, crickets and frogs where they actually are.

If a headset falls behind, `easeTo` in `main.js` gives detail back a step at a time. It tries one step richer on the next visit.

## Going further
`swing.js` has the three ways to cross a gap: red pods that bend (pull down hard, let go, be thrown), vines to swing on, and the living thread (point at rock, hold the trigger, tug to speed up). `mist.js` is the curtains of falling water and the banks of cloud you pass through.

## The world notices you
`sense.js` runs two small simulations on a 16 metre grid that follows the player. Water carries real waves from hands, feet, landings and falling petals, with drops and sound. Grass, flowers, ferns and hanging leaves are pushed aside by hands and body, stay flattened behind you, and spring back. The dragon's wings press the meadow down.

`folk.js` draws and moves the people, `tale.js` runs the meetings and the village, `lines.js` holds every line and villager, `tools/elf` slims, joints and records them.
