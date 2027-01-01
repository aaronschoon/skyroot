# Skyroot
A VR climbing game for Meta Quest (also plays with mouse and keyboard). Serve this folder over https and open `index.html`.

Credits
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
