# LinkedIn cover, Dec 2026 (Tony request, 11 Dec)

Replaces the "Where parents bond… Coming to Austin, TX" banner from the day Sprout was renamed.

- `cover.html` holds all three directions (`#a`, `#b`, `#c`), at 1584x396 CSS px.
- `./render.sh` writes `export/sprout-linkedin-cover-{a,b,c}.png` at 2x (3168x792). LinkedIn accepts it and scales down.
- Text stays right of x=440 so Tony's avatar (bottom-left on desktop) covers nothing.

| | Look | Copy |
|---|---|---|
| A | cream, clay feature icons | Website h1 + lede, store availability, joinsprout.co |
| B | deep green, knit clover (evolution of the old banner) | Website h1 + "Plus a daily plan that does the remembering." |
| C | website sky, original C icon placement (gift top-left, envelope + chat right) | A's copy and layout (left-aligned), footer in a white pill (revised 11 Dec) |

Assets copied from `01 - Website/sprout-website/assets/` and `08 - Generated Screens/App Store/assets/logo/`.
No app screens on purpose: the website OG image still carries the old Daily Brief.

## Round 2, 14 Dec (Tony's Friday feedback, VTT 15:47–17:36)

"Your school's parent community" read as unclear and the envelope made it look like a newsletter.
Tony asked for the App Store parent photos in landscape and headers that say what the app does.
No envelope, no app screens.

- `cover-v2.html` holds `#d`, `#e`, `#f`. `./render-v2.sh` writes `export/v2/sprout-linkedin-cover-{d,e,f}.png` (3168x792)
  and `export/v2/review-d-e-f.png` is the labelled side-by-side.
- Photos copied from `08 - Generated Screens/App Store/assets/people/`: `v43/pickleball-dads` (V43 slide 5),
  `v18/class-sidewalk` (slide 6), `festival` (2400 px wide, the only landscape photo sharp enough for full width), `picnic`.
- Text and faces stay right of x=440 for Tony's avatar.

| | Look | Headline |
|---|---|---|
| D | store-slide green, slides 5 and 6 photos side by side | Meet the parents *in your kid's class.* |
| E | one wide photo, two parents shaking hands at school | School is easier *with the other parents.* |
| F | cream, three store-style tiles with their own headers | The app for *school parents.* |

**14 Dec, Ahmad picked D and E for Tony.** Footer copy now uses the website's own claim ("Free for parents") instead of
"On the App Store and Google Play". Upload-ready files: `export/for-tony-2026-12-14/Sprout-LinkedIn-Banner-{D-two-photos,E-wide-photo}.png`
(3168x792, both under LinkedIn's 8 MB) plus `Sprout-LinkedIn-Banner-D-and-E.png` to compare. F stays in `cover-v2.html` as a spare.
