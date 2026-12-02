# Sprout Assist button: Lottie (1 Dec 2026)

Tony, 30 Nov standup: the clover in the tab bar animates like "a broken four leaf clover".

**Cause.** The 14 Nov handoff cut the knitted clover PNG into 4 straight rectangles at the leaf joint
(350,322 of 700). Every leaf turn or bloom shows the straight cut edges, and the motion was rebuilt
by hand in the app, so timing drifted too.

**Fix.** The animation ships as one Lottie file. The app plays segments; it does not animate anything.

- Each leaf is a whole heart (tip at the joint) fitted to Ahmad's knitted clover, 96 to 98% match.
  Leaves overlap 3 px so no hairline seam shows. Stem and center knot are separate pieces.
- Motion keeps the clover whole: leaves only pulse in scale around the joint (no gap can open)
  and tilt at most 2.5°. Tap turns the WHOLE clover one full turn (was 90°, which needed the app
  to remember an angle).
- Button face, ring, shadow and ripple are in the file. Badge "1" and the suggestion bubble stay RN views.

**Size (fixed 1 Dec):** the clover is 36.4 pt wide in the 64 pt button, the same as the live PNG clover. The first
build used the 1024 px source's framing and came out about 30% too big (Ahmad caught it).

**Tested in the real tab bar:** the live Assist prototype has a switch, `?clover=lottie` (default stays the PNG).
`/nav-compare/` shows both phones side by side, same screen, same triggers (suggestion, tap, open/close).
Source: `AI Assist/task-first-assist/app/assets/navbar-motion.js` (Lottie mode block) + `app/nav-compare.html`;
`build.py` copies `assist-clover.json` in as `assets/assist-clover-lottie.json`.

## Three routes tried (1 Dec)

| Route | File | Look | Size | Status |
|---|---|---|---|---|
| Lottie · knit (recommended) | `assist-clover.json` | Ahmad's knitted clover, pixel-exact | 124 KB | built, in the real tab bar `?clover=lottie` |
| Option 1 · pure vector | `assist-clover-vector.json` + `build/vector/clover-vector.svg` | Vector ropes + 2-tone plies. Same read at 36 pt, clearly stylised up close | 457 KB, ~1,160 ply shapes | built, `?clover=vector`; heavier to draw on device |
| Blender · 3D | `assist-clover-blender.json` + `tools/blender_clover.py` | 3D plied yarn: 3 plies × 4 twisted fibres per rope, 2 edge ropes wrapping each lobe, 150k wool fibres per leaf, puffy leaves, Cycles shadows. Tuned against the knit with `tools/score_render.py` (36 pt SSIM 0.768, colour and contrast matched) | 116 KB | built, `?clover=blender` |
| Option 5 · After Effects | `build/ae/assist-clover-ae.jsx` + layer PNGs | Same as knit, hand-tunable in AE | n/a | script generated from the Lottie; NOT RUN, After Effects is not installed on this Mac |

Compare all of them: assist-tasks server, `/nav-compare/` (4 phones). Blender: `brew install --cask blender`, then
`CLOVER_ENGINE=cycles CLOVER_PCT=60 blender -b --factory-startup --python tools/blender_clover.py -- --layers`,
`python3 tools/cut_render_layers.py`, `python3 tools/build_lottie.py --art blender` (Cycles ~1 min per still at 60% on the M1). The tuned look is the script's defaults; `K_*` env vars override any of them for experiments, and `python3 tools/score_render.py build/blender/clover-full.png` scores a render against the knit. Vector: `python3 tools/vector_clover.py` (SVG still),
`python3 tools/build_lottie.py --art vector`. AE: `python3 tools/make_ae_project.py`, then in AE run the .jsx,
tune, export with Bodymovin (assets inside the json).

## Files

| File | What |
|---|---|
| `assist-clover.json` | The Lottie (124 KB, 60 fps, 128×128 pt, button centered). Hand this to Syed. |
| `preview.html` | Before (old cut) vs Lottie, frame-by-frame scrubber, real-size docked bar, RN snippet. |
| `tools/fit_leaves.py` | Fits the 4 leaf hearts to the PNG → `tools/leaf-fit.json`. Only re-run if the logo changes. |
| `tools/cut_layers.py` | Cuts leaves, stem, knot from `../assets/assist-clover-ahmad-1024.png` → `build/`. |
| `tools/build_lottie.py` | Writes `assist-clover.json`. All timings live here. |

Rebuild: `python3 tools/cut_layers.py && python3 tools/build_lottie.py` (needs `rsvg-convert`, `pngquant`).
Preview: the `sprout-screens` launch config, then `/Home/assist-tab-motion/lottie/preview.html`.

## Segments (frames at 60 fps; also stored as markers in the file)

| Segment | Frames | Use |
|---|---|---|
| `idle` | 0–120, loop | Resting. Hop + leaf pulse every 2 s. |
| `suggestion` | 120–180, once | New suggestion. Leaf pulse + ripple. |
| `press` | 180–188, hold | Finger down. Button and clover to 0.9. |
| `release` | 188–230, once | Finger up. Spring + one full turn, then open Assist. |
| `working` | 240–384, loop | Assist loading. Let the loop finish, then `idle`. |
| `release_reduced` | 390–402, once | Reduce Motion finger up (no turn). Reduce Motion idle = frame 0 still. |

## For Syed

`lottie-react-native` is a native module: Mohit adds it in a store build (not OTA) if the app
doesn't have it. Do not put any Animated/Reanimated transform on the Lottie view; every motion is in
the file. Acceptance: screen-record the app next to `preview.html` (same segment) and Ahmad signs off.

Not yet checked on a device (lottie-ios / lottie-android). Only lottie-web is verified.
