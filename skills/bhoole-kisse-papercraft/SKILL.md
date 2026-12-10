---
name: "bhoole-kisse-papercraft"
description: "Use when making a Bhoole Kisse (भूले किस्से) Short in the layered papercraft diorama / pop-up style (paper scenes that build up layer by layer), like the user's reference video."
---

# Bhoole Kisse – Papercraft Pop-up Style

A new look for Bhoole Kisse Hindi Shorts, copied from the user's reference video (2026-11-25): every place is a **handmade layered papercraft diorama** that builds itself in front of the viewer, layer by layer, like a pop-up book. Talk to the user in Hinglish.

This skill only adds the LOOK. Every channel rule in `bhoole-kisse-shorts` still applies: credits rule (show balance + estimate, wait for OK), ElevenLabs only for narration with 1 generation, music/SFX made locally, no automation, copyright-free assets + licence table, "kya aapko pata tha? comment karo" + raaz reveal, sourced facts, full watch+listen review of final.mp4 before delivery, private + scheduled upload. Load that skill too.

## 1. The look (from the reference)
- Scenes: thick cotton-paper layers (7-9) with real gaps and soft shadows between them, visible fibre and cut edges, bright saturated colours (saffron, teal sea, sandstone, snow white, deep night blue), warm studio light. Nothing fully black.
- Signature move: the scene starts as an almost **flat paper base** (sky + ground/sea) and then layers pop up one after another back-to-front: far hills -> walls/city -> main monument -> sun/moon -> clouds/birds -> front waves/rocks -> small props (boat, peacock feather, diya, flags) sliding in. Each pop has a paper SFX.
- Then a slow push-in with parallax between layers, small loops (waves bobbing, birds, flags, rotating sun rays, twinkling paper stars).
- Text: headline on a **torn yellow tape strip** (heavy sans / Baloo 800, black text, slight rotation); small chips as torn paper labels (black tape with white text, coloured rounded tags); place name on a coloured paper tag at the bottom of the scene card.
- Captions: word-by-word **paper stickers** (white sticker, current/keyword word on yellow), 1-3 words at a time, lower third, slight random tilt, pop-in with a tiny bounce.
- Explainer screens: light grey paper with a halftone dot pattern at the edges; the scene sits in a rounded card on the left, numbered yellow sticker (1, 2, 3) + black torn label on the right, with paper chips that slap in one by one. Use this for facts / numbers / timeline of the raaz.
- Ending: the main diorama re-pops from flat (fold 1 -> 0) and stays BRIGHT (never dim it), then the tap-to-subscribe outro from bhoole-kisse-shorts (comment bubble typing + ❤️, "अगला राज़ 🔒", hand taps the red pill -> "✓ सब्सक्राइब्ड", bell, confetti, arrow). NO end card after it.
- Do NOT copy from the reference: "Made with Claude", the terminal tag at the top, the "Comment PAPER / DM" keyword funnel, the creator's handle, or any of its exact scenes. Make our own scenes for our own topic.

## 1b. Story characters (user 2026-11-30)
Every papercraft video shows the story's own characters as paper figures in the same style (a Krishna story shows Bal Krishna with mor pankh, pitambar, makhan matki, bansuri; a king's story shows the king, etc.). Put them as grounded 'card' layers that pop in on the word that names them, keep them in the outro, and use them on the question/explainer screens. In the hook, the main mystery object comes first; the flat-to-built pop-up build goes in the reveal scene, never on frame 0 (retention drops 5-12 s in if the start is slow).

## 2. Script structure (40-45 s, ~85-95 words, Hindi) — WEEKLY ANALYTICS RULES 10 Dec 2026
Follow the WEEKLY ANALYTICS RULES at the top of bhoole-kisse-shorts (they override older lines here):
1. Frame 0 = the story's strongest/most impossible moment, already built and moving; the spoken first line IS that moment (no separate hook, no poll after it).
2. 2-3 story beats, one diorama scene each (5-8 s), every scene builds in fresh; new motion every 1.5-2 s. Answer/reveal by 20-25 s on a full-bleed explainer screen.
3. NO mid-video CTA (retention cliff of 20-35 points at the old mid-CTA, 10 Dec data). Consequence / resolved final detail, then at most one short end line; outro ≤2 s. Pinned comment carries the easy two-choice question.
Papercraft is fine for nature and devotional stories; the default look is the user's 9 Dec cinematic adult style, and real-incident/danger topics go cinematic.

