---
name: bhoole-kisse-trend-edit
description: Use for every Bhoole Kisse (भूले किस्से) Short or Reel edit — current (not year-old) short-form editing style, human-looking endings, YouTube + Instagram versions from one voice, and the frame-by-frame + audio QA gate. Load together with bhoole-kisse-shorts and bhoole-kisse-papercraft.
---

# Bhoole Kisse — trend edit + frame-by-frame QA (user rules, 14 Dec 2026)

# 0. STUDY FIRST — copy a real viral reference, never a blog (user rule 25 Dec 2026)
User (25 Dec 2026): "viral trending video dekh kar us editing style ko copy karo". Blog summaries are NOT enough; the 25 Dec cartoon/fast-cut test was rejected ("cartoon look purana, bahut hurry/chaotic, text/captions, story/voice flat").
1. Get 3-5 REAL viral Hindi fact/mystery Shorts or Reels as mp4 files (the user sends them; YouTube/ytimg are blocked in the cloud shell, so titles/thumbnails from the API are not enough). If none are in the session: STOP and ask the user for them — do not build in the old style meanwhile.
2. For each file run `bash skills/bhoole-kisse-trend-edit/analyze_reel.sh <file> <outdir>` (SCENE_T=0.12 default). It reports duration, cuts, avg/min/max shot length, cuts per 10 s, first cut, loudness and writes hook_3s.jpg (first 3 s at 6 fps) + overview sheets (1 frame / 1.5 s). READ every sheet (Read tool) and write a style card per reference: visual source (real footage / AI image / stock / animation), camera (handheld, zoom, parallax), shot length, caption font/size/position/colour/word-highlight, hook structure in 3 s, music + SFX feel, voice tone (pace, energy), ending.
3. Make a one-page "Reference style card" (average of the references + what repeats in ALL of them) and show it to the user BEFORE building. Build only what repeats across the references.
4. Measure OUR output with the same script. Targets = the reference numbers. Note: detector-visible cuts matter, not the number of scene functions — 25 Dec test had 38 written shots but only 25 detectable cuts because consecutive shots looked alike (same kitchen). Change background/angle/scale/subject at every cut.

## Measured so far (25 Dec 2026)
- User's own reference "vanshh_ai" (500K-view Reel, screen-in-room handheld): 50 s, 3 cuts, avg shot 12.6 s, real footage + hand pointing + captions-free end card "Follow For More". => viral != fast cuts; it is real, handheld, one continuous take.
- Our 25 Dec cartoon test: 72.6 s, 25 detectable cuts, avg 2.8 s — rejected.
- Trend data (Bloss AI, Dec 2026): comment-bait share +24% (reach 1.84x), text overlay kept on screen the whole video reach 3.0x, fast cutting reach 2.2x, trending sound reach 4.3x (we cannot: licensing + voiceover), emotional music and "Part 1/2" markers underperform. Source quality is moderate; verify against the user's references.

## Guardrails from the 25 Dec rejection
- Do not default to the flat code-drawn cartoon look; ask/propose a real-footage-like or AI-image look and confirm with the user first.
- Calm, readable pacing over chaos: one idea per shot, captions 1-3 words, no more than one popup at a time, no duplicate headline+card text.
- Voice/script must not be flat: more tension and contrast in delivery; propose script changes to the user before spending ElevenLabs credits.
- Orchestrator must LOOK at >= 8 full-size frames personally before sending anything for approval (fresh-reviewer reports have been wrong about timestamps and counters).


User (14 Dec 2026): "market me naye naye trending daily idea aate hai to us hisab se editing karo, 1 year old style nahi … ending aisi na lage ki AI se bani, human editing advanced lagni chahiye … frame by frame check karo … Instagram ke liye wahi story, bas subscribe ki jagah follow."

## 1. Refresh the trend list every run (5 minutes, before writing scenes)
- WebSearch (mode standard) 2-3 queries such as "YouTube Shorts editing trends <month year>", "Instagram Reels editing style <month year>", "faceless storytelling shorts editing <year>". Note 3-5 concrete techniques that are new or rising and write them in the day's scripts file under "Edit trends today". Use at least 2 of them in the day's videos.
- Baseline that is current in Dec 2026 (sources: opus.pro "11 editing aesthetics dominating short-form 2026", mean.ceo "YouTube Shorts trends Dec 2026", Instagram Reels blueprint Sep 2026):
  - "Documentary realism": slow motivated camera moves, ONE consistent grade per video, light film grain, captions only for spoken words.
  - "Video-essay" beats: a map / chart / numbered fact card every 8-10 s.
  - Captions: 1-3 word chunks, white with 2-colour keyword pop, active word on a dark highlight block (no bouncy stickers, no emoji rain).
  - Hook lands in the first second; something visibly changes every 2-3 s; no dead air.
  - Sound-off readable: every key fact also appears as on-screen text.
  - Replay value: the last frame dissolves into frame 0 (seamless loop).

