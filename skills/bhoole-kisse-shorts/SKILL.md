---
name: "bhoole-kisse-shorts"
description: "Use when making, checking, fixing or uploading a Bhoole Kisse (भूले किस्से) Hindi YouTube Short: research, script, ElevenLabs voice, 2.5D animation, original music, self-QA, metadata."
---

# Bhoole Kisse Shorts

## WEEKLY ANALYTICS RULES (user, updated 2026-12-10) — top priority for hook, length, topic mix, titles, slots and the mid CTA; override older lines below on those points
Data (Windsor, analytics to 7 Dec + public counts on 10 Dec): channel 15 subs (3 Dec: 10), 4,132 views (+2,272 in a week). Best = Krishna माखन गेंद "250 टन का पत्थर गिरता क्यों नहीं?" (558), Hornbill "ये माँ ख़ुद को पेड़ में क़ैद क्यों करती है?" (436), Root bridges "ये पुल उगाया गया है!" (418 in 2 days), Rann "हर साल समंदर बन जाता है!" (189 in 1 day) — all 12:3x. Worst = well-known topics (Shani Shingnapur 3, Roopkund 16, Karni Mata 19). Avg viewed 23–49% (target 80%), avg view duration 17–38 s. Retention curves of 4 videos all have ONE big cliff at ~22–28 s (−20 to −35 points) exactly at the old mid-CTA; after it the curve is flat. Swipe proxy (1 − engaged/views, not YouTube's real metric) 39–69%. Comments 0 on all 15 uploads.
1. HOOK 0–2 s (keep): frame 0 = the most impossible/shocking visual already moving, spoken line 1 = that moment (a number, a contradiction or an impossible statement). No "क्या आपको पता है" / place-history preamble, no poll after it.
2. LENGTH: 40–45 s total (~85–95 spoken words incl. the end line), raaz by 20–25 s, cut or new motion every 1.5–2 s. Cut the kissa middle first, never the raaz. Test: make 2 of the next 10 at 30–35 s and compare at the same age.
3. MID CTA: NONE (data 10 Dec: the mid-CTA point loses 20–35 % of viewers). This replaces the CTA v3 mid "hold line" in LATEST RULES 6 Dec. Keep only one short end line (next-video teaser / subscribe phrase) and an outro of ≤2 s — the last 3–7 s lose most viewers.
4. TOPIC MIX: ~50% nature/animal "impossible" wonders (living bridge, bird/animal behaviour, desert→sea), ~30% deity legend + impossible number (Butter Ball, Kaal Bhairav), ~20% real incident/danger with a science raaz (Dakshineswar formula). Skip topics every Hindi channel has already done (Shani Shingnapur, Karni Mata, Roopkund-type) and pure monument-engineering explainers.
5. STYLE: keep the user's 9 Dec cinematic adult look (real.js / cine.js, no kiddy SFX) for every topic; papercraft did fine for nature this week, so no ban. Next report compares cinematic (15 Dec+) vs papercraft — until then no change.
6. TITLES: number/deity/subject first + an impossible statement with "!" ("ये पुल उगाया गया है!") or a contradiction ("…फिर भी … क्यों नहीं?"). Rotate the two (inauthentic-content rule); avoid flat "कैसे बनती/बताता है" explainer titles.
7. SLOTS: 12:30 and 19:30 IST (odd minutes ok), never 09:30. 12:3x won 2 weeks in a row (median 189 vs 90 views; top 4 all 12:3x) → the strongest video of each day always goes 12:3x.
8. COMMENTS: 0 comments on every upload. End line or pinned comment = an easy two-choice question tied to the story ("आस्था या विज्ञान?"). Pin it by hand in Studio (API/Buffer can't pin) — remind the user after each upload.
9. Topic ideas from the 10 Dec report: कोलकाता का Great Banyan (तना 100 साल पहले कटा, फिर भी पेड़ ज़िंदा क्यों?) · सुंदरबन में लोग सिर के पीछे मुखौटा क्यों पहनते हैं? · पुरुषवाड़ी के हज़ारों जुगनू एक साथ कैसे चमकते हैं? · हाथी अपने बच्चों को दफ़नाते हैं! (उत्तर बंगाल, 2024 शोध) · 57 फ़ुट, एक ही पत्थर — गोम्मटेश्वर बाहुबली.

## LATEST RULES (user, 6 Dec 2026) — top priority, override anything older below
- VOICE: do NOT use Vikas any more. Narrator = Viraj – Intimidating and Suspenseful (voice_id K24eC7JpUgk8zMtQYrpV), eleven_v4, generations_count 1. Viraj reads slower: tighten with prep_voice tempo 1.12 (TEMPO env) and write ~95–100 body words (hook..raaz, without CTA lines) to land at 45–50 s; 119 words gave 59.9 s.
- FULL-SCREEN IN THE SWIPE ZONES: viewers leave at ~5–13 s and on the question screen. Never use small "card on dotted paper" screens there. From 4 s to the raaz every screen is full-bleed and always moving: macro close-up of the subject, aerial/top-down full-frame view, camera push/dive into the key detail on the hint line, big slam text + screen shake + SFX on the twist word, icons that fly in and land with stamps, split-screen panels (1 कहानी / 2 विज्ञान) sliding in, a comment box typing example guesses on the comment line. Something new every ~1–1.5 s. Reference: projects/2026-12-06_dalahi/scenes.js (S2, S3, S5).
- CHARACTERS PERFORM ACTIONS WITH THEIR OWN BODY: never draw floating, disembodied hands/props doing an action. If a character claps, waves, points or lifts something, draw the body without arms (person({armL:'none',armR:'none'}) — supported in template3d/dio/lib_chars.js) and animate two paper arms from the shoulders (clapper() in the Dalahi scenes.js: hands swing together exactly on each action time and open again). The SFX goes on the exact frame of the contact, and the effect (water boiling, etc.) starts right after it, not before.
- ACTION CLOSE-UP REVIEW: besides the 1 fps big-frame sheets, review every action moment (claps, hits, falls, reveals) on the final file at 8–10 fps cropped close-ups, and check SFX timing against the contact frame. The user caught a bad clap that the 1 fps sheets missed.
- CTA v3 (every script): mid line after the hint = hold line + comment only, no subscribe ("कहीं जाइएगा नहीं / अभी स्वाइप मत कीजिए / बस कुछ सेकंड रुकिए" + a story-specific stake + "तब तक अपना तुक्का/अंदाज़ा कमेंट कीजिए"), and the raaz must really start within ~5 s. End = announce the next video ("अगला वीडियो आने वाला है / तैयार है / आ रहा है") + a teaser of the NEXT real video in upload order (never a video that does not exist, never "कल") + a lock/key subscribe phrase that changes every video (+ bell). No guilt/fear lines, no fake "Part 2". On screen: "अगला वीडियो 🔜 🔒" + tap-to-subscribe. Description line 1–2: comment question + https://www.youtube.com/@BhooleKisse?sub_confirmation=1. After upload set Studio "Related video" to the teased video.
- UPLOAD BOTH: when the user OKs an upload, upload to YouTube (Zapier upload_video, private + publish_at, then videos PUT status containsSyntheticMedia=true) AND schedule the Instagram Reel at the same time via Buffer (channel bhoolekisse 6b0dd9c48541f09ecbfc045a, type reel, shouldShareToFeed true, isAiGenerated true; free plan = no firstComment). Instagram gets its own edit: blue "➕ फॉलो करें / ✓ फॉलोइंग" pill instead of the red subscribe pill, no bell, no arrow to the YouTube button, and the voice/captions end before the spoken "सब्सक्राइब" line (reference projects/2026-12-06_dalahi/ig/scenes_ig.js). Check the IG tail on the final IG file too.
- TOPICS FROM THE USER (e.g. a Gemini draft): fact-check every line against real sources, remove what is not sourced, make sure the raaz is actually explained (an unproven theory is said honestly: "पर ये अभी साबित नहीं हुआ"), legends as "कहते हैं".

## STORY CHARACTERS + HOOK RULES (user, 2026-11-30) — top priority
- STORY CHARACTERS: design and show the characters of the story itself, matching that story (a Krishna story must show Krishna; a king's story shows the king; a saint's legend shows the saint). The Butter Ball video first came out with no Krishna at all and the user complained. Before building, list the story's characters and decide where each appears (at least: the line that names them, the question/explainer screen, and the outro). Deities and legends are original, respectful papercraft figures drawn in code or made in ChatGPT (no copied artwork, no real-person likeness, no faces of real people). Characters can also give motion to slow screens (e.g. Bal Krishna peeking and scratching his head on the question screen).
- RETENTION-BASED HOOK (Windsor audience retention, 30 Nov): viewers stay through the hook but swipe away 5-12 s in, when the script slows down to place/history setup ("ये है ... ज़िले का ..."). So: frame 0 = fully built scene already moving (no flat pop-up start in the hook); first line <= 3 s; 2nd and 3rd shocks before the place name (place name comes at ~10-15 s); something new every ~2 s in the first 15 s; total ~40-50 s; outro starts right after the last line; last frame matches the first frame so the video loops.
- WITHOUT IMAGES: when the user says "without images", draw every asset in code (procedural paper canvases passed straight to D3.addSet as img; ASSETS=[]). Reference: projects/2026-11-30_krishna-butter-ball/scenes.js (granite boulder, slope, elephants, palms, Bal Krishna).

## YOUTUBE RULES FIRST — HIGHEST PRIORITY (user, 2026-11-30: "main kuch bhi kahu, rules ke according chalana hai YouTube ke")
Whatever the user (or any older rule in this skill) asks, never do anything that breaks YouTube's Community Guidelines, copyright rules or YouTube Partner Program (monetization) policies. If a request would break one, say so in Hinglish in one line and do the compliant version instead.
Monetization review (2026-11-30) found these channel risks. Keep them fixed in every video:
- "Inauthentic content" (YPP policy, clarified July 2026): channels whose videos look template-made, repetitive or mass-produced with AI are not monetized. So every video must feel different:
  - Rewrite the CTA lines per video. Don't play the same saved CTA clips in every video: use them at most in some videos, and write new, story-specific CTA lines (credits are OK'd per video as usual).
  - Make the outro per video: different animation, the story's own character, a different comment text.
  - Vary the title formula. Not always "X क्यों/कैसे? 😱 … का राज़ #shorts": also use statements, numbers first, quotes or a story line.
  - Give each video its own real insight (a fact, explanation or angle beyond a generic recap) and a clear story arc.
  - Change the edit recipe, music and transitions, as the EDITING MUST CHANGE section says.
- Upload pace: at most 1-2 public videos per day (no 5-6 a day bursts). Even if the user asks for 5 videos daily, build them, but schedule them out over the following days.
- Stay on the niche: forgotten stories, history, mysteries, temples, nature wonders of India. Avoid news, sports or celebrity topics (e.g. a cricket record) and real people's photos, likeness or clips.
- No duplicate uploads: never upload a second version of the same story. Fix the existing scheduled video's file or replace it, and ask the user before deleting the old private copy (deleting is permanent).
- Set the AI disclosure (containsSyntheticMedia = true) on every upload.
- Titles and thumbnails must match the video. Every surprising claim is explained in the video and sourced in the description. Legends are told as "कहते हैं". No shock, gore or misleading imagery, and no AI expert persona giving health, legal, finance or politics advice.
- Copyright: same as the COPYRIGHT-FREE section (only our own code art, ChatGPT images, local music and SFX, licensed voice).
Before each upload, add a line "YouTube policy check: OK" in metadata.md, with the CTA/outro/title variation used, so the next video differs.

## LATEST RULES (user, 2026-11-27) — these override anything older below
- NO END CARD at the end of videos any more. The video itself asks to subscribe twice, so the final file = main video only (duration = voice + ~0.9 s). The old 2.5 s end card was low quality; a crisp coded one exists (template/common/BhooleKisse_Endcard_v2.mp4 + scene.html) but only use it if the user asks.
- Subscribe CTA happens twice INSIDE the video: (1) mid-video after the question: red subscribe pill + arrow; (2) bright tap-to-subscribe outro (never darken the scene): diorama re-pops, YouTube-style comment bubble types "जय ..." + ❤️, tape "अगला राज़ 🔒", red pill with channel logo, a hand taps it -> "✓ सब्सक्राइब्ड", hand taps 🔔 (wiggle + sparkles), paper confetti, then arrow to YouTube's real Subscribe button. Code: template3d/dio/page_tpl.html outroCTA() + outroEv().
- (RETIRED 2 Dec 2026, see CTA v3 above) Saved CTA clips in audio_vault/cta are no longer used; every script carries its own CTA lines in the same TTS take.
- Voice alignment: tools/prep_voice.py (repo template3d/dio/). Align phrases on FINE silence chunks (d 0.13), tighten on COARSE chunks (d 0.25) with gaps 0.17 / 0.34 s and atempo 1.07. Coarse-only alignment made captions drift by 1-2 s at the end.
- Mix: alimiter must use level=0 (default level=1 adds makeup gain -> -12 LUFS and 0 dB peaks). Music volume 1.0 into sidechain; drop to ~0.6 for tabla-heavy beds; always measure ducked music 20-24 LU under voice.
- Canvas state leaks across frames (only the transform is reset): set textAlign/textBaseline inside save/restore everywhere; watermark sets its own alignment (a leaked textAlign='center' once pushed the watermark text under the logo). card() must return when lt<=0 (img() resets globalAlpha, so children showed early).
- Partial fixes: render.py supports F0=<frame> OUT=seg.mp4, then splice.sh <dir> <F0> — re-render only the broken tail instead of the whole video.
- Uploads: the channel has a daily upload cap (about 5 per day). Zapier "throttled without retry" + Windsor "YouTube rate-limited" together = cap reached; stop, tell the user, retry ~24 h later. Don't hammer it.
- ChatGPT images: ask ChatGPT (same chat) to put that video's images into one ZIP and click its download link; the user then attaches the ZIPs in chat (Downloads folder access is blocked for us).

Channel: **भूले किस्से / Bhoole Kisse** (@BhooleKisse, bhoolekisse@gmail.com). Hindi Shorts on forgotten stories from all over India (temples, lost cities, kings & legends, nature mysteries) in random mix, not only Gujarat. Talk to the user in Hinglish. Brand: deep purple/maroon + gold, logo = open book with a flame. Brand assets (logo, banner, watermark, 2.5 s end card) were made in an earlier chat; if missing, rebuild them locally in the same style.

## EDITING MUST CHANGE EVERY VIDEO (user decision 2026-11-24, top priority)
The user rejected videos that all looked the same (the same fixed blue blueprint screen in the middle of every video). Every video gets its own edit:
- Pick a different "explainer world" per video for the science/raaz part, for example forge with rising embers, dawn sky with slowly rotating sun rays, starry night sky, anime sky with clouds and speed lines, or a miniature-painting frame. Use blueprint blue only rarely, never two videos in a row.
- Vary the transition style per video (paper tear, iris/sun circle, slide-up, burn reveal, light reveal), the music mood, and which 1-2 of the 10 styles appear where they fit the story (never on-screen style names).
- Never jump-cut from light paper to a dark screen (the user called it a continuity break). Ramp in: embers or a darkening vignette over the last ~1 s of the previous scene, then a 0.7 s radial burn/sunrise/night reveal; fade back to paper the same way.
- Log the look of each video in topics_done.md (explainer world, transitions, styles, 3D objects) and make the next video different.

## 3D WITH THREE.JS (user liked it, 2026-11-24)
- Render Three.js on an offscreen WebGL canvas inside the 2D scene and draw it onto the paper canvas (Chrome flags: --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist; three@0.170.0 via npm pack, symlinked as ./three).
- Round objects (pillar, wheel, dome): LatheGeometry built from the cut-out's width profile, texture unwrapped from the photo rows, slow rotation and a slight tilt so the top reads as 3D.
- Flat photo objects and photo cards: layered "slab" extrusion (front textured plane + darker layers behind) that swings or turns in; scale wide slabs to at most 2.8 units so nothing is cropped. Keep the pencil-sketch -> glowing-wipe reveal on top of the 3D render.
- Explainers as real 3D models where possible: 3D bars, atom with orbiting electrons, material block with falling/bouncing particles, small temple model with the sun rising and a light beam into the sanctum, gnomon wedge, wireframe globe with a latitude ring, textured rotating sun sphere.
- Helper kit used on 2026-11-24: three_core.js (makeLathe, makeSlab, obj3, draw3, fhOf, init3D); rebuild it if missing.

## COPYRIGHT-FREE + YOUTUBE GUIDELINES FOR EVERY ASSET (user, 2026-11-24, top priority)
Everything in a video (visuals, voice, music, SFX, fonts, code libraries, text) must be copyright-free or licensed for commercial YouTube use, and within YouTube policies. Before delivery, add an "Asset licence check" table to metadata.md (asset, source, licence/proof, OK) and replace anything that fails. Reference: projects/2026-11-25_loktak-floating-park/metadata.md.
- Allowed: photos the user sends; images generated for us in ChatGPT (user owns the output); art drawn in code; Three.js (MIT); Fontsource fonts (OFL); Poly Haven / CC0; music and SFX synthesized locally in code; ElevenLabs narration on the paid plan; the channel's own logo and end card.
- Never: photos or videos downloaded from the web or Google Images, news graphics, film/TV clips or stills, any song melody or lyrics (not even a few notes of a famous film song, bhajan or jingle), samples from other tracks, stock assets without a licence, other channels' footage, logos/watermarks/brands, copyrighted characters, maps copied from a website (draw them in code from facts).
- ChatGPT prompts: generic subjects only, never name an artist, brand, film/TV character or real person. Check every output for text, logo, watermark or a recognisable person and regenerate if found.
- YouTube policies: title/thumbnail must match the video; every fact sourced and credited in the description; legends as "कहते हैं"; no gore, hate, dangerous acts, medical claims, politics or communal angles; Made for kids = No; "Altered or synthetic content" = Yes whenever the AI voice or realistic AI images are used; every video clearly different (reused/inauthentic content policy).

## NEVER USE (user, 2026-11-24)
- Fully black silhouettes / shadow-puppet look ("puri kali lag rahi hai", must not repeat). Objects must stay clearly visible in colour.

## IMAGES VIA CHATGPT IN THE USER'S CHROME (user decision 2026-11-24)
- In chatgpt.com ask for 6-7 SEPARATE images per message ("N SEPARATE images, NOT a collage or grid"): one subject each, centred, plain white background, plus one full-frame scene photo per video.
- Collect them with page JavaScript (canvas -> data URL, dedupe thumbnails, check a contact sheet), then download as bk_vNN_<name>.png. Chrome saves to Downloads; the user moves them into Downloads\bhoolekisse (the session folder), then stage them.

## FULL REVIEW BEFORE DELIVERY (user: "pura video dekho aur suno aur fix karo"; 2026-11-24: "pehle khud video achhe se check karo, fir final video provide karo" - top priority)
HARD GATE: never send, push as final, or upload a video until it has passed this full self-review on the FINAL file (final.mp4 with audio, no end card, not stills or an earlier render). If anything fails, fix, re-render and review the new file again. Only then deliver.
- BIG FRAMES (user 2026-11-30, "bohat galtiya hai"): small thumbnails are NOT enough. Also look at every second of every video at 432x768 per frame (`fps=1,scale=432:768,tile=5x2`), every sheet, and run the error checklist in bhoole-kisse-papercraft section 6a (outro face hidden by CTA UI, chips on faces or in the caption band y 1355-1445, "जवाब" chip vs subscribe pill, faceless heads, beard as mask, diagrams that make no physical sense, counters off by one, empty/static screens, characters in the river/floating).
- Watch: extract frames from final.mp4 every 0.5 s into contact sheets and look at every sheet: frame 0 already shows the hook visual + headline; nothing static for more than ~2-3 s; no empty/blank moments; each object appears on the word that names it; no clipped counters, headlines or 3D objects; labels and pills above y 1430 and never behind captions; Devanagari shaping and caption word spacing correct; caption text matches the voice; transitions smooth (no light-to-dark jump cuts); safe zone respected; outro CTA bright (not darkened) and tap/bell/confetti land; every 3D object stands on the ground with a contact shadow (nothing floating); watermark text intact.
- Listen (user 2026-11-30: "render kar ke audio aur video dono check karna hai" - after EVERY render, including partial re-renders): voice / ducked music / SFX loudness per stem (music 20-24 LU under voice), integrated -13 to -16 LUFS, true peak <= -1 dB, no harsh hit in the first 2 s, >6 kHz mean about -38 dB or lower, no silence > 1.2 s, SFX land on their motions. Also: (a) voice loudness PER SECTION (body vs saved CTA clips vs the excited "जय ..." line) within ~1.5 LU of each other — on 30 Nov the outro voice was 3-4 dB louder than the body; fix with per-section gain on voice_tight.wav before mixing; (b) no click at every CTA splice point; (c) caption-vs-voice onset measured on the clean voice stem (not the mix, where music hides onsets), mean < 0.1 s; (d) look at a waveform + spectrogram picture of final.mp4 for clipping, dropouts or gaps.
- Watch the changed part again after every partial re-render (contact sheet of that time range at 2 fps), not only the first full render.
- Check on-screen facts and the script against the sources, and fill the asset licence table (see COPYRIGHT-FREE section).
- Final file: 1080x1920, 30 fps, duration = voice + ~0.9 s (no end card), size < 100 MB.
- When delivering, list what was checked, what was found and fixed, and the final numbers. Be honest that this is frame/graph review, not real-time playback.

## NO AUTOMATION (user decision 2026-11-24, overrides everything below)
No scheduled video runs. Make a video only when the user asks in chat, and still follow the credits rule (show credits + estimate, wait for OK). The old scheduled tasks are switched off; do not create new ones for video making.

## EDITING MUST CHANGE EVERY VIDEO (user decision 2026-11-24, overrides section 0)
The user complained three times that all videos look the same. Before building, pick an EDIT RECIPE that is different from the last 2 videos (check topics_done.md) and write it down. A recipe changes ALL of these, not just one scene:
- World/background: Vox paper | cinematic golden-hour (dark warm photo bed, blur, film grain, light leaks, thin letterbox) | kinetic pop (bold colour block per scene, halftone dots, moving stripes) | others (night sky, miniature, blueprint) as new recipes.
- Headline + label + pill + caption style. Vox: Rozha wipe + paper labels + boxed captions. Cinematic: gold serif rising in with glow, dark glass labels, centred word-grow karaoke captions (Baloo 64, active word gold +13%). Kinetic: Baloo 800 slam (scale 1.9 to 1, overshoot, hard black offset shadow), sticker tags, yellow pills, 2-3 word pop captions with black stroke and yellow active word.
- Transition family (tear / leak golden flash / whip blur + shutter flash / iris / slide), plus 1-2 special reveals (burn, sunrise, night).
- SFX pack (kit/sfx2.py): forge (metal clang, sizzle, ember crackle, roar, rip), temple (singing bowl, wind, dhol, sparkle, swell), clock (tick, shutter, pop, bass hit, zip, riser). Never reuse the same whoosh/drop/stamp set on every video; add a new pack when a topic needs it.
- Music mood and pacing.
How it is built: kit/head.part colours are `let` (BLUE/RED/INK can be reassigned); a per-video `style.js` (appended after scenes.js by build.py) overrides BGFN(t,ox,oy), headline, label, pill, CAPS(t), isBP and TRANS. Reference recipes: v02b/style.js (cinematic), v03b/style.js (kinetic).
Viral editing (research 2026): most concrete frame + big caption in the first 0.5 s, motion within 1 s, a pattern interrupt before ~7 s, pauses under 0.5 s, kinetic/karaoke captions, SFX matched to the motion (swipe = short whoosh, zoom-in = low pop/hit, riser before a reveal, shutter for transitions, sparkle for magic reveals, pop for pop-ups), and never the same whoosh on every cut.
NEVER: black shadow-puppet / fully black silhouettes.
3D: Three.js objects (lathe from cut-out profile, extruded slabs, custom models) are welcome in any recipe; the user likes 3D.
Images: ChatGPT in the user's Chrome, ask for N SEPARATE images (not a collage), then rembg cut-outs.
Full review before delivery: contact sheet of every scene + listen to the mix numbers; fix and re-check.

## PHOTO-BASED VISUALS (user decision 2026-11-24, main look)
Build every video from REAL PHOTOS (the user's own photos, or ones they send) so it looks real:
- Cut out each photo with rembg (isnet-general-use) using template/vox/make_cutouts.py: warm print grading + light engraving hatch + white sticker border, plus a matching pencil-sketch layer (<name>_sketch.png). Remove small stray components; crop away crowds/faces; upscale small photos before cutting.
- In the scene (template/vox/scene_photos.html, reference project projects/sarangpur-hanuman-vox): each photo first draws in as a pencil sketch (top-to-bottom), then a glowing line wipes upward into the real photo. On top: Rozha One headline, paper labels, value pills, red hand-drawn circles/arrows on the key detail, dashed measurement lines, axis + human-scale figure, maps/timelines drawn in code.
- Render over a local http server (render_photos.py) so the canvas is not tainted.
- Use infographic/news images only as a source of numbers, never show them. Check exact positions of circled details on the actual photo before rendering.

## One-command flow (only when the user asks in chat)
When the user says "video banao", do everything end to end: pick topic -> research -> script -> voice -> 2.5D video -> music -> self-QA + fixes -> SEO title/description/tags -> thumbnail frame -> host file -> upload to YouTube scheduled at the next peak slot -> report the link and schedule. Target: 2 videos per day.
- Peak slots (audience is India, IST): 12:30 IST and 19:30 IST (weekly reports 3 + 10 Dec: 12:3x wins — strongest video of the day there; never 09:30). Each video is uploaded as private with publish_at set to the next free slot, so YouTube makes it public at that time. Once Windsor analytics show different peak hours, use those instead.
- Keep a log file topics_done.md (topic, date, slot, video id, views later) so topics never repeat and styles/moods rotate.
- Credits: about 450-650 per voice; 2 per day is about 36k/month on the Creator plan.

## Hard rules
- ElevenLabs: ONLY the narration voice. generations_count = 1 always (default is 2, override). Never retry a generation.
- CREDITS RULE (user, 2026-11-24): never make a video or spend ElevenLabs credits without asking. Before any generation, tell the user the current credits left (account_get_usage: character_limit - character_count) and the estimate (creative_generate_speech estimate_only=true), and wait for an explicit OK. Report credits used and left afterwards.
- Never generate images/video/music/SFX in ElevenLabs. All visuals and all music/SFX are made locally in code.
- No scheduled runs (user, 2026-11-24). In chat: prepare topic + script + credit estimate, send them, then stop until the user says OK.
- Uploads are always private + scheduled publish_at (never instantly public). Facts must be sourced; if a topic cannot be verified, pick another topic instead of guessing.

## 0. MAIN STYLE = VOX-STYLE EDITORIAL PAPER DOCUMENTARY (user decision 2026-11-24, overrides everything older in this skill)
This is now ONE of the rotating recipes (see EDITING MUST CHANGE EVERY VIDEO), not the default for every video. Template: GitHub repo imsunilpandit/bhoolekisse-videos, template/vox/ (scene.html + render.py; see template/README.md; template/common/ has tighten.py, musicgen.py, logo, end card). Look:
- Warm off-white paper background with subtle grain and a faint grid, light vignette.
- Big Hindi headline in Rozha One, deep blue #1F3A85, revealed with a wipe; small off-white paper labels (Tiro Devanagari Hindi italic) slapped on with a slight rotation and soft shadow; rounded value pills.
- Explainer graphics drawn in code: height axes with ticks, dashed measurement lines, maps, timelines, charts, scale comparisons (e.g. human 1.7 m vs temple).
- Signature move: objects first draw as pencil sketch lines, then a glowing line wipes upward and they become coloured engraved cut-outs (hatching texture, white sticker border, drop shadow).
- Red hand-drawn circle markers and arrows on key details; slow camera push/pull/pan between sections; something new every 2-3 s.
- Viral editing: hook visual + headline at frame 0, punch-in zoom on keywords, counting numbers with ticks, whoosh on section changes, music drop + riser + soft boom at the twist, loop ending back to the first framing.
- Overlay: word-by-word Hindi captions in the lower third, small भूले किस्से watermark, comment box + SUBSCRIBE at the end, end card.
- NEVER: diya mascot or any talking character, voice-waveform bubble, terminal tag line, UI card panels, any text naming the style. Real photos are used only when the user supplied them (see PHOTO-BASED VISUALS); never pull random web photos or news graphics into the video.
- Voice: suspenseful storytelling tone, 40–45 s total incl. end line, no mid CTA (see WEEKLY ANALYTICS RULES) (eleven_v4 tags like [mysterious], [suspenseful], [dramatic], [whispering] for the twist, [excited] for the CTA).
Secondary styles: the 10 illustrated styles (template/styles/, remove style labels) are used 1-2 times per video where they fit (see EDITING MUST CHANGE EVERY VIDEO). Three.js 3D objects are now part of the main look (see 3D WITH THREE.JS).

## 0b. Topic research like viral channels
Before writing: check vidIQ pages (vidiq.com/youtube-stats/channel/@<handle>/videos/index.md) of niche channels like @mysterioushindu and @dailydecoding, find high outlier-score titles, and copy the FORMULA, not the content: weird specific number + "क्यों/कैसे" question + once-a-year/hidden mystery, "99% लोग नहीं जानते" style curiosity. Prefer timely topics (festival or event that just happened). Structure every script as hook -> problem/explain -> twist question -> CTA.

## 1. Topic & facts
- Random pan-India mix; first frame must be a strong curiosity hook. Check analytics (Windsor youtube connector) when available and lean toward what retained best.
- Research with web search; every fact needs a source. Legends phrased "कहते हैं". Avoid unverifiable claims, politics, communal angles, gore, medical claims.

## 2. Script (Hindi, Devanagari, ~85–95 words, 40–45 s, raaz by 20–25 s, no mid CTA — see WEEKLY ANALYTICS RULES)
- Line 1 = shock hook, no slow intro. Add an open loop mid-way ("पर ऐसा क्यों?...") and a twist question near the end.
- (RETIRED 10 Dec 2026 — retention cliff at this point; no mid CTA, see WEEKLY ANALYTICS RULES 3) Mid CTA (after the question): "कमेंट में अपना जवाब लिखिए... और पहली बार आए हैं, तो अभी सब्सक्राइब कर लीजिए... क्योंकि जवाब, <short hint>।"
- End: "क्या आपको ये पता था? कमेंट में \"जय ...\" लिखिए... और अगला राज़ वाला वीडियो देखने के लिए, अभी सब्सक्राइब कीजिए... क्योंकि अगला किस्सा, इससे भी ज़्यादा हैरान करने वाला है!" (the fixed parts come from audio_vault/cta, see LATEST RULES).
- Numbers in words for TTS. Blank line between script lines.

## 3. Voice
- creative_list_voices languages ["hi"]; default is now Viraj (K24eC7JpUgk8zMtQYrpV) — Vikas (RKDbtFhfwlGmWOOvIXyK) is retired by the user (6 Dec 2026), model eleven_v4, generations_count 1.
- Wait ~25 s, one creative_get_flow_run_status call, curl the content_url.
- Tighten + align with tools/prep_voice.py (fine chunks d 0.13 for alignment, coarse d 0.25 for cutting, gaps 0.17/0.34 s, atempo 1.07). Record each phrase's start time; these drive scene cuts and captions. Then splice in the saved CTA clips.

## 4. Visuals: 2.5D paper cut-out details (secondary style, see section 0)
- One HTML canvas 1080x1920, deterministic render(t). Fonts via npm pack: @fontsource/baloo-2 (devanagari 800, headlines), @fontsource/noto-sans-devanagari (700), @fontsource/rozha-one.
- 2.5D = every layer drawn inside D(depth, fn) with a per-scene camera {p: push, x: sway}; scale = 1 + p*1.6/depth, offset = x/depth. Far sky/sun depth 40, hills 8-14, subject 4-6, foreground rocks 2-3, dust 1. Each scene: slow push 0.25-0.45 + gentle sway.
- Paper look: flat colours, drop shadows (blur 22, offsetY 12), subtle grain overlay, paper-tear wipe between scenes (0.28 s).
- One or two special-style moments per video (Blueprint, Miniature, Shadow Puppet, Ukiyo-e...) for pattern interrupt.
- Text: Baloo2 800 with dark stroke, pop-in; first text visible from frame 1. Change scene every 4-8 s.
- Shorts safe zone: keep all text and key art between y 220 and y 1500 and x 60-900 (YouTube UI covers the bottom ~380 px and right ~150 px). Watermark small, inside safe area.
- Original art only: no copyrighted characters, logos, film/TV stills, real-person likeness, or copies of real artworks. Deities as simple original figures.

## 5. Music & SFX (original, copyright-free)
- Generate with the musicgen.py recipe below: tanpura drone + warm pad chords + santoor/sitar-like Karplus-Strong melody + soft tabla groove + gentle risers into cuts + soft low impacts on reveal moments. Moods: mystery (default), devotional, epic.
- NO loud bells/chimes at the start (user found them harsh). Keep high frequencies soft.
- Mix with sidechain ducking under the voice, loudnorm -14 LUFS, true peak -1.5 dB (mix_qa.sh below).
- Music must stay LOW so the narration is always clear (user complained he could only hear the music). Proven settings: voice loudnorm -15 LUFS first; music volume 0.5 into sidechaincompress threshold 0.015 ratio 12 attack 15 release 400; final loudnorm -14. QA: export the ducked music alone and measure it; it must be 20-24 LU below the voice (Hasanamba: voice -16.0, music -38.6). Never ship without this measurement.

## 6. Self-QA loop (watch + listen + fix before delivering)
Watch:
- Render stills at the busiest moment of every scene into one contact sheet and Read it. Check: text not overlapping art, Devanagari shaping correct, nothing outside the safe zone, hook text visible at t=0.3 s, transitions not glitchy, no end card, outro CTA bright.
Listen (numbers from mix_qa.sh):
- Integrated loudness -13 to -16 LUFS; true peak <= -1.0 dB.
- First 2 s max_volume should not jump above the rest (no harsh hit at start).
- >6 kHz mean below about -38 dB (no shrill sound).
- No silence > 1.2 s.
- Final duration = voice + ~0.9 s (no end card); resolution 1080x1920, 30 fps.
If any check fails, fix the scene/mix and re-run only that part, then QA again. Report what was checked.

## 7. YouTube rules
- Inauthentic content: vary topics, art styles, special moments, music moods and structure between videos; every video needs real researched info. Template clones with little variation can lose monetization.
- AI disclosure: stylized animation does not need it, but the narration is an AI-generated realistic voice, so tick "Altered or synthetic content / AI use: Yes" to be safe.
- Made for kids: No. No misleading titles/thumbnails; hook must match the content.
- Description: credit sources line; Poly Haven assets are CC0 (credit optional), fonts are OFL.

## 8. SEO metadata & thumbnail
- Keyword first: search the topic's common Hindi + English search phrases (e.g. "kailash mandir ellora rahasya"), put the main keyword in the first 40 characters of the title.
- Title (<70 chars): curiosity hook in Hindi + main keyword + 1 emoji + #shorts. Must be true to the video (no clickbait the video doesn't deliver; YouTube policy).
- Description: first line = keyword-rich hook; then 2-3 Hindi lines of facts with place/era; legend note; comment question; subscribe line; Sources: line; 4-6 hashtags (#भूलेकिस्से #BhooleKisse + topic tags). No tag stuffing in description.
- Tags: 10-15 mixed Hindi/English/Hinglish variants of the place, deity, era, "rahasya", "history", "bhoole kisse", "hindi shorts".
- Thumbnail: Shorts mostly use a frame, so design frame 0 as a thumbnail (big 2-4 word Hindi text, high contrast subject, gold on dark). Also export thumbnail.jpg (1080x1920) from that frame for manual use; there is no thumbnail action in the upload connector.
- Category: 27 Education. made_for_kids false. AI disclosure: Yes (AI voice) - remind the user to tick it in Studio if the API cannot set it.
## 9. Upload & schedule
- Windsor connector youtube upload_video needs a public video_url (<=100 MB). Host the final mp4 at the place the user approved (see topics_done.md header for the hosting method), then call upload_video with title, description, tags, category_id 27, made_for_kids false, privacy_status private, publish_at = next slot (ISO 8601 with +05:30).
- After upload, report: video id/link, scheduled time (IST and UK time), credits used, QA numbers.
- If hosting or upload fails, deliver the file + metadata with SendUserFile and say what failed.
- Known issue (2026-11-23): Windsor upload_video returned "YouTube rate-limited the upload" 6 times on the trial plan. Try once; if rate-limited, do not loop: send the file + metadata for manual upload. Never upload the old Kailasa video (user rejected it).
- Chrome file_upload is limited to ~3.8 MB, but Studio upload works another way: open studio.youtube.com/channel/<id>/videos/short?d=ud, fetch the mp4 from its GitHub raw URL inside the Studio page, wrap it in a File, set it on input[type=file] with DataTransfer and dispatch change. Then fill title and description with execCommand('insertText'), type the tags, click Not made for kids, Show advanced settings, "Yes, AI was used", Hindi, time zone (GMT+05:30) Kolkata, date and time, and Schedule. This worked for 4 videos on 2026-11-24.
- Zapier and Windsor uploads were throttled / rate-limited again on 2026-11-24 evening after 4 Studio uploads that day. Try each once only, then keep the file ready and say so.

## musicgen.py
```python
import sys, numpy as np, wave
SR=44100
out,DUR=sys.argv[1],float(sys.argv[2])
cuts=[float(x) for x in sys.argv[3].split(',') if x] if len(sys.argv)>3 else []
hits=[float(x) for x in sys.argv[4].split(',') if x] if len(sys.argv)>4 else []
mood=sys.argv[5] if len(sys.argv)>5 else 'mystery'
N=int(SR*DUR);t=np.arange(N)/SR;rng=np.random.default_rng(7);L=np.zeros(N);R=np.zeros(N)
midi=lambda m:440*2**((m-69)/12);ROOT=50
SCALE={'mystery':[0,1,3,5,7,8,10],'devotional':[0,2,4,5,7,9,11],'epic':[0,2,3,5,7,8,10]}[mood]
CHORDS={'mystery':[[0,3,7],[-4,0,3],[-2,2,5],[0,3,7]],'devotional':[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],'epic':[[0,3,7],[-4,0,3],[-5,-2,2],[-2,2,5]]}[mood]
beat=60/84;bar=beat*4
def env(n,a,r):
    e=np.ones(n);ai=int(a*SR);ri=int(r*SR)
    if ai:e[:ai]=np.linspace(0,1,ai)
    if ri:e[-ri:]*=np.linspace(1,0,ri)
    return e
def add(s,st,gl=1,gr=1):
    i=int(st*SR)
    if i>=N:return
    n=min(len(s),N-i);L[i:i+n]+=s[:n]*gl;R[i:i+n]+=s[:n]*gr
def lp(x,a):
    y=np.zeros_like(x);c=0.
    for i in range(len(x)):c+=a*(x[i]-c);y[i]=c
    return y
def tan(f,d=3.):
    n=int(d*SR);tt=np.arange(n)/SR
    return sum((.5/k)*np.sin(2*np.pi*f*k*tt+k)*(1+.25*np.sin(2*np.pi*.6*k*tt)) for k in range(1,7))*np.exp(-tt/2.4)
for k,st in enumerate(np.arange(0,DUR,.8)):add(tan([midi(ROOT-5),midi(ROOT),midi(ROOT),midi(ROOT-12)][k%4])*.045,st,.9 if k%2 else 1,1 if k%2 else .9)
for bi,st in enumerate(np.arange(0,DUR,bar*2)):
    n=int(bar*2*SR);tt=np.arange(n)/SR;s=np.zeros(n)
    for iv in CHORDS[bi%4]:
        for det in(-.12,.12):
            ff=midi(ROOT+12+iv)*2**(det/12);s+=sum((.6/h)*np.sin(2*np.pi*ff*h*tt) for h in range(1,6))
    add(lp(s*env(n,1.2,1.2),.08)*.022,st,1,.95)
def pluck(f,d=1.,b=.45):
    p=int(SR/f);buf=rng.uniform(-1,1,p);n=int(d*SR);o=np.zeros(n)
    for i in range(n):o[i]=buf[i%p];buf[i%p]=.996*(b*buf[i%p]+(1-b)*buf[(i+1)%p])
    return o*env(n,.002,.3)
motif=[0,2,3,2,4,3,1,0]
for ph,st in enumerate(np.arange(bar,DUR-bar,bar*2)):
    sh=[0,2,-1,3][ph%4]
    for j,dg in enumerate(motif):
        if (j+ph)%3==2:continue
        d=(dg+sh)%len(SCALE);o=12 if dg+sh>=len(SCALE) else 0
        add(pluck(midi(ROOT+12+SCALE[d]+o))*.10,st+j*beat/2,.8+.2*(j%2),1-.2*(j%2))
def dha():
    n=int(.35*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*(70+60*np.exp(-tt*18))*tt)*np.exp(-tt/.12)
def na():
    n=int(.12*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*620*tt)*np.exp(-tt/.03)*.6+rng.uniform(-1,1,n)*np.exp(-tt/.01)*.15
for k,st in enumerate(np.arange(bar,DUR-.5,beat/2)):
    p=k%8
    if p in(0,5):add(dha()*.16,st)
    if p in(2,3,6,7):add(na()*.07,st,.85,1)
noise=rng.uniform(-1,1,N)
for c in cuts:
    n=int(.6*SR);s=int((c-.6)*SR)
    if s>=0:add(lp(noise[s:s+n],.05)*np.linspace(0,1,n)**2*.35,c-.6,.9,1)
for h in hits:
    n=int(1.2*SR);tt=np.arange(n)/SR;add(np.sin(2*np.pi*(48+40*np.exp(-tt*6))*tt)*np.exp(-tt/.5)*.35,h)
f=np.clip(t/.3,0,1)*np.clip((DUR-t)/1.5,0,1);L*=f;R*=f
st=np.tanh(np.stack([L,R],1)*1.4)/np.tanh(1.4);st=st/(np.abs(st).max()+1e-9)*.7
w=wave.open(out,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes());w.close()
```
Run: `python3 musicgen.py music.wav <voice_dur> "<scene cut times>" "<hit times>" mystery`

## mix_qa.sh
```bash
V=$1;VO=$2;MU=$3;EC=$4;OUT=$5
ffmpeg -y -v error -i "$V" -i "$VO" -i "$MU" -filter_complex "[1:a]aformat=channel_layouts=stereo,aresample=44100,apad,asplit=2[vo][sc];[2:a]volume=0.55[mu];[mu][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[duck];[duck][vo]amix=inputs=2:duration=first:normalize=0,highshelf=f=7000:g=-3,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -ac 2 -shortest _main.mp4
ffmpeg -y -v error -i "$EC" -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -ac 2 _ec.mp4
printf "file '_main.mp4'\nfile '_ec.mp4'\n" > _list.txt
ffmpeg -y -v error -f concat -safe 0 -i _list.txt -c copy "$OUT"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of compact "$OUT"
ffmpeg -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
ffmpeg -t 2 -i "$OUT" -af volumedetect -f null - 2>&1 | grep max_volume
ffmpeg -i "$OUT" -af "highpass=f=6000,volumedetect" -f null - 2>&1 | grep mean_volume
ffmpeg -i "$OUT" -af silencedetect=noise=-45dB:d=1.2 -f null - 2>&1 | grep -c silence_start
```

## Render tips
- Playwright python + /usr/bin/google-chrome: page.evaluate(render(t)) then canvas.toDataURL('image/jpeg',0.92) piped to ffmpeg image2pipe mjpeg, libx264 veryfast crf 19 yuv420p, 30 fps. Check the DUR variable really matches (a past render came out the wrong length).
- Blender photoreal is possible on the user's PC (MCP for Blender, Poly Haven CC0) but it has no GPU (~10 s/frame); use it only for a 3-5 s wow shot rendered in advance. Never call read_factory_settings: it unloads the MCP addon.

## Style quality rules (added 27 Dec 2026, from the user's feedback)
Problem: batch of 10 loop videos had stiff characters, no facial expression change, and looked alike (dark bg, same captions/charts). Defect-only QA missed it. Rules from now on:
1. LIVELY mode is the default for every new video: `touch /home/claude/v/<slug>/LIVELY` before render. make.sh then injects `window.LIVELY` and auto-tags each narration line with an expression (think / surprise / stern / sad / awe / smile / calm from line text) and the engine picks a different gesture per line (explain, shrug, present, pointUp, chest, openL, hips, point, raise2, namaste only for awe/devotional) with smooth blending, plus a gentle face push-in on surprise/awe/sad/stern/think lines. Do not hand-pin POSE.namaste for a whole scene.
2. Batch variety: when making more than one video, give each its own look — different ROOT/SEED/MODE (audio.env), different background palette and time of day, different chart/diagram type for the key number (bar, counter, map, timeline, diorama), different camera moves. No two videos of a batch may share the same hook layout. Write the plan in STATE.md before building.
3. Reviewers must also return the STYLE grade (automation/agents/reviewer.md). A STYLE score below 3 = FAIL and goes back to motion.
4. Faces must be readable: for talking characters use the big-figure scale (bigT) or a face push-in; never leave an expression-bearing line with a full-body figure under ~600 px tall.
5. Approval message must carry a 'Kamzori' line (see automation/agents/approval.md). The orchestrator personally views ALL contact sheets before sending, and says plainly what it did not check.
6. If the user asks to fix style, change the engine/LIVELY rules here rather than patching only one video.
