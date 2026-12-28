---
name: charcoal
description: >-
  Builds charcoal drawing animations, videos, posters and lettering in code: grainy black strokes, hatching, hand smudges,
  light taken out with a rubber, and traces of former poses that stay on the paper, exported as MP4 (vertical 9:16 or any
  size). Use when something should look drawn in charcoal, like a raw sketch, an artist's notebook or a dramatic black and
  white drawing, or when the user asks for carboncillo, carbón, boceto o dibujo a lápiz graso. Not for clean line art,
  ink wash, chalkboards or copies of a known artist.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Charcoal

Charcoal is **dirt that you push around until it means something**. You put black, you rub it, you take it away, and what was there before never leaves completely. `assets/coal.js` has the pressures, the hand and the rubber, `assets/stage.js` the paper and the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Three tones and no more:** paper, grey rubbed with the hand, and black. Say which one the hero has, and give the opposite to what is behind it.
2. **Rub first, draw after.** The air of the scene is a smudge. Lines go on top.
3. **The blackest black is in one place,** and it is where you want the eye to go.
4. **Lines are gone over two or three times,** never perfect, never closed with care.
5. **Hatching follows the form:** along a leg, across a coat, almost flat on the ground.
6. **White is made with the rubber:** eyes, beams, words. It is always a little dirty.
7. **Nothing disappears.** When something moves, leave its memory behind: two to six former poses, paler each time.

## Steps

1. **Find the gesture.** Charcoal is for things with force: run, fall, hit, wait, storm.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Write each figure as a function of its pose,** with two versions: finished, and only a memory (`press(1, …)` with lines and a little hatching).
4. **Keep each drawing with `sketch`,** with a different name for each pose. Then you can put it many times, and it is fast.
5. **Order:** `smudge` the air, far things with `press(1)`, memories, ground, hero with `press(2)` and `press(3)`, rubber, dust, `corners`.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/lighthouse.js` is a second, shorter scene.

## How it moves

- **Ten drawings per second,** or eight. Each one a little different: that is its life.
- **Memories** are the poses of 0.1, 0.2, 0.3 seconds ago, moved back as far as the character has run.
- **The hand draws:** `pass` along a zigzag, from half a second to one second.
- **Weight:** squash when it lands, a cloud of dust, and a silence.
- **Change scene** by covering everything in black, or by rubbing it out.

## Before rendering

- [ ] With the eyes half closed, the hero can be seen.
- [ ] There is clean paper somewhere.
- [ ] The black is not a flat stain: the paper shows through.
- [ ] Memories are behind the hero and paler than it.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy the drawings or the characters of a known artist.
- Use colour, except one single accent if the user asks for it.
- Use perfect circles, straight rulers or even outlines.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
