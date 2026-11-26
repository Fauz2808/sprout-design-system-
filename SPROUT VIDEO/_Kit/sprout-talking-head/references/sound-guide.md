# Sound guide: Sprout talking-head edits

You are the sound designer for a Sprout video. The voice is the product; everything else exists to make the
picture feel physical and to help a parent follow the idea. Sprout sounds calmer than a "viral editor" edit:
fewer, softer sounds, each one tied to something the viewer can see.

## Philosophy

1. **Sound follows motion.** Every effect belongs to a visible action: a card lands, a panel slides, a tick
   appears. No action, no sound. Before placing anything, list every on-screen event with its time (the
   scaffold writes them to `cues.json`; scene fragments add their own).
2. **The voice wins.** No effect, riser, or music swell sits on a stressed word. Punchlines get silence around
   them, not a hit on top.
3. **Restraint.** About one effect per 1.5–3 seconds of video on average. Captions appearing are silent.
4. **Material, not sci-fi.** Sprout's world is paper and phones: paper slides, soft taps, gentle UI ticks. No
   laser, glitch, cinematic boom, or record scratch.

## Three families

| Family | Sounds | Used on |
|---|---|---|
| **Movement** | whooshes (short, long, textured paper) | panels sliding, scene changes, camera pushes, objects travelling |
| **Texture** | taps, pops, clicks, paper touches, UI ticks, message sounds | things appearing, landing, being checked, cards settling |
| **Tension** | soft risers and soft hits | the build into a key reveal and the landing of it; once or twice per video at most |

## Placement

- **Whoosh:** starts 2–4 frames before the movement and peaks at its fastest point. Length matches the move
  (short ≤ 250 ms moves, long for full-screen entries).
- **Tap, pop, click:** on the exact frame of contact or appearance. A staggered group of three items gets three
  sounds only if they are ≥ 120 ms apart; otherwise one.
- **UI sounds:** only on Sprout UI actions (tick, send, notification). Success sound for a completed task, never
  for a generic reveal.
- **Riser:** ends exactly on the reveal frame; 0.8–2 s long; fades in from silence. Followed by a soft hit or
  by nothing.
- **Never** within 150 ms of the stressed syllable of a punchline. Duck or drop the effect instead.

Default cues per scene type (the scaffold suggests these in `cues.json`; adjust by ear):

| Event | Suggested |
|---|---|
| Opening zoom | short whoosh, low level |
| Styled phrase reveal | soft pop or nothing (max every other one) |
| Captions + UI enter | soft tap; the UI's own action (tick, send) gets its UI sound |
| Half screen enter | short whoosh |
| Full screen enter | long or textured whoosh; a soft hit only for the most important reveal |
| Full screen exit back to face | short whoosh, quieter than the entry |
| End card | gather or ding |

## Levels (before the final master)

| Layer | Level |
|---|---|
| Voice | −17 LUFS integrated, dry, centred; 60 Hz high-pass |
| Music bed between lines | about −21 to −22 LUFS; ducked a further ~8 dB under the voice from the voice envelope (fast attack, slow release) |
| Whooshes | peaks around −20 to −16 dBFS |
| Taps, pops, UI | peaks around −22 to −16 dBFS |
| Hits | peaks up to −12 dBFS, never above the voice's peaks |
| Final master | −14 LUFS integrated, −1.5 dBTP (two-pass loudnorm), keep every stem |

The engine for this already exists: `SPROUT VIDEO/Video 9 - Pajama Day/tools/mix.py` (cue list → stems →
master). Copy it into the project and point its cue table at `cues.json`.

Music: instrumental only, no vocals, no drops; warm, soft piano or plucks around 80–100 BPM. The music dips
nearly to silence under a punchline and comes back after it. Source: ElevenLabs Music (rights cleared on our
account) or a locally composed bed (Video 10 `compose_audio.py`). Never a commercial song.

## Library

`assets/sfx/` holds the current library: the `.mp3` files are ElevenLabs SFX generated on Sprout's account (Video 9);
the `.wav` files were added on 24 October 2026 from Reel Kit 1.0.0 (CC0, synthesized from scratch, no samples; source
notes in `REEL-KIT-SFX-SOURCE.md`). Every `.wav` peaks near -3 dBFS: apply the gain below to land in the level table.

| Need (checklist) | Have | File |
|---|---|---|
| Whoosh, short | yes | `whoosh.mp3` (pitch up 1.05–1.2 for shorter); `whoosh-soft.wav` at -15 dB, lighter, for cutting back to the face |
| Whoosh, long | yes | `whoosh-long.wav` at -15 dB (3.0 s, peak at 2.41 s: line the peak up with the move) |
| Whoosh, textured paper | yes, listening pending | `paper-whoosh-short.wav` and `paper-slide-long.wav` at -16 dB |
| Tap / soft click | yes | `tap.mp3`; `click.wav` at -16 dB for a crisp UI button tap |
| Pop | yes | `pop.mp3` (rate 1.3 for a tick) |
| Paper touch / card land | yes, listening pending | `paper-touch.wav` at -18 dB; `card-land-soft.wav` at -17 dB |
| UI tick / success | yes | `tick.wav` at -16 dB (one per check or counter step), `msg.mp3` at rate 1.2, `ding.mp3` |
| UI typing | yes | `key.wav` at -16 dB (one key or return), `typing.wav` at -15.5 dB (trim to the on-screen text) |
| Camera / screenshot | yes | `shutter.wav` at -16 dB |
| UI send | yes | `send.mp3` |
| UI fail (soft) | yes, listening pending | `ui-fail-soft.wav` at -18 dB, only on a real UI failure |
| Soft riser × 2 | two sources, new one listening pending | `riser.wav` at -15 dB; `riser-soft-2.wav` at -16 dB, ends on the reveal |
| Soft hit × 2 | yes, listening pending | `hit-soft-1.wav` at -15.5 dB; `hit-soft-2.wav` at -16 dB |
| Gather / end card | yes | `gather.mp3` |

The eight additions on 25 October 2026 were synthesized locally with fixed seeds; no paid generation or borrowed reference audio was used. Rebuild/check them with `assets/sfx/make-sprout-sfx.py --check`. Source recipes, safe gains, event alignment and hashes are in `assets/sfx/SPROUT-SFX-SOURCE.md` and `sprout-sfx-manifest.json`. Preview sequence: `assets/sfx/previews/sprout-sfx-preview.wav`. Technical validation passed; listening review is still pending.

The shared `tools/mix_sfx.py` resolves WAV and MP3 cues into a separate SFX stem using the manifest gains and alignment. The older Video 9 mixer remains video-specific and is not a shared WAV resolver. Review cue placement against speech before mastering the full mix.