## 3. Images (made by the user in ChatGPT, or Claude driving ChatGPT in his Chrome)
For each scene ask for SEPARATE images (never a collage). Two routes - ask the user which one before starting:

**Route A - Layers (default, fully local, zero credits):** one image per layer, each on a plain white background, same camera angle and light:
- `bg` full-frame 9:16 sky + ground/sea (flat base, also used as frame 0)
- `far` hills/mountains strip, `mid` city/walls, `hero` the main monument, `sky` sun/moon/clouds, `front` waves/rocks/snow strip, 1-3 `props` (boat, bird flock, feather, flag)
Then rembg cut-outs (keep the white paper edge, remove stray bits) and animate in code.

**Route B - Google Flow first/last frame (like the reference, uses Flow credits - ask first):** per scene 2 images: `1_FLAT` (only the flat paper base) and `2_COMPLETE` (full diorama, same framing). In Google Flow use first frame = FLAT, last frame = COMPLETE, prompt "paper layers pop up one by one and assemble into the diorama, stop-motion papercraft, camera static then slow push-in". Download the clips, then do captions, labels, music and the ending locally.

Prompt template (generic subjects only, no artist/brand/real person):
"Handmade layered papercraft diorama, thick cotton paper, 7 to 9 layers with real gaps and soft shadows between layers, visible paper fibre and hand-cut edges, warm studio light, vibrant colours, vertical 9:16, no text, no letters, no logos, no people's faces. Subject: <scene>."
For Route A layers add: "Only the <layer> layer, isolated, centred on a plain white background, same paper style and lighting."
Check every image for text, logos, watermarks or faces; regenerate if found. Name files `bk_vNN_s<scene>_<layer>.png`.

## 4. Build animation (Route A, canvas 1080x1920, deterministic render(t))
- Scene card or full-frame: frame 0 = `bg` + headline tape already visible.
- Pop-up of each layer (stagger 0.25-0.4 s, synced to the narration words that name it): pivot at the layer's bottom edge, `rotX` from 85° to 0° with a spring (overshoot ~6°), y from +40 px to 0, alpha 0 -> 1 in the first 0.1 s, drop shadow grows from 0 to blur 18 / offsetY 10 as it stands up. Fake rotX with vertical scale = cos(angle) + slight darkening while folded.
- Props slide/fly in with a small arc and settle; birds flap (2-frame scale wobble); waves bob with sin offset per layer.
- After the build: camera push 1.0 -> 1.08 over the scene, parallax x/y = depth-based (bg 0.2, far 0.4, mid 0.6, hero 0.8, front 1.2).
- Scene change: paper-fold or page-turn transition (0.4 s), or the whole diorama folds flat and the next one pops up. Vary the transition per video.
- Optional Three.js: put the layers on planes in real 3D with gaps for true parallax and a gentle orbit (user likes 3D).
- Paper grain overlay on everything; dotted halftone border on explainer screens.

## 5. Sound (all local)
- Paper SFX pack synthesized in code: paper flap/fold (filtered noise burst 80-120 ms with a soft low thump), paper slide (band-passed noise sweep), sticker slap (short click + tiny pop), page turn (longer noise swish), soft whoosh into each new scene, pop-up book creak + swell for the ending. Every layer pop and every sticker gets its own sound, lightly randomised so they do not repeat identically.
- Music: bright, curious, light percussion (pizzicato-like plucks, soft tabla, marimba-ish tones) from musicgen with a playful mood; mystery mood under the raaz part. Keep it 20-24 LU under the voice (main skill mix rules).

