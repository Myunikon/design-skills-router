# Motion toolkit

The vendored skills tell the agent *how* motion should feel. When it needs a
library to implement motion, use this table. None of these are vendored — they
are normal npm packages; install them in your project.

| Library | What it is | Use it when | Not for |
| --- | --- | --- | --- |
| [ola](https://github.com/franciscop/ola) | Tiny number interpolation | Animate numeric values (positions, colours, counts), particles, canvas loops | DOM/CSS animation; you map values yourself |
| [shifty](https://github.com/jeremyckahn/shifty) | TypeScript tween engine | You want a fast, minimal tween engine for canvas/game/WebGL | Ready-made easing presets for DOM |
| [two.js](https://github.com/jonobr1/two.js) | Renderer-agnostic 2D API (SVG / Canvas / WebGL) | Vector graphics, interactive SVG/Canvas scenes | Heavy GPU rendering (use PixiJS/Three.js) |
| [motion-canvas](https://github.com/motion-canvas/motion-canvas) | Motion graphics as TypeScript code, with a visual editor | Producing a video (product explainer, technical animation) | Live interactive UI |
| [lume](https://github.com/lume/lume) | Declarative 3D/2D HTML custom elements (CSS3D + WebGL) | A 3D scene described with HTML-like tags | Games, heavy scenes |
| [Manim](https://github.com/ManimCommunity/manim) | Python engine for math/technical videos | Educational math videos, 3Blue1Brown style | Web interactivity |

## Choosing quickly

- **Animate a React/DOM component** → use the `emil` skills; they pick the
  easing/duration/properties. No extra library needed.
- **Animate numbers / a canvas loop** → `ola`.
- **A tween engine you control** → `shifty`.
- **Vector art in the browser** → `two.js`.
- **A rendered video** → `motion-canvas` (or Manim for math).

## Out of scope

- `CreateJS/TweenJS` — unmaintained since Dec 2023. Use `shifty` or GSAP.
- `anthropics/skills` and `prathameshagrawal/design-anti-slop` — see NOTICE.md.
