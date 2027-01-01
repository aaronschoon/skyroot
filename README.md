# Skyroot
A VR climbing game for Meta Quest (also plays with mouse and keyboard). Serve this folder over https and open `index.html`.

Credits
- Scanned cliffs, boulders, trees, ferns, grasses and flowers: Poly Haven (CC0)
- Rock, moss and bark textures: ambientCG (CC0)
- three.js r170 (MIT licence)
- Narrator: Kokoro text to speech (Apache 2.0)
- World, creatures, plants, sound and music: made for this game

## The dragon
Wake the Heart and a sky dragon comes to the summit. Put a hand on her brow to climb on, or choose "Fly the dragon" in the menu.

- Headset: squeeze the grips to take the reins. Pull back to climb, push forward to dive, tip your hands to turn. Trigger is fire, A beats her wings. Let go and she follows the route herself.
- Computer: the mouse steers, hold the button for fire, Space for speed.
- In Wander, Y (or F) calls her, catches you if you are falling, and sends her down to land.

`dragon.js` is her body, `flight.js` is the riding and the route, `tools/gorge_bake.py` sculpts the gorge, the hollow mountain and the arches.

## The Mother Tree
On the way home she carries you over a lake with one enormous tree growing out of it. "Just wander" starts on its shore; the water holds your weight.

`garden.js` is the tree, the lake and its reflection, `turf.js` is the carpet of grass, ferns and wildflowers (every card is a photograph of a scanned plant; it keeps the nearest ones in a single draw call, and thins itself out if the headset falls behind), `wild.js` is the sky whales and the shoal that flies beside you. `tools/garden_bake.py` sculpts the island. The clouds are lit ahead of time by `tools/cloud_noise.py` and `tools/cloud_bake.py`, and the sea of cloud by `tools/sea_bake.py`.

## Real things, real shadows, one wind
`scan.js` loads the scanned cliffs, trees and plants (trimmed by `tools/scan/`), draws them, and keeps a shadow map of the world as the sun sees it. `breeze.js` is the leaves and petals on the wind, and the butterflies. A single gust value bends the grass and trees, drives the leaves and is what you hear: `sound.js` places waterfalls, rustling trees, the lake, birds, crickets and frogs where they actually are.

If a headset falls behind, `easeTo` in `main.js` gives detail back a step at a time. It tries one step richer on the next visit.
