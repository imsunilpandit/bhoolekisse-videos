# Lemo-Opuscar batch brief (28 Dec 2026) — Bhoole Kisse loop videos in 10 different film styles

User (Hinglish speaker, channel "भूले किस्से") rejected the old flat-cartoon engine: characters stiff/expressionless, 10 videos looked alike. He wants the SAME 10 stories/voices remade, each in its OWN Lemo-Opuscar film style, with LIVING characters and a loop ending.

## Library
- LIB=/root/lemo-opuscar (cloned; `export LIB=/root/lemo-opuscar LEMO_OPUSCAR_HOME=/root/lemo-opuscar`). Deps installed (core). Chrome: /usr/bin/google-chrome (`export PLAYWRIGHT_CHROME=/usr/bin/google-chrome`).
- READ FIRST: $LIB/DIRECTOR.md, $LIB/TECHNIQUE.md, $LIB/core/README.md, $LIB/styles/<your-style>/STYLE.md (+DEMO.md, poster.jpg). Never edit core/ or styles/. Your project lives in /home/claude/lemo/<slug>/ (index.html, build scripts, out/).
- ffmpeg here is 6.1 (library mux.sh refuses): mux with plain ffmpeg (see below). Only 2 CPUs: render with --workers 2 at most; other agents render too, so be patient, never kill processes you did not start.
- Skill text with channel adaptation rules: ~/.claude/skills/synced/*/bhoole-kisse-lemo-styles/SKILL.md (READ IT, esp. sections 3 and 6) and the channel skill skills/bhoole-kisse-shorts/SKILL.md in /home/claude/bhoolekisse-videos.

## Fixed inputs per slug (DO NOT regenerate voice; ElevenLabs is off limits)
- Voice (final, loudness-prepped): /home/claude/v/<slug>/yt/voice_tight.wav
- Timings: /home/claude/v/<slug>/yt/cues.json -> {phrases:[[text,start,end],...], line_end_idx:[...], total}. phrases are caption chunks with exact times; line_end_idx = last phrase index of each script line.
- Script (with [tags] which are NOT spoken in captions): /home/claude/v/scripts/<slug>.tts.txt
- Metadata/sources: /home/claude/bhoolekisse-videos/projects/daily/2026-12-27_loop/<slug>/meta.json (yt_title, loop first/last line, facts+sources in yt_desc) and candidates.md in the same parent dir.
- Duration = cues.total (+ ~0.5 s tail). Voice file length is the truth.

## Hard requirements
1. 1080x1920, 30 fps. Layout from innerWidth x innerHeight (vertical-first, not a cropped wide layout). Key content y 220-1500, x 60-900 (UI overlays of YT/IG cover top/bottom).
2. Devanagari captions only, burned in, synced to cues.json phrases (show the current phrase; big, readable, with outline/box suited to the style). Fonts from Fontsource npm (OFL): Baloo 2, Rozha One, Tiro Devanagari Hindi, Noto Sans Devanagari — pick per style. Check matras on enlarged stills. No Latin/Chinese text, no text naming the style/library.
3. LOOP: the video is looped by the platform. The last spoken line is deliberately open and continues grammatically into line 1. Therefore: NO subscribe/follow/like end card, NO fade to black. The final ~0.6 s must cross-dissolve into the exact first frame (render(DUR-0.6..DUR) blends toward render(0); frame 0 of the video must equal render(0)). A short on-screen comment prompt like कमेंट करें — "<word>" (word = meta comment word, see tts second-last line) may show for ~2.3 s while that line is spoken, then it must go away before the dissolve.
4. Characters (the story's own, realistic proportions, Indian features/clothes true to the story): LARGE with readable faces; faces must change expression with the narration (surprise, worry, curiosity, awe, relief...), eyes blink/look, mouth moves with speech, hands/arms gesture and change pose at least every 2-3 s (NO namaste/hands-folded held through a scene, no robot pose). Smooth eased motion; every figure stands on the ground with a contact shadow. Deities in traditional depiction. Real places/monuments must look like the real thing.
5. Pace: frame 0 is already built and moving; something new every ~2 s in first 15 s; each object appears on the word that names it. Numbers on screen must equal the facts in meta.json (counters must land exactly).
6. Sound: build music + SFX locally in code (Python numpy; take ideas from the style's sound palette; Indian feel suiting the story; no cartoon/funny sounds). Voice from voice_tight.wav on top with ducking. Mix, then final loudness: `ffmpeg -y -i video.mp4 -i mix.wav -map 0:v -map 1:a -af "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart -shortest final.mp4` ; verify with `ffmpeg -i final.mp4 -af ebur128=peak=true -f null -` : integrated -14.5..-13.5 LUFS, true peak <= -1.0 dBFS. Keep file < 48 MB (raise crf if needed).
7. Facts only as in meta.json (legends "कहते हैं"). Do not copy library demo stories/characters/clips. Do not use images downloaded from the web; draw everything in code (or for real-material styles draw faithful illustrations in code, never labelled as photos).
8. Style must be visibly DISTINCT from the other 9 videos (different palette/background/camera/transitions/music mood). Do not reuse another video's look. Never use shadow-puppet/black silhouette looks.

## Deliver (per slug)
/home/claude/lemo/<slug>/final.mp4 plus /home/claude/lemo/<slug>/review/ containing: contact sheets (fps 0.5, 360x640, 5x3 tiles) of the whole video, a loop-junction strip (frames at DUR-0.9,-0.6,-0.35,-0.1 and 0,0.3,0.6), 3 full-size stills (hook, mid, end). Then report in <=15 lines: style slug used, what each character does (expressions/poses count), weaknesses you can see yourself (be blunt), render time, loudness numbers, anything unverified. Do NOT upload anything. Do NOT message the user.
Reusable helpers you write (caption engine synced to cues.json, loop dissolve, expressive figure rig, mixer) go in /home/claude/lemo/common/ so other videos can import them (absolute URL /common/... if the server allows, else copy into your project).

## Slug -> style (slug in styles/)
01_padmanabha: paper-lantern or gilded-illumination (Paper-cut/lantern glow) | 02_manikaran: watercolor | 03_gue_mummy: ukiyoe or woodcut | 04_rameswaram: risograph | 05_tehri_dam: blueprint-or-engraving (blueprint allowed once) | 06_gidh: impasto | 07_dwarka_jhanda: silkscreen-poster or swiss-motion-graphics equivalent in styles/ | 08_ranakpur: stained-glass or colored-pencil | 09_nilgiri_rack: tilt-shift | 10_saanp_katna: halftone-dossier(realistic figures) or archive-lighttable — check styles/README.md for the exact slugs and pick the closest that exists.
