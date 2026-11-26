---
name: sprout-talking-head
description: Edit Sprout talking-head or Tony UGC footage into a vertical video with cuts, captions, a reviewable storyboard, sourced motion scenes and sound. Use for new UGC edits or revisions in the existing talking-head pipeline. At the motion phase, use motion-design for source selection and the design pilot. App-screen-only films keep their existing engine.
---

# /sprout-talking-head

Sprout's method for turning footage of a person talking into a finished vertical video. The AI handles cuts,
proposes which beats benefit from visuals, maps real design sources to them, and builds/checks the edit.
Ahmad reviews concrete design and motion proposals. The finished Tony UGC 1 result is the design benchmark;
do not make him invent every scene or replace missing artwork with generic cards.

Kit folder: `~/Sprout/SPROUT VIDEO/_Kit/sprout-talking-head/` (this skill is a symlink to it).

## Read first

- `references/brand-core.md`: colours, type, logo, icons, imagery, copy rules. Shared with carousels.
- `references/visual-guide.md`: captions, the four scene types and their exact layouts, scene content types,
  the three-object rule, motion. Look at `examples/arthur-v5/*.jpg` before building any scene.
- `references/sound-guide.md`: when a sound is allowed, levels, the SFX library.
- `references/plan-schema.md`: what the planning page saves.
- `presets/README.md` and the project's `preset.json`: the numbers this edit runs on, the **rules** earlier videos
  taught, and the **recipes** (approved scenes). Read the preset's rules before drafting a plan or building a scene.
