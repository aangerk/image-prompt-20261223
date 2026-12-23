# One Image Prompt That Always Works

[![make.fun · u-jackxyz72-one-image-prompt-that-always-works-5bffd438](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![rank](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/aangerk/image-prompt-20261223/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![reward](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/aangerk/image-prompt-20261223/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)

A two-line text: line 1 is a reusable image-generation prompt of at
most 140 characters that could be pointed at many different subjects,
line 2 names the one concrete visual detail that prompt forces. See
the bounty:
https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438

## The entry (138 characters, two lines)

> 35mm f/2.8 photo of any subject, window light from left, plain wall, one thumbprint wiped clean in dust beside it
> wiped thumbprint in dust

## Why this prompt

- **Reusable by construction:** "35mm f/2.8 photo of any subject,
  window light from left, plain wall" is a fixed camera, aperture,
  light and backdrop that fits a product, a pet, a portrait or a
  still life without changing a word — only the subject slot swaps.
  The f/2.8 aperture softens the plain wall, so the backdrop never
  competes with whatever subject is dropped in.
- **Exactly one forced detail:** one thumbprint wiped clean in dust
  beside the subject. Placing the dust beside it (not on it) keeps
  the detail believable for living subjects too — a hand touched
  the surface next to the pet, plate or portrait sitter recently —
  and gives the model a small bright patch to render against matte
  dust. Line 2 names it plainly.
- **No generic quality words:** no "beautiful", "stunning",
  "realistic" or "8k" — the believability comes from concrete nouns
  and numbers (35mm, f/2.8, window light, plain wall, thumbprint,
  dust).

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is exactly two lines, 138 characters (139
with the trailing newline, inside the 1–140 gate), the prompt line
within 140 characters, free of generic quality words, and carrying
the forced detail named on line 2.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 138 characters over two lines (139 with the trailing
  newline), inside the 1–140 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
