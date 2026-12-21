# Video 25 | Sprout Assist Babysitter V11

**At handoff.** Ahmad requested a plan on 19 December 2026 WIB. No V11 production, voice generation, paid calls, publication or external sharing had happened. This handoff contains the complete video brief for a fresh session. Start with the voice comparison and the scene sources. Preserve the previous cuts.

**The story to protect** is a dad surprising his wife with dinner. He cannot name the sitters. Sprout contacts them while he works. Olivia accepts, both parents get the news, and Dana replies. The viewer should be able to follow that story on the first watch.

## Start here

Work in `/Users/ahmadfauzanazhim/Sprout`. Read the root and [video folder instructions](<SPROUT VIDEO/AGENTS.md>), both `CLAUDE.md` files, and the local [Fauzan AI](<SPROUT VIDEO/_Kit/fauzan-ai/SKILL.md>) and [motion design](<SPROUT VIDEO/_Kit/motion-design/SKILL.md>) guides. Use terminal and files. Leave Figma, the app prototype, deployment, Git history and all earlier cuts unchanged. Check the dirty working tree before edits.

The video directory is `SPROUT VIDEO/Video 25 - Assist Sitter/`. The links below work locally. No previous chat or re-upload is needed.

| Reference | Use |
| --- | --- |
| [V10a review cut](<SPROUT VIDEO/Video 25 - Assist Sitter/out/Sprout-Assist-Sitter-V10a-Ryan-Friday-Provisional.mp4>) · [isolated Ryan voice](<SPROUT VIDEO/Video 25 - Assist Sitter/out/Sprout-Assist-Sitter-V10a-Ryan-VO.flac>) | Baseline, 51 seconds, 1080 × 1920, 60 fps. Watch before editing. Keep the family images, cast, style and Friday booking. |
| [Eight original lines](<SPROUT VIDEO/Video 25 - Assist Sitter/v10a/motion/script.json>) · [scene IDs, assets, caption cues and timing](<SPROUT VIDEO/Video 25 - Assist Sitter/v10a/motion/brief.json>) | Match by scene ID. The times below locate V10a footage. V11 duration follows the chosen read. |
| [Four screenshot references](<SPROUT VIDEO/Video 25 - Assist Sitter/storyboard/feedback-v10a/>) · [meeting notes and transcript link](MEETING-2026-12-19-tasks.md) | Tony's written feedback below governs the revision. The meeting explains intent. The screenshots identify existing elements to keep or change. They are review references only. |
| [Existing 14-cut gallery](<SPROUT VIDEO/Video 25 - Assist Sitter/review/dec-18/index.html>) | Comparison only. The earlier V4 checklist and Dec 17 review are older directions. Do not rebuild the gallery or send a link. |

## V11b motion correction from Ahmad

Use V10a’s complete motion flow as the baseline. This supersedes the standalone bear tile and static request instructions below for V11b. Keep the V10a Daily Brief entrance, Assist tap, Babysitter selection, date, time, kids and send motion. Use the reviewed 16-second referral and return sequence, revised Ryan read and revised ending. See the [browser preview](<SPROUT VIDEO/Video 25 - Assist Sitter/v11/Assist-opening.html>). Its V10a footage carries the older provisional labels. The separate export path omits them. Run `python3 -B -m v11.full --replies --v10a-motion render` from Video 25 when the disk guard passes. Verify the new file separately. The first V11 master and its report describe the previous cut.

## 1. Make the narration work first

The English read below preserves V10a's wording except Tony's replacements in **2** and **8**. The removed commas in **4** and **7** are delivery cues. Keep the other words. Use sentence case in captions. Record the complete thought across caption changes.