## 5b. 3D engine + grounding (user 2026-11-27: "hava me julta lag raha hai" — must never happen again)
Use the reusable engine in the repo: template3d/dio/ (dio3d.js, page_tpl.html, helpers.js, build.py, render.py, audio.py, mix.sh, qa.sh, splice.sh, prep_voice.py). Per video only write pN/scenes.js (ASSETS, KEYW, RAAZ, OUTRO, setup() with D3.addSet, scene functions, SCN list with transitions, events()). Reference scenes: repo projects/2026-11-27_{virupaksha-ulti-parchhai,kedarnath-bhim-shila,shani-shingnapur,karni-mata}/scenes.js.
- GROUND: every set uses `groundBy:<px>` (not the old thin `slab`). The engine raises the floor plane to that height and snaps every layer's base onto it, so houses, temples, rocks and props stand on real ground. Never leave a cut-out with nothing under it.
- CONTACT SHADOWS: grounded layers get a soft dark blob under them (follows visibility, fold and slide) on top of the shadow map.
- PAPER THICKNESS: every tile/card has 3-4 darker copies stacked behind it (shared bent geometry), so edges show when the camera moves.
- 2.5D CAMERA: d3() adds a gentle drift (az ±0.07, el ±0.025) every frame for parallax; keep big orbits ≤ ~0.6 rad. The backdrop plane is 3x wide with mirrored edges so orbits never show black edges.
- Cut-outs with openings (an open doorway, window): fill the hole with a dark interior colour; transparent holes show the far background (a tree trunk showed through Shani's door).
- Hero monuments use mode:'band' (lower bands rise, upper bands drop and stack); props use mode:'card' with anim:'pop'; strips (waves, flood, palms) are tiled layers; scene-specific motion goes through the `over` object (dx/dy/dz/rx/rz/s/hide/l).
- Images: ChatGPT in the user's Chrome, one chat per video, each prompt starting with the papercraft style line and "First look up real photos of <place> and match it exactly" for real monuments; then ask ChatGPT to ZIP that chat's images and click the ZIP link; the user attaches the ZIPs.
- Captions: phrases auto-split into 1-3 word stickers with KEYW words highlighted yellow.

## 6. Review + delivery
### 6a. Big-frame review (user 2026-11-30: "video dekhne ke liye kaha tha, bohat galtiya hai" — must not repeat)
Small 0.5 s thumbnails missed many errors. Before delivering, ALWAYS review the FINAL file at large size: `ffmpeg -i final.mp4 -vf "fps=1,scale=432:768,tile=5x2" qa2/big_%02d.jpg` and look at EVERY sheet of EVERY video (not a sample). Before a full render, also check stills every 1.5 s (`render.py stills`) so fixes are cheap. Write down each error as video + second + what is wrong, fix, re-render (partial F0 + splice.sh when only the tail changed), and check the new final again.
Checklist of the errors found on 2026-11-30 (check each one every time):
- Outro: the character's FACE must stay visible below the CTA UI (comment bubble ~y 260-330, "अगला राज़" tape ~y 600, subscribe pill ~y 800). If the 3D camera puts the face behind it, hide that layer (`over:{id:{hide:true}}`) and draw the character in 2D lower down (feet ~y 1700) with a contact shadow on the ground, never floating in the air.
- Captions sit at about y 1355-1445 and the outro/mid arrow at y 1550-1700. No chip, label or progress bar inside the caption band: put chips at y ≤ 1300 or ≥ 1540.
- The "जवाब: ..." chip shares y ~1180 with the old mid subscribe pill (pill no longer used since 5 Dec).
- No chip, stamp, red circle or arrow on a character's face, crown or body; no tape covering another chip; red arrows must not cross labels or characters.
- Characters must read clearly: every head has a face (eyes, nose, mouth). Brahma's side heads need full faces + beard + crown, not ear shapes. A beard must not hide the mouth like a mask (draw a smile line). The main god of the scene (e.g. Shiva) stands big and in front, not small behind.
- Diagrams must make physical sense: a tunnel/nest drawn INSIDE the trunk, not sticking out; a "wall" being built must look like the hole being sealed, not a box on a branch; a bird faces what it works on.
- Counters must reach the spoken number while it is spoken (e.g. 36, not 35).
- No empty or static screen for more than ~1.5 s (e.g. empty grey bars waiting): start the animation within 0.5 s of the scene.
- Characters stand on land/bridge, not in the river in front of props; no huge empty floor while the character is tiny.
In the delivery message list every error found + fixed per video, and be honest about anything small still left.

### 6b. Standard gate
Follow the full HARD-GATE review in `bhoole-kisse-shorts` on the final file. Extra checks for this style: each layer pops on the word that names it, no layer appears cut off or with a white halo, stickers never cover the monument's key detail, no fully dark frames, transitions keep the paper continuity. Log the recipe in topics_done.md as "papercraft" with route A/B, colours, transition and ending so the next papercraft video looks different.