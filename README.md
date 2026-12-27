# Charcoal

**A charcoal drawing animation skill for AI agents.** Black that holds to the tooth of the paper, angry hatching, smudges made with the hand, light made with a rubber, and the memory of every pose that was there before. All in code: no image generator and no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="A charcoal robot with a coat and a scarf runs, leaving traces of its former poses, leaps over a gap, and a black scribble covers the page, where a rubber writes the signature"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A hand rubs the ground and the air, and draws a robot. It runs, and the paper keeps a trace of each step. Birds fly off, and the robot leaps. In the second row it lands, stands up and winks. A black scribble eats the page, and on that black a rubber draws a face and writes the signature.

## Install

```bash
npx skills add costacx/charcoal
```

Or copy `skills/charcoal/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the charcoal skill. Vertical 5-second video: a lighthouse is drawn in a storm, its beam turns, made with the rubber, and "NIGHT SWIM" is written in the sky.

> Use the charcoal skill. A boxer trains alone: jab, jab, hook, and each punch leaves its trace. The page goes black, and the name of my gym is rubbed out of it. 8 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/charcoal/MANUAL.md).

## What it does

- **Four pressures,** from a caress to rage. The lighter the hand, the more paper you see.
- **Hatching** that follows a direction, crosses, and escapes a little from its shape.
- **Smudges** with the marks of the fingers, and dust.
- **The rubber as a pencil:** lights, eyes, beams and words on black.
- **Memory:** former poses stay on the paper, paler and paler.
- **A hand that passes** and leaves the drawing behind it, with a ragged edge.
- **A skeleton that runs,** in the example, ready to change its pace.
- **MP4 export** in any size, with cello, steps and the sound of rubbing.

## Frames

| | | |
|---|---|---|
| ![The robot running, with its traces behind](media/frame-1.jpg) | ![The leap](media/frame-2.jpg) | ![The signature, made with a rubber](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/charcoal/scripts/requirements.txt
python3 skills/charcoal/scripts/capture.py skills/charcoal/assets sheet   # contact sheet
python3 skills/charcoal/scripts/capture.py skills/charcoal/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/charcoal/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.
