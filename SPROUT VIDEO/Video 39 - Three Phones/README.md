# Video 39 - Three Phones

Tony, 1 Jan 2027: "Let's build one like this but each screen should say something else", with the Casa ad
https://www.instagram.com/p/DhgE69SsW7R/ and three lines. Ahmad has not reviewed it yet.

12 seconds, music and recorded sounds, no voice (Tony sent lines for the screen, not a voiceover).

| Time | Front phone | Headline |
|---|---|---|
| 0.0 | School emails | To-dos created from class emails |
| 2.7 | Summer camps, registered | AI that registers for summer camps and sports leagues |
| 6.3 | Member Directory | Parent directory for your neighborhood and schools |
| 9.3 | School emails | One app for all of it. (added by us, from the approved Video 37 script) |

Reference, measured: 9.6 s, 1080 x 1350, turns at 2.3, 5.1 and 7.9 s, 0.7 s each, still in between, one fixed headline.

## Screens (exported 1 Jan 2027)

- `ui/emails.png`, `ui/emails-none.png`: Figma 14436:24104 and 15280:51, the merged School emails page with 2 to-dos + 2 events. Exported again and re-rendered later on 1 Jan, after the page changed. Not approved yet.
- `ui/directory.png`: Figma 17303:139315 (NB-08, Circle C Ranch). Shows the Kiker, CDC and SSC Kids logos.
- `ui/camp.png`: the live Assist prototype, `/summer-camps/`, after Approve. Re-capture with `film/capture/camp.py <site folder> <out folder>`.
  The two child portraits are shown as initials, because TikTok bans AI pictures of children. The status bar comes from emails.png.

## Build, from `film/`

    python3 -B motion/render.py reel score                        events for the sound
    ~/.cache/sprout-ryan-v10a/venv/bin/python -B motion/sound.py loop
    python3 -B motion/render.py reel A 0|1|2   then  join reel-A  1080 x 1920 (feed = 1080 x 1350)
    ffmpeg -i motion/reel-A.mp4 -i motion/Mix-loop-A.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart ../out/three-phones-reel.mp4

Lines, timing and layout are at the top of `film/motion/loop.js`.
