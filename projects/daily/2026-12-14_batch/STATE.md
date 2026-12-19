# STATE — fix backlog of batch20 (projects/2026-12-14_batch20) + batch20b (projects/2026-12-15_batch20b)
Started 17 Dec 2026 (IST) by the daily-20 run. Rule: finish this before starting a new 20-batch.
Audio: audio_vault/2026-12-14_batch20/ and audio_vault/2026-12-14_batch20b/ (NOTE: 20b voices live in ..._batch20b of 14 Dec).
Prep helper: /home/claude/v/prep.sh logic = prep_voice.py → igsplit.py → levellines.py (AV=<audio dir> for 20b).
Render ≈ 4.5 min per platform on 2 CPUs.

Stages: scenes_fixed → rendered → visual_ok → pushed → uploaded
**19 Dec: every slug below is at 'pushed' or later.**
| slug | stage | note |
|---|---|---|
| 01_ramraja 02_navkalevar 04_chadar 05_mukhauta 10_barren 13_bahubali 21_chidambaram 22_dugong 30_orangutan 31_saanp_seedhi | pushed (visual_ok 16 Dec) | upload replacements 02,04,05 |
| 14_kanyakumari | scenes_fixed 19 Dec (label moved) → rendering | |
| 35_amber 37_yeti | pushed (fresh review PASS 19 Dec) | |
| 25_frog | scenes_fixed 19 Dec (bank under people) → rendering | |
| 03 06 07 08 09 11 15 16 18 20 23 24 26 27 28 29 32 33 34 36 38 39 40 | scenes_fixed (03d0ed9) → rendering 17 Dec | |
| 12_bargad 17_ghati 19_zawar | needs scene fix (continue_qa) | |

## 17 Dec run log
- Engine fixes (template3d/dio): real.js arm() — hands never cross body centre (no X arms), near-horizontal forearms on a hanging upper arm angled down (no sideways sticks); trend.js bigT — cx spread 1.1, clamp 235..845 (less edge cut-off).
- Scene fixes: 03 (small man on rooftops removed), 06, 07, 11, 12, 17 (S7 push→dip), 09, 26, 28, 29, 32, 36, 38.
- Stills (every 4 s) reviewed by fresh sub-agents twice; all SEVERE fixed → full render queue (/home/claude/v/q.txt).
- Render order: 16 06 07 11 03 08 15 18 20 12 17 19 23 24 26 27 28 33 34 39 40 09 29 32 36 38. After render: contact-sheet review by fresh agent, then push to videos/.
- visual_ok + pushed (17 Dec, fresh final review PASS): 16_andal 06_annapurna 11_haathi
- 07_bhukamp1897 FAIL (stick arm 14-20) → fixed pose, re-render queued
- visual_ok + pushed: 03_jharia 07_bhukamp1897 08_sohra 18_soons; 15_kuttanad FAIL (arm off-frame 24s, end-card overlap) → fixed, re-queued
- visual_ok + pushed: 20_ballast; 15_kuttanad FAIL again (S6 overlap) → fixed, re-queued
- visual_ok + pushed: 12_bargad 15_kuttanad 17_ghati

## 19 Dec run log (continue task)
- Uploads: 05_mukhauta YT 2y3oEzArih8 (Windsor; Zapier 429 twice → YT stopped for today). Buffer: 06/07/11 drafts scheduled, 04 IG created → Buffer full (10).
- Fresh review of pushed files: 35_amber PASS, 37_yeti PASS (minor only) → pushed. 14_kanyakumari FAIL (नारद जी label on caption 20-22 s) → label moved below rooster. 25_frog FAIL (people standing on water 22-24 s + end card) → added river bank under people in S2/S6/S10/OUT. Both → render queue.
- Rendering (container /home/claude/v): 19 23 24 26 27 28 33 34 39 40 09 29 32 36 38 14 25.
- visual_ok + pushed (19 Dec, fresh review PASS, minor only): 19_zawar 23_hanuman-dhara 24_bar-headed-goose 26_vivah
- visual_ok + pushed (19 Dec, fresh review PASS, minor only): 27_bodhi-tree 28_bhakra-train 33_tiger 34_kuldhara
- visual_ok + pushed (19 Dec, fresh review PASS, minor only; earlier SEVERE issues verified fixed): 39_srirangam 40_gol-gumbaz 09_sahasralinga 29_mangalajodi
- visual_ok + pushed (19 Dec, fresh review PASS, earlier SEVERE verified fixed): 32_dhanu 36_bagan 38_blind-fish 14_kanyakumari 25_frog
- ==> ALL 40 slugs of batch20 + batch20b are now pushed (fixed + fresh-reviewed). Remaining work = uploads only (see videos/queue.md). Next daily run may start a new 20-batch.
- Uploads 19 Dec: YT 05 (2y3oEzArih8), 06 (VNBgRnNIE0k), 07 (gznfUvczZSw); IG Buffer 04/06/07/11 scheduled (Buffer full). Zapier throttled after 07. ElevenLabs: no generation this run; 152,303 credits left.