| # | V11 narration | Direction |
| --- | --- | --- |
| 1 | I wanted to surprise my wife with a date night. One problem: I couldn’t name a single one of our babysitters. | Preserve Dad's warmth and the reveal. |
| 2 | But now I have Sprout Assist. | Continue the story naturally. Remove “Introducing Sprout Assist” from voice and captions. |
| 3 | A few taps: the date, the time, the kids. Sent. | Let the voice carry the list. |
| 4 | Our sitters are already saved in priority order. While I’m back at work, Sprout texts them one by one until someone says yes. | Connect “saved in priority order.” Let “yes” land. |
| 5 | No sitters saved? It asks your class group chats for recommendations, then texts those sitters for you. | The question introduces a different situation. Speak the answer in one take, including “then texts those sitters for you.” |
| 6 | My wife and I both get the notification: sitter confirmed for Friday. | Leave a quiet beat after “Friday” for Dana's reply. |
| 7 | At dinner, a live activity sits on my lock screen in case I need to text the sitter. | Read as one conversational thought. Avoid stops after “dinner” and “screen.” |
| 8 | Finding a sitter used to be the reason date night didn't happen. Now it's a few taps. Thanks, Sprout Assist. | Use Tony's exact close. Say “Thanks, Sprout Assist” in one natural breath, keeping the written comma. |

**First review.** Compare lines 4, 5 and 7 dry at matched loudness. Use V10a Ryan as the control. Test connected local reads and, if available and authorized, ElevenLabs with a consistent adult dad voice. Tony agreed to try ElevenLabs at 12:56–13:56. He liked the voice and wanted better emphasis. No provider, replacement narrator or credit spend was selected. If a paid trial needs authorization, give Ahmad the specific cost or credit estimate and keep moving on the local comparison and visual sources. Do not upload the meeting, screenshots or existing voice to an external service.

The current mix splices the last six words of line 5. The isolated dinner line has pauses of about 0.51 s and 0.67 s. Listen for natural stress as well as gaps. Keep the intentional silence for Dana. Once the voice is chosen, use one consistent narrator across all eight lines, time the sentences from the actual performance and recalculate captions, camera moves and sound. The longer close needs room.

## 2. Build the revised storyboard

Use the existing components and the real product states with their recorded source IDs and export dates. Show the complete sequence in a local HTML storyboard with the changed moments called out. Keep all other shots and copy unless they conflict with Tony's replacements.