- `docs/storyboard-figma.md`: the Figma storyboard (Ahmad's guide to editing, syncing and customising it).
- [motion-design/SKILL.md](../motion-design/SKILL.md): read when planning/building motion,
  selecting artwork or logos, or resolving design gaps. It defines the sourced motion map and pilot review.

## Workflow

Make the project folder first: `SPROUT VIDEO/Video N - <Name>/`, footage in `assets/`. Never edit the raw clip
in place. Then pick its preset (`preset.py list` shows them; `talking-head-ugc` for a 30–90 s talk to camera,
`reel-short` for one idea under 30 s):
```bash
python3 "SPROUT VIDEO/_Kit/sprout-talking-head/tools/preset.py" use "SPROUT VIDEO/Video N - Name" talking-head-ugc
```
This writes `<project>/preset.json`, the snapshot every tool below reads: transcribe vocab, cut pauses and pads,
line and caption sizes, the planning page's default style and rhythm ranges, zoom and punch-in, master loudness.
A project without one runs on the kit's `talking-head-ugc`. Taste lives in the preset, not in a tool's constants:
to change a number for one video, edit that project's `preset.json`; to change it for every video, bake it (step 7).

**0. Clean the dialogue.** Webcam and phone takes carry mains hum and room hiss. Clean before transcribing and
cutting, so the cut joins clean audio:
```bash
python3 "SPROUT VIDEO/_Kit/sprout-talking-head/tools/denoise.py" "SPROUT VIDEO/Video N - Name/assets/raw.mp4"
```
Writes `assets/raw-clean.mp4` (picture copied) and `raw-clean.mp4.denoise.json`. It finds the hum from the
quietest frames (50 Hz grid here, so notches at 100/150/200 Hz when they stand out), learns the hiss from the
quietest 0.4 s of room tone, and compensates afftdn's 25 ms output delay; it refuses to finish unless the audio
lands 0 ms against the picture. Loudness is left to `master.py`. Video 13: floor −48.3 → −56.9 dB.

**1. Transcript.** A word-level transcript is the backbone (captions, timing, the plan).
```bash
python3 "SPROUT VIDEO/_Kit/sprout-talking-head/tools/transcribe.py" "SPROUT VIDEO/Video N - Name/assets/raw-clean.mp4" \
  --vocab "Sprout, Daily Brief, Claude Code"
```
Default engine: local whisper.cpp (`whisper-cli`, model `~/.cache/whisper/ggml-small.bin`), free, about 4 s for a
40 s clip. It runs with DTW token timing (needs `-nfa`, flash attention off) and a verbatim prompt so "um" and
restarts survive; then word edges are corrected from the audio envelope (DTW starts words late after a pause).
`--vocab` puts product names in front of that prompt: without it whisper wrote "CodeCard" and "Delibiff" for
"Claude Code" and "Daily Brief" (Video 13). Always pass the names the speaker says.
`--engine scribe` uses ElevenLabs Scribe instead (best timing, spends credits; the "Sprout Video" key is capped).
Any of Scribe JSON, Whisper JSON, or a plain word list works downstream. Read it back against the audio before
planning: a wrong word becomes a wrong caption, and dotted (low-confidence) words in the review page are the
first suspects.

**1b. Cut the raw footage.** Phone recordings arrive with dead air, "um"s and second tries.
```bash
python3 "SPROUT VIDEO/_Kit/sprout-talking-head/tools/cut.py" analyze "SPROUT VIDEO/Video N - Name" --raw assets/raw.mp4
python3 "SPROUT VIDEO/_Kit/sprout-talking-head/tools/cut.py" apply "SPROUT VIDEO/Video N - Name"
```
`analyze` transcribes if needed and proposes cuts by rule: fillers go; a doubled small word ("and, and") loses its
first copy, but "really, really" stays; a take that restarts after a pause loses the earlier attempt (the last
take is kept); pauses longer than 0.45 s shrink to about 0.24 s. Open `cut/review.html` in Chrome: struck words
are cut, "Play the cut" previews the result on the raw clip, a click keeps or cuts a word, "Save edl.json" into
`cut/`. Claude can also edit `cut/edl.json` directly (each word's `keep`). Which take sounds better is judgement:
the rules only know which came last. `apply` renders `assets/raw-cut.mp4` (both picture and sound cut at the
same frame-aligned instants, 8 ms fades at each join, keyframe every second), writes the retimed `words.json`
(sentences re-capitalised), and `cut/report.json` with every jump cut. The scaffold then alternates a 7%
punch-in at each jump cut on the face, so it reads as a second camera. Plan with `plan_page.py` as usual: it
picks `-cut` footage first.

**2. Plan (AI proposal, human review).**
```bash
python3 "SPROUT VIDEO/_Kit/sprout-talking-head/tools/plan_page.py" "SPROUT VIDEO/Video N - Name" --words transcript.json --title "Name"
```
If the clip's keyframes are more than ~1 s apart (phone and podcast exports often are), this also writes
`assets/<clip>-edit.mp4` with a keyframe every second and plans against it: HyperFrames seeks every frame, and a
sparse clip freezes in the speaker circle and renders about 7× slower (Arthur: 7 min → 57 s).
Open `planning.html` in Chrome (`open -a "Google Chrome" <path>`; it works from `file://`). Per line: play it,
pick a scene type, click words for a styled phrase, write what the scene shows. Shift-click a word to split a
line; "Merge with next line" joins two. Set the face point on the video, the plate colour, the speaker label.
The rhythm strip and percentages show the balance against the guide. "Save plan.json" into the project folder.
Draft a `plan.json` following visual-guide §3 rhythm rules and the preset's rules,
**copy it to `plan.draft.json`** (bake compares the two to learn what the human changed), rebuild the page (it
loads an existing plan.json), and present it for review. Existing approval or an explicit direct-build
instruction remains valid; do not repeatedly ask for the same selection.
When `storyboard/thumbs/<line id>.jpg` exist (`storyboard.py spec`, or a project's own thumbnail script), the
page shows each line's 9:16 frame and becomes the storyboard: click a frame for the large view (arrow keys step,
Play line plays it). Rebuild the page after re-rendering frames. A split or merged line gets a new id and shows no
frame until the frames are made again. Frames worth reviewing show the scene, not just footage: UI, captions, the
framing (Video 13's `tools/storyboard_frames.py` is the pattern). This is the quick storyboard, no Figma round trip
(Video 13, Ahmad: "biar cepet"). The page keeps unsaved edits in the browser with the plan.json stamp they started
from; when plan.json on disk is newer and differs, it asks (Load plan.json / Keep my edits) instead of overwriting.

**2b. Plan in Figma instead (Ahmad's preferred surface).** Same plan, edited as a storyboard on the Figma page
"Video Story Board" (file and page in `tools/figma/figma.json`): footage still | `SB / Card` | free 9:16 sketch per
line, plus an `SB / Video Header`. Full guide for the human: `docs/storyboard-figma.md`. Claude's procedure:
- *Generate:* `storyboard.py spec <project> --title "Video N · Name"`, then run the output of
  `storyboard.py code <project> components` (once per file; idempotent) and `code <project> generate` through
  use_figma. Write `{file_key, page_id, section_id, footage}` from the result to `<project>/storyboard/figma.json`.
  Thumbnails: `upload_assets` with `count` = lines and `nodeIds` = the footage rect ids in order, save its output
  to a scratch JSON, then `storyboard.py upload <project> <that.json>`. Never paste images as base64.
- *Sync:* run `code <project> read` through use_figma, save the result as `<project>/storyboard/figma-export.json`,
  download each listed `sketch_node` with `get_screenshot` (URL, not base64) + curl into `storyboard/sketches/<id>.png`,
  then `storyboard.py apply <project> <project>/storyboard/figma-export.json` and report its change list.
- Generate replaces that project's section: sync before ever regenerating. Splitting a line happens in planning.html.

**2c. Source and prove the motion design.** Before building custom motion, use
[motion-design](../motion-design/SKILL.md). Propose phrase → viewer takeaway → source artwork
and placement → visible action/result. Inspect the available Sprout designs, then ask only for missing
Figma nodes, Canva exports, SVG/PNG or motion references. An unavailable connection does not select a generic
editorial fallback. Keep unresolved scenes pending and continue sourced ones. Select a representative pilot;
before animating it, establish the design reference and ask which animation to apply with concrete options.
Use applicable choices already supplied instead of asking again. Record both in the scene's direction fields.
structural scaffolding in step 3 can supply its base composition. Before extending a new treatment across
the edit, build its finished frame and short dialogue-backed pilot, record the review, and pass the motion
brief's production readiness check. Applicable approval already given remains valid.

**3. Scaffold.**
```bash
python3 "SPROUT VIDEO/_Kit/sprout-talking-head/tools/scaffold.py" "SPROUT VIDEO/Video N - Name"
cd "SPROUT VIDEO/Video N - Name" && npm run check
```
This writes the generated `index.html` (footage, opening zoom, every scene's layout and transition, all captions
and styled phrases), a placeholder fragment per cutaway line in `scenes/`, `captions.srt`, `cues.json`, and
`scaffold-report.json`. The speaker circle and the half-screen window follow the face: Apple Vision
(`tools/face.swift`) measures the face every 0.5 s, smoothed, cached in `.face-track.json`; the plan's face
point is only the fallback. Render the animatic (`npm run render -- --output out/animatic.mp4 --quality draft
--workers 2`) when the rhythm needs a look before anything is built.

**4. Build scenes (Claude's step).** For each placeholder in `scaffold-report.json`:
- Apply the selected artwork and pilot treatment from step 2c. Scaffold placeholders are structural only;
  a visible container with text is not evidence that a motion design has met the UGC 1 benchmark.
- Read the line, its plan text, the scene type's slot (visual-guide §3), and the matching example frame.
- The placeholder lists the preset's **recipes** for that scene type. When one fits, start from it (copy, rename
  its `#L…` id to this line's id, swap the content and the assets it `needs`) instead of building from nothing.
- **List the assets you need before building** (a screenshot, a photo, a paper object to generate, a Sprout
  screen by Figma nodeId) and ask for the ones you cannot make. Generated paper objects follow brand-core
  imagery; Sprout UI is rebuilt from Figma, never generated.
- Replace the placeholder file with the scene: `<style>` scoped to `#<id>`, markup for the slot, and a
  `<script type="text/scene">` using `tl`, `T0`, `DUR`, `q()`, `qa()`, `word('w31').start`. Time arrivals to
  the spoken word. Add `<!-- cue w31 pop note -->` lines for the sounds the scene makes.
- Only edit `scenes/*.html` and `plan.json`. Never edit `index.html`: re-run the scaffold.
- Re-run scaffold + `npm run check` after each scene. Fix every error; review warnings.

**5. Sound.** Follow `references/sound-guide.md`. `cues.json` lists every event with a suggested sound. Mix with
the Video 9 `tools/mix.py` pattern (stems + −14 LUFS master). For a dialogue-only delivery (no music or SFX yet),
master the render instead: `python3 tools/master.py out/<name>.mp4` (60 Hz high-pass, loudnorm, gain trim and a
latency-compensated limiter; −14 LUFS, true peak under −1.5 dBTP; picture copied, never re-encoded). Run it once
on a fresh render, not repeatedly on its own output.

**6. Verify and hand over.** `npm run check`, render (`--quality delivery --workers 2` on this 8 GB Mac), then
check the file (0 decode errors with `ffmpeg -v error -i <mp4> -f null -`, frame count, audio offset 0 ms against
the source), extract one frame per script line at its strongest moment (ffmpeg) and look at them: face covered? text inside
x 72–972 / y 162–1659? caption and styled phrase never doubled? Send the MP4 and a contact sheet. A scene is not
done until Ahmad has watched it.

**7. Bake (after Ahmad signs the video off).** Every finished edit teaches the preset something, so the next
one lands closer on the first pass. Report first:
```bash
python3 "SPROUT VIDEO/_Kit/sprout-talking-head/tools/bake.py" "SPROUT VIDEO/Video N - Name"
```
It lists numbered **proposals** (style values changed on the planning page, cut settings tuned in `edl.json`, a
scene type's share outside its range, a full screen longer than allowed) and **evidence** (words kept against a
cut rule, lines split or merged, scene types changed from `plan.draft.json`). Then write what was learned:
```bash
python3 ".../tools/bake.py" "<project>" --apply 1,3 \
  --rule "Punchlines go back to the face, never a full screen" \
  --recipe "L021=Full, text-centric: two plates, paper bloom below"
```
- `--apply` only the proposals that reflect taste, not one video's accident. A range widened by one odd video
  makes the next plan worse; ask Ahmad when unsure.
- `--rule` is the judgement half: read the evidence and the revision rounds (what did Ahmad ask to change, and
  why?) and write each lesson as one sentence that would have prevented that revision.
- `--recipe` promotes a scene Ahmad liked into `presets/<name>/recipes/`; every later placeholder of that scene
  type lists it.
Each write bumps the preset version with a changelog entry naming the project (`preset.py show <name>`). Commit
the preset with the video. The project's own snapshot never changes, so it still re-renders exactly as shipped.

## Rules that keep it working

- One line = one scene type. If a sentence needs two pictures, split the line on the planning page.
- Every spoken word is captioned exactly once; the scaffold asserts it.
- `scenes/<id>.html` survives every scaffold run. If a line is merged or split, the report lists orphaned
  fragments: rename or delete them deliberately, never silently.
- Deterministic only: no `Math.random`, `Date.now`, network fetches, or infinite loops in a scene.
- English copy, no emojis, no em dashes in on-screen text.
- A new taste number goes in the preset, not in a tool. Layout slots, caption y positions and plate colours
  stay in `scaffold.py`: they are the brand (visual-guide §3), the same in every preset.

## Status

Built 19 Oct 2026 and tested end-to-end on the Video 10 Arthur Brooks clip (`Video 10 - Happiness Test/kit-test/`):
13 lines, 7 built scenes (2 captions + UI, 2 half, 3 full), 3 styled phrases, delivery render in 78 s at
1080 × 1920, dialogue mastered. That folder is the worked example: its `scenes/*.html` show every scene type.
E2 cutting (transcribe.py + cut.py) built 19 Oct and tested on `Video 10 - Happiness Test/cut-test/`: a 25.9 s
fake raw (`make_fixture.py`: two abandoned takes, a stutter, long pauses) cuts to 16.3 s, and re-transcribing the
result matches the clean script word for word; a flash/beep test clip confirms picture and sound stay in sync to
the millisecond across joins. Not tested yet on real phone footage from Tony.
Updated 25 October 2026: the shared SFX folder now has 23 one-shots, including eight local gap-fillers. Use `assets/sfx/sprout-sfx-manifest.json` for gains/alignment and `tools/mix_sfx.py` for WAV/MP3 cue stems. Technical checks passed; listening review remains pending. Four native reusable effects and their scene installer are documented in `../sprout-fx/README.md`.

Updated 26 October 2026 (Video 13, Ahmad's own MacBook webcam take): `tools/denoise.py` (step 0), `transcribe.py --vocab`,
a fix for fractional frame rates in `cut.py analyze`, and storyboard frames + lightbox in the planning page. Video 13
is the worked example of the composite variant: Ahmad matted onto the paper backdrop (`tools/matte.swift`, one stateful
Vision request per clip), the Daily Brief card above his head, rendered by its own `tools/render.py` + `tools/mix.py`
because the scaffold assumes full-frame footage. Reuse that pattern when footage needs a new background.

Updated 28 October 2026: presets (Jason Cooperson's "presets are the secret sauce" method, adapted). `presets/` holds
`talking-head-ugc` (the kit's pre-preset constants, proven on Videos 10 and 13) and `reel-short` (draft, not yet
shipped). `tools/preset.py` snapshots one into a project; cut, transcribe, plan_page, the planning page, scaffold
and master read it; `tools/bake.py` writes what a signed-off edit taught back as numbers, rules and recipes.
Regression: with talking-head-ugc, the Video 10 kit-test scaffold (index.html, cues.json, captions.srt) and the
cut-test edl.json come out byte-identical to the pre-preset tools.