## 2. Engine (repo template3d/dio)
- trend.js (load after real.js/cine.js/b10kit.js) + page_tpl2.html (GCAM / PREFX / POSTFX hooks). make.sh <slug> <yt|ig> builds, renders in 2 halves, makes music+SFX (audio_cine.py, ROOT/SEED/MODE/MV from <slug>/audio.env — change them per video), mixes (mix_lin.sh) and runs qa_full.sh.
- Per video only write /home/claude/v/<slug>/scenes.js: `useStyle('tr26',null)`, per-video `TONE` (grade) and `CAPC` (2 caption colours), `KEYW`, characters (person()/LIVE/putLive), scenes S1..Sn, `SCN` with a MIX of trend transitions (`whip`, `leak`, `match`, `push`, `iris2`, plus cine `fade`/`dip`) — never the same transition on every cut — and `events()` with `hit`/`boom` on the shock words (GCAM punch-ins follow them automatically).
- Video-essay helpers: `indiaMap(cx,cy,w,p,[u,v],label)` for the place reveal, `factCard(n,text,cx,cy,p)`, `countTo(v,suffix,cx,cy,size,p)` (lands exactly on the spoken number), `pinDrop`, `lab`, `tape`.
- Story characters (user rule): the story's own characters appear on the line that names them, on the question/raaz screens and in the ending. Feet on ground, never in water/air.

## 3. Human ending (no "AI template" tells)
- NOT allowed any more: dimmed outro screen, tapping hand, confetti, bouncing subscribe pill, bell wiggle, "अगला राज़ 🔒" tape, typing comment bubble.
- Use `outroHuman(lt,t,draw,{cmt,c,s,loop:S1,end})`: the story's last scene keeps playing with a slow push-in and the characters visible; a quiet lower-third "कमेंट करें — "<word>"" with a thin underline; one small line "सब्सक्राइब करें • भूले किस्से" (Instagram: "फ़ॉलो करें • @bhoolekisse"); the final 0.55 s dissolves into frame 0 for the loop.

## 4. YouTube + Instagram from ONE ElevenLabs generation
- TTS text = YT script + the 2 CTA lines again with "सब्सक्राइब"→"फ़ॉलो" (and "चैनल"→"पेज") appended at the end. One generation (generations_count 1), under 1000 credits.
- prep_voice.py → <slug>/full; igsplit.py <slug> → <slug>/yt and <slug>/ig (same phrase count, so the same scenes.js drives both); levellines.py on both. make.sh <slug> ig sets window.IGV=1 (ending says फ़ॉलो). The IG story is identical, only the CTA words change.

## 5. QA gate — on every FINAL file (yt and ig), after every render
1. `qa_frames.py final.mp4` reads EVERY frame (30 fps): static art spans > 2.5 s, single-frame glitches/flash frames, black/blank frames, clipped frames, list of hard cuts (each must be a planned transition).
2. Big frames 1 fps at 432x768 (`qa3/big_*.jpg`, 10 per sheet) — look at every sheet: faces visible, characters grounded, no chip on faces or in the caption band (y 1340-1470), text not cut, Devanagari shaping, caption matches voice, ending bright with characters, loop frame matches frame 0.
3. Around every transition and the ending: extra 6 fps strip (`ffmpeg -ss <t-0.5> -t 1 -vf fps=6,scale=270:480,tile=6x1`).
4. Audio: -13 to -16 LUFS, true peak ≤ -1 dB, music 20-24 LU under voice, line spread ≤ 1.5 LU (qa_lines.py), caption onset mean < 0.1 s, no silence > 1.2 s, IG swap points click-free.
5. Fix → re-render → re-check. Report per video what was found and fixed.

## 6. Volume + publishing
- User asked for 20 videos/day (YT + IG). Build them; publish within platform limits: YouTube ≤ ~5 uploads/day (private + publish_at, 2 public slots/day 12:3x and 19:4x per the YouTube-rules section), Instagram via Buffer (10 scheduled posts max per channel). Anything over the limits waits in videos/queue.md and the next run uploads it first. Never upload duplicates; always containsSyntheticMedia=true.
