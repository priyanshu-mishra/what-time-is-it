# What time is it

Twelve clocks that agree on the time and nothing else: dominoes, beads, sand, a crowd, a sundial, and one that lies.

![What time is it](docs/screenshot.jpg)

## How to use it

- Choose a clock to take it out.
- Drag sideways, or use the arrow keys, to push the time about. Let go and it comes back.
- Use the arrows on screen to go through all twelve.

## How it works

Every clock reads the same number from your device and draws it its own way on one canvas. The time logic is separate from the drawing and is tested on its own. The sundial is approximate.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame.

## Credits

- Set in Azeret Mono and Bricolage Grotesque, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