| V10a time | Scene | V11 picture and acceptance check |
| --- | --- | --- |
| 00:00–00:07 | `confession` | Keep the surprise date-night setup, Dad's expression and the problem. The date-night story stays. |
| 00:07–00:09 | `reveal` | Cut directly to Assist. Skip Daily Brief, its tap and the full grid. Use the existing [Book a sitter tile](<SPROUT VIDEO/Video 25 - Assist Sitter/storyboard/feedback-v10a/01-book-a-sitter.png>) as the sole feature in view, Tony's suggested framing. Keep the bear and subtitle. No Birthdays, Date Night, Register My Kids or unrelated tiles, even during transitions. |
| 00:09–00:14 | `request` | Hold the prepared request with Friday, July 31, 6:30–10 PM, Maya and Jake. Keep the existing note if visible. No field chase, typing, touch markers or click sounds through “Sent.” The request starts outreach. Acceptance comes later. |
| 00:14–00:23 | `work` | Retain the saved priority list and Dad back at work. Emma is busy, then Olivia says yes. Keep this outcome legible. |
| 00:23–00:30 | `alternate` | Exactly **two screens**. First, open on the class group chat. Let the existing shares from Priya and Aisha appear in place, respecting private referrals. Second, cut directly to “Who should I ask first?” with Taylor and Jordan. Hold for reading, then one tap on “Ask Taylor first.” Skip navigation, contact pickers, intermediate receipts and reordering. No additional tap or third screen. |
| 00:30–00:35 | `payoff` | Return to the original Olivia acceptance as the main story resumes. Use the existing [Olivia is booked card](<SPROUT VIDEO/Video 25 - Assist Sitter/storyboard/feedback-v10a/02-olivia-booked.png>). Replace Olivia's illustrated avatar with a cleared photographic portrait inside the same crop. Preserve both parents receiving the news and Dana's identity as his wife. Taylor was only the alternate example. |
| 00:35–00:38 | `payoff` reply | Keep [Dana's existing message and heart](<SPROUT VIDEO/Video 25 - Assist Sitter/storyboard/feedback-v10a/03-dana-reply.png>). Remove only “Message demo · reaction placeholder” from this shot. Keep time to read the reply. |
| 00:38–00:44 | `dinner` | Retain the couple, [lock screen, Live Activity and Text Olivia](<SPROUT VIDEO/Video 25 - Assist Sitter/storyboard/feedback-v10a/04-live-activity.png>). Hold one coherent state. Both clocks, time remaining and progress dot stay fixed together. No time lapse. |
| 00:44–end | `win` | Keep the toast and brand ending. Match line 8 in voice and captions. Remove the obsolete “The thoughtful husband” title from the new ending. Avoid an extra slogan or CTA. |

**Check the handoff between stories.** A first-time viewer should understand that Taylor was a recommendation in a hypothetical case and Olivia accepted the family's original request. Use the existing Olivia reply or row at the start of the payoff. Do not add a third page to explain it.

**Open asset.** No approved Olivia portrait is identified in the current brief. Look for an existing cleared adult cast photo first. If none fits, show Ahmad the gap and source options before substituting a new likeness. Do not use a real parent's photo. Verify the prepared request, group-share state and exact Taylor button against existing Sprout sources. Flag any missing state in this handoff and continue independent work. Keep the current demo and pending iPhone capture caveats in review notes.

## 3. Review, animate and mix

- Present the storyboard with the chosen read and concrete existing motion options for the group-chat shares. Reuse the approved design. Confirm any unresolved motion choice with Ahmad before animating the changed sequence. Prove the group chat → Taylor → Olivia transition with a short dialogue-backed preview before the full cut.
- Try genuinely different background music. A sparse acoustic instrumental or soft piano is a suggestion. Compare against V10a under the same narration. Preserve Dana's pause and the final thanks. Remove sounds tied to deleted gestures. Follow the [Sprout sound guide](<SPROUT VIDEO/_Kit/sprout-talking-head/references/sound-guide.md>).
- After storyboard review, render one local V11 review cut with the selected voice and track. Do not commission a new workflow, change other videos, publish, message Tony or edit the product.

## 4. Technical map and verification

All source paths below are relative to the video directory. Reuse the existing Python and browser renderer. Keep V10a's PDF and output checks intact. Store V11 decisions and output separately without copying entire version trees.

| Source | Why it matters |
| --- | --- |
| `v10a/script.py:11–19,32–38`, `v10a/edit.py:42–78` | The old renderer verifies the December PDF's hash and exact original lines, then refuses an existing target. Give V11 its own checked eight-line script, updated caption groups, manifest and unique destination. Running the V10a command will not build V11. |
| `v10a/score.py:12–49,51–86,88–133` | Old word indices, duration, separate line 5 pickup, Dana's silence, camera anchors and inherited music depend on the old takes. Recompute for the final read. Remove the splice in V11. Check `v10/score.py:54–76` for inherited sound cues. |
| `v10a/edit.py:12–40`, `v10/edit.py:32–102,164–218` | Composition inherits field markers, referrals, the reaction label and the old closing title. Check the actual rendered result at the joins. The label is at line 207 and old title at 216 in `v10/edit.py`. |
| `v9/edit.py:254–273`, `v10/edit.py:93` | The dinner state drives both clocks, remaining time and progress. Hold one existing snapshot for all four values. |
| `v10/edit.py:237–277` | Preserve disk guards, browser error checks, forward and reverse seek checks and no-overwrite output. Use V11 sample times. |

**Before handoff**

- [ ] Check free space using `df -h /` before and after rendering. Follow the 15 GB floor in the video rules. Keep media local and reuse existing assets.
- [ ] Verify affected UI states at 393 × 852 in a headless browser. Check the full 1080 × 1920 composition and scene boundaries, including a muted playback. No console errors, extra features, repeated tap markers, clipping or wrong sitter.
- [ ] Run `python3 tools/ui_guard.py check "SPROUT VIDEO/Video 25 - Assist Sitter"` from the repo root and `check-icons` on the affected UI sources. Distinguish inherited findings from V11 changes. Keep old media untouched.
- [ ] Compare every caption to the chosen audio and all eight lines. Check no old intro or ending, no overlap, no clipped words, no stale timings and no speech over Dana's reply. Listen once on a phone-sized preview at normal speed.
- [ ] Verify H.264/AAC, 1080 × 1920, 60 fps, full decode, synced audio and video, about −14 LUFS integrated and true peak at or below −1.5 dBTP. Verify earlier cuts are unchanged.
- [ ] Deliver the local V11 MP4, matched SRT, HTML storyboard, representative frames and a concise QA report with remaining provisional assets. Record the reviewed version and local path in the [meeting checklist](MEETING-2026-12-19-tasks.md) only when that work is complete.

## Open questions

19 December · **Local review cut rendered.** [V11 Ryan](<SPROUT VIDEO/Video 25 - Assist Sitter/out/Sprout-Assist-Sitter-V11-Ryan-Review.mp4>) · [QA and provisional sources](<SPROUT VIDEO/Video 25 - Assist Sitter/v11/motion/QA.md>) · [Board and music comparison](<SPROUT VIDEO/Video 25 - Assist Sitter/v11/index.html>).

- **Voice.** [V10a Ryan revised](<SPROUT VIDEO/Video 25 - Assist Sitter/v11/listen/revision/V11-Ryan.flac>) is in the review master. Use motion/full.json for final cue offsets. Keep both V11 script changes, use the original unspliced line 5, and shorten the transition from Friday to dinner. Take 1185 remains in the earlier auditions. Check Dana’s reply for legibility before animation approval.
- **03.** Keep the V10a prepared composite? The prototype exposes three steps in `app/sitter-v3.js` at lines 148, 249 and 322. A single native prefilled view is unverified.
- **05.** [Sitter portrait preview](<SPROUT VIDEO/Video 25 - Assist Sitter/v11/Replies-to-Tony.html>) approved for the V11 review render, including the circular return from Taylor to Olivia. Priya and Aisha reply. Taylor and Jordan travel through a circular transition into their own rows. Ahmad requested [Option A with the picker](<SPROUT VIDEO/Video 25 - Assist Sitter/v11/Option-A.mp4>) as a separate comparison. The picker trial remains available for comparison. For the earlier two-screen preview, Ahmad chose the fade. Each sender sees a separate private confirmation fading in over 0.21 s. The preview uses the native chat and ranked list, one tap on “Ask Taylor first”, then the original Olivia confirmation. Check the return to Olivia before extending the edit.
- **06.** Ahmad chose the existing illustration for this preview only. Which cleared adult likeness should replace Olivia’s illustration? The board shows `alex.webp` and `morgan.webp` separately. These are synthetic November 17 sitter studies, retired from the app and unapproved for Olivia. A supplied cleared adult portrait can use the same crop.

The Messages and Live Activity demos, temporary work and reaction imagery, and pending iPhone push capture remain provisional. The 15 GiB media guard must pass before recording or rendering. The motion preview is accepted. Piano remains provisional.


## V11b local review

[V11b](<SPROUT VIDEO/Video 25 - Assist Sitter/out/Sprout-Assist-Sitter-V11b-V10a-Motion.mp4>) · [SRT](<SPROUT VIDEO/Video 25 - Assist Sitter/out/Sprout-Assist-Sitter-V11b-V10a-Motion.srt>) · [QA](<SPROUT VIDEO/Video 25 - Assist Sitter/v11/motion/V11b-QA.md>)

Use V10a motion with the approved sitter referral and revised Ryan track. Ahmad’s latest review restores the Assist opening and requests a smooth Live Activity countdown. See the linked QA for the revised timing.
