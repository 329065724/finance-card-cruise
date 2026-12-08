# Finance Card Cruise (Remotion remix)

A code recreation of the "finance card cruise" motion — a 3D board of five floating
finance cards (income, invoice, transactions, donut, expense) that the camera flies
across, with green glowing headlines and directional motion blur.

This is a **remix from scratch**: all cards, typography, colors and the camera path are
rebuilt in React/CSS from key-frame measurements. No third-party video, image or font
asset is bundled — the reference clip was only used to read out coordinates and timings.

## Spec

| | |
|---|---|
| Compositions | `FinanceCardCruise` 720×1280, `FinanceCardCruise1080` 1080×1920 |
| Duration | 360 frames @ 60 fps (6.0 s) |
| Audio | none (silent render) |
| Output | `out/FinanceCardCruise.mp4`, `out/FinanceCardCruise1080.mp4` |

## Commands

```bash
npm install
npm run studio        # preview in Remotion Studio
npm run render        # 720×1280  → out/FinanceCardCruise.mp4
npm run render1080    # 1080×1920 → out/FinanceCardCruise1080.mp4
npm run still         # single frame, default frame 100
npm run typecheck
```

Requires Node 18+. Remotion 4.0.548 downloads its own headless Chrome for rendering.

## How it works

The clip is driven by a small set of measured key poses rather than a physical 3D scene,
because the cards actually "cruise" (they shift slightly between shots):

- `src/keyframes.ts` — for every key pose (`opening`, `income`, `invoice`, `transactions`,
  `overview`) each card stores the **screen-space quad** (four corners in 720×1280 px)
  read from the reference. Also holds the headline and the small glowing pill path.
- `src/homography.ts` — solves the 3×3 homography that maps a card's native rectangle to
  its quad and emits a CSS `matrix3d`, so each card is projected exactly like a camera
  would project a plane.
- `src/FinanceCardCruise.tsx` — interpolates the quads between key poses with a cubic
  bezier ease, derives a per-card velocity, and wraps fast cards in a rotated SVG
  `feGaussianBlur` shell so the motion blur follows each card's own direction (the
  background gradient is anchored to whichever card fills the frame).
- `src/cards.tsx` — the five card layouts, pure CSS/inline SVG (no images), sized to the
  aspect ratios measured on the reference.

Timeline: `0–30` hold, `30–71` → income, `71–112` hold, `112–146` → invoice, `146–181`
hold, `181–216` → transactions, `216–247` hold, `247–286` → overview, `286–359` hold.

## Remixing

Everything is editable from `src/keyframes.ts` and `src/cards.tsx`:

- Move the camera: edit the quads per pose (each is `[[tl],[tr],[br],[bl]]`).
- Change content: the numbers, names, rows and copy live in `src/cards.tsx`.
- Change colors: the palette constants at the top of `src/cards.tsx` (`INK`, `GREEN`,
  `LINK`, ...), the background gradients in `FinanceCardCruise.tsx`, and the headline
  glow color `#DCFF8F`.
- Change pacing: the `KEYS` array (frame numbers ↔ poses) and the headline
  `start`/`end` values.

## License

MIT — see [LICENSE](LICENSE).
