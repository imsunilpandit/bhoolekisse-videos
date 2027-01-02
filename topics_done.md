# Bhoole Kisse — topics log

>>> LATEST (user, 2026-11-24 10:21 UK): NO AUTOMATION — scheduled video tasks are switched off; make videos only when the user asks in chat. Visuals = user's real photos cut out + pencil sketch -> real wipe (template/vox/make_cutouts.py, scene_photos.html).
>>> WEEKLY-REPORT RULES (user approved, 2026-11-26): (1) Slots = 12:30 and 19:30 IST ONLY — no 09:30 uploads. (2) Title = a "क्यों/कैसे?" question hook on a devotional/mystery topic (e.g. "...स्त्री रूप में क्यों?"), not a flat claim. (3) Description FIRST line = poll CTA: 👇 कमेंट में सिर्फ़ "हाँ" या "ना" लिखिए — क्या आपको ये पहले से पता था? (4) In the video: shocking visual + stake question in the first 0-2 s, haan/naa poll right after (~3-6 s), raaz reveal by ~35-40 s, total 45-50 s (updated 2026-12-01 from weekly analytics; full rules in skills/bhoole-kisse-shorts/SKILL.md "WEEKLY ANALYTICS RULES").
>>> STYLE + UPLOAD OVERRIDE (user, 2026-11-24, older) — this beats any older instruction in the scheduled-task prompt or skill:
>>> - Style = 3D + 2.5D from template3d/ (three.js 3D shots + 2.5D parallax, everything enters on the word that names it). NO Kissa Diya mascot, no Hasanamba card style. Full rules: template3d/SKILL_bhoole-kisse-shorts.md + template3d/README.md.
>>> - Voice with emotion: eleven_v4 audio tags ([excited], [curious], [softly], [dramatically], [pause], [warmly]); tighten gently (atempo 1.03).
>>> - Script = KNOWLEDGE FIRST: hook -> "क्या आपको पता है...? कमेंट में लिखिए... और अब सुनिए असली राज़" -> kissa -> RAAZ reveal (sourced answer) -> takeaway -> CTA "क्या आपको ये पहले से पता था?". Never end on an unanswered question.
>>> - User will NOT upload manually. If Zapier fails, try Windsor once; else mark "pending upload" here (never send files for manual upload). Upload pending videos first at the next free slot; never two videos in one slot. Use the commit-SHA raw URL.

UPLOAD METHOD: Zapier YouTube upload_video (selected_api YouTubeV4CLIAPI, video = GitHub raw URL, privacy private + publish_at works). Windsor upload was rate-limited on 2026-11-23; use it only as the one fallback try after a Zapier failure (see override above).

Hosting: push final mp4 to videos/ in imsunilpandit/bhoolekisse-videos (main); public URL = https://raw.githubusercontent.com/imsunilpandit/bhoolekisse-videos/main/videos/<file>
Slots: 12:30 IST and 19:30 IST daily.

| date (IST) | slot | topic | style/mood | video id | notes |
|---|---|---|---|---|---|
| 2026-11-24 | 12:30 | Kailasa Mandir, Ellora (Maharashtra) | 2.5D paper cut-out + blueprint + miniature / mystery | (pending) | first video |

| 2026-11-24 | Hasanamba Temple, Hassan (new style) | 09:30 IST | bZFW422j8Jw (uploaded via Zapier) |

Note: Kailasa video rejected by user (boring, music too loud) - do not upload it.
| 2026-11-24 | Pushkar Brahma Mandir (Savitri shrap, Kartik Purnima) — new style | 12:30 IST | (not uploaded: Zapier 429) | file videos/2026-11-24_pushkar-brahma-mandir.mp4 sent to user for manual upload; 693 credits |
| 2026-11-24 | Bali Jatra, Cuttack (22,000 paper boats / sadhabas / Boita Bandana) — new style, epic mood | 12:30 IST attempted | (not uploaded: Zapier 429 x3 incl. 2 retries ~11:45 IST; user does NOT want manual uploads) | file videos/2026-11-24_bali-jatra-cuttack.mp4 sent to user for manual upload; 605 credits; voice -16.0 / music -38.1 LUFS |
Note: user (2026-11-24) will NOT upload manually. Zapier 429 seen repeatedly on 2026-11-24 after the Hasanamba upload - likely daily upload limit; pending files: pushkar + bali-jatra in videos/.
| 2026-11-25 | Lepakshi Hanging Pillar (cinematic 3D, viral edit) | 09:30 IST | sLzo4gw3LcQ (manual upload by user) |
| 2026-11-24 | Sarangpur Kashtbhanjan Hanuman (Shani stri roop, 54 ft King of Salangpur) — Vox paper style with user's own photo cut-outs | PENDING UPLOAD — approved by user 2026-11-24; target 2026-11-25 12:30 IST | (Zapier throttled + Windsor rate-limited 10:15 UK) | file videos/2026-11-24_sarangpur-hanuman-vox.mp4; 1,106 credits; voice -15.3 / music -38.9 LUFS |
| 2026-11-25 | Brihadeeswarar 80-ton stone (Vox paper style) | PENDING UPLOAD — approved by user 2026-11-24; target 2026-11-25 19:30 IST | — | file videos/2026-11-25_brihadeeswarar-80-ton-stone.mp4; metadata projects/2026-11-25_brihadeeswarar/metadata.md |
Note (2026-11-24 10:15 UK): Pushkar + Bali Jatra files use the old diya-mascot + terminal-tag style the user later banned, and say 'आज' (24 Nov) — ask user before uploading them.
| 2026-11-24 | Konark wheel = sundial (₹10 note hook, 52-ton magnet myth) — Vox paper + blueprint, ChatGPT images cut out, local SFX | not scheduled (user decides) | — | file videos/2026-11-24_konark-wheel-clock.mp4; 928 credits; voice -15.7 / music -40.0 / sfx -31.9 LUFS |
| 2026-11-24 | Rani ki Vav (₹100 note stepwell, buried in silt) — Vox paper + blueprint, ChatGPT images | not scheduled (user decides) | — | file videos/2026-11-24_rani-ki-vav.mp4; 881 credits; voice -15.6 / music -38.8 / sfx -33.7 LUFS |
Note (2026-11-24 14:40 UK, from YouTube Data API): channel has 3 uploads — Hasanamba bZFW422j8Jw (public, 04:00 UTC, 16 views), Lepakshi sLzo4gw3LcQ (private, publishAt 2026-11-25 04:00 UTC = 09:30 IST), Kailasa fycbSvUqJOI (PUBLIC since 09:30 UTC 24 Nov, 104 views, 2 likes — user decided to KEEP it). 3 uploads within ~5.5 h = likely the new channel's 24h upload cap; next free upload ~04:00 UTC 25 Nov. Upload task still set for 24 Nov 18:00 UK (moving it was not permitted); it will likely hit the cap again.
| 2026-11-24 | Hampi musical SaReGaMa pillars — Vox paper + blueprint, ChatGPT images, synthesized notes | not scheduled yet | — | file videos/2026-11-24_hampi-musical-pillars.mp4; 799 credits; voice -15.7 / music -36.2 / sfx -31.3 LUFS |
Upload run 2026-11-24 23:31 IST (18:01 UK): channel still has only 3 uploads. Zapier upload_video -> "throttled without retry"; Windsor (account 117962) -> "YouTube rate-limited the upload". Stopped (channel-wide limit), remaining 3 not attempted. Status:
| 2026-11-25 | 12:30 IST target | Sarangpur Hanuman (videos/2026-11-24_sarangpur-hanuman-vox.mp4) | PENDING UPLOAD — Zapier throttled + Windsor rate-limited (23:31 IST 24 Nov) |
| 2026-11-25 | 19:30 IST target | Brihadeeswarar 80-ton stone (videos/2026-11-25_brihadeeswarar-80-ton-stone.mp4) | PENDING UPLOAD — not attempted (channel rate limit) |
| 2026-11-26 | 12:30 IST target | Konark wheel clock (videos/2026-11-24_konark-wheel-clock.mp4) | PENDING UPLOAD — not attempted (channel rate limit) |
| 2026-11-26 | 19:30 IST target | Rani ki Vav (videos/2026-11-24_rani-ki-vav.mp4) | PENDING UPLOAD — not attempted (channel rate limit) |
| 2026-11-25 | Loktak Lake / Keibul Lamjao floating national park (phumdi 20/80, Sangai 14→260) — NEW recipe "misty lake dawn": code-drawn lake world + real lake photo, ripple / water-rise / water-fall transitions, Three.js phumdi + globe + bars, water SFX pack, lake pentatonic music | not scheduled (user decides) | — | file videos/2026-11-25_loktak-floating-park.mp4; 1,089 credits; voice -15.5 / music -37.8 / sfx -31.7 LUFS; final -14.1 LUFS, peak -2.9 |
Note (2026-11-24 21:40 UK): user's Downloads\bhoolekisse also holds iron-pillar, jantar-mantar, modhera videos made earlier today (not logged above).
Upload try 2026-11-24 21:50 UK: channel has 8 uploads (from API list): 25 Nov 09:30 Lepakshi, 12:30 Sarangpur, 19:30 Brihadeeswarar; 26 Nov 12:30 Konark, 19:30 Rani ki Vav; 27 Nov 12:30 Iron Pillar (Studio, 20:51 UTC). Loktak target 27 Nov 19:30 IST: Zapier "throttled without retry", Windsor "YouTube rate-limited"; Chrome extension not connected (user on phone) so Studio route not tried. PENDING UPLOAD: Loktak (27 Nov 19:30 IST), Modhera, Jantar Mantar.
Plan (user, 2026-11-24 21:53 UK): when the upload limit resets, upload Loktak (27 Nov 19:30 IST), Modhera (28 Nov 12:30 IST), Jantar Mantar (28 Nov 19:30 IST). Modhera + Jantar files are on the user's PC (Downloads\bhoolekisse) — stage, push to videos/, then upload; metadata in projects/batch5/upload_sheet_3.md. Reminder set for 25 Nov 21:30 UK.
| 2026-11-25 | Lonar crater lake (meteor crater in basalt, 1 of 4; pink 2020 = haloarchaea) — recipe "night sky / space": starfield + neon headlines + pink-box karaoke, shockwave + meteor-streak transitions, Three.js crater/meteor/microbes, space SFX, music "space" 76 BPM; code-only visuals | planned 29 Nov 12:30 IST | — | videos/2026-11-26_lonar-crater-lake.mp4; 957 credits; voice -15.3 / music -36.8 / sfx -34.6; final -14.1 LUFS, peak -3.1 |
| 2026-11-25 | Magnetic Hill, Ladakh (gravity hill optical illusion) — recipe "kinetic pop": colour blocks + stripes + halftone, slam headlines, sticker tags, pop captions, whip-pan + shutter transitions, Three.js road/slope/car world tilt reveal, road SFX, music "pop" 104 BPM; code-only visuals | planned 29 Nov 19:30 IST | — | videos/2026-11-26_magnetic-hill-ladakh.mp4; 939 credits; voice -15.8 / music -37.3 / sfx -34.0; final -14.2 LUFS, peak -2.5 |
Uploads 2026-11-25 15:28-15:31 UK via Zapier (private + scheduled): Loktak cuJd18XLrgM 27 Nov 19:30 IST; Modhera 9I8MElCsV6s 28 Nov 12:30; Jantar Mantar QAx1kYO6r9E 28 Nov 19:30; Lonar SCBLkcsmEGg 29 Nov 12:30. Magnetic Hill PENDING (Zapier throttled, Windsor rate-limited) — planned 29 Nov 19:30, reminder 25 Nov 21:30 UK. Channel now 12 videos. Hampi made but not uploaded (user to decide).

- 2026-11-25 | Sarangpur part 2 (छड़ी) | videos/2026-11-25_sarangpur-chhadi.mp4 | credits 966 | PENDING UPLOAD — target 30 Nov 12:30 IST; 25 Nov 18:35 UK Zapier throttled + Windsor rate-limited (daily cap; 4 uploads done today 15:28-15:31 UK)

- 2026-11-25 | Vaibhav Suryavanshi 204(53) + childhood struggle + 4 List A records vs old international holders | videos/2026-11-25_vaibhav-records.mp4 | credits 1,199 | not uploaded yet (channel daily cap hit today)
Change 2026-11-25 20:22 UK: Konark d6PgDc0Nfbk moved from 26 Nov 12:30 IST to 30 Nov 19:30 IST (14:00Z). 26 Nov 12:30 IST slot freed for Vaibhav video (user uploads manually via Studio). API upload of Vaibhav throttled 20:20 UK.
Upload try 2026-11-25 21:31 UK (reminder): Magnetic Hill — Zapier "throttled", Windsor "rate-limited", Chrome not connected → stopped; Hampi not tried. Both still PENDING (Magnetic 29 Nov 19:30, Hampi 30 Nov 12:30 IST).
SLOT CLASH found: "25 November 2026" (doTh6-XQjUQ, Vaibhav Suryavanshi cricket video, uploaded 20:28 UTC 25 Nov, not by this session) is scheduled 26 Nov 07:00Z = 12:30 IST, same slot as Konark (d6PgDc0Nfbk). Asked the user what to do.

## Weekly analytics report — 2026-11-26 (run 09:49 UTC / 15:19 IST)
Source: Windsor youtube (account 117962, TRIAL — force_refresh not allowed). YouTube Analytics data in Windsor only reaches 23 Nov (PT), so avg viewed % / engaged views exist only for the first 2 videos; per-video numbers below are lifetime public counts (Data API). "Swiped away" is not offered by Windsor; proxy = 1 - engaged_views/views. Channel: 2 subs, 580 views, 6 public videos (7 more private/scheduled).
| video | id | slot (IST) | style | live h | views | views/h | likes | comments | avg viewed % | swiped (proxy) | subs |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sarangpur Hanuman — Shani stri roop "क्यों?" | ooIZZb4sKjo | 25 Nov 12:30 | Vox paper + user's photo cut-outs | 27 | 247 | 9.1 | 11 | 0 | n/a yet | n/a | n/a |
| Kailasa Ellora "पूरे पहाड़ को काटकर" | fycbSvUqJOI | 24 Nov 15:00 | 2.5D paper cut-out | 48 | 158 | 3.3 | 2 | 0 | 25.9% (1 view, 23 Nov) | 0% (n=1) | 0 |
| Brihadeeswarar 80-ton stone | A_U_GO0oKaU | 25 Nov 19:30 | Vox paper + blueprint | 20 | 99 | 5.0 | 2 | 0 | n/a yet | n/a | n/a |
| Lepakshi hanging pillar | sLzo4gw3LcQ | 25 Nov 09:30 | cinematic 3D | 30 | 66 | 2.2 | 0 | 0 | n/a yet | n/a | n/a |
| Vaibhav Suryavanshi 204(53) | doTh6-XQjUQ | 26 Nov 12:30 | records/struggle | 3 | 24 | ~8 (early) | 0 | 0 | n/a yet | n/a | n/a |
| Hasanamba "साल में 1 बार" | bZFW422j8Jw | 24 Nov 09:30 | old card/mascot style | 54 | 30 | 0.6 | 0 | 0 | 9.8% (13 views, 23 Nov) | ~85% | 0 |
Takeaways: best = Sarangpur (devotional "why" question + real-photo Vox paper, 73 s, 4.5% like rate); worst = Hasanamba (banned old style, 09:30 slot, ~85% swiped on day 1). 09:30 IST slot weakest (both 09:30 videos lowest views/h); 12:30 and 19:30 both fine. Zero comments on every video -> the "कमेंट में लिखिए" CTA is not landing. Baseline week — compare next week.
Next topic ideas (same formula: devotional/mystery + "क्यों/कैसे?" hook + real-photo Vox paper): Mehandipur Balaji (why no prasad taken home), Kal Bhairav Ujjain (why liquor offering), Karni Mata rats (why kaaba sacred), Shani Shingnapur (houses without doors), Khatu Shyam (Barbarik's head).
Change 2026-11-26 (~10:05 UTC, via Windsor update_video_details, verified via YouTube API): titles turned into क्यों/कैसे hooks on Iron Pillar, Loktak, Modhera, Jantar Mantar, Konark, Rani ki Vav, Hasanamba, Lepakshi, Kailasa; poll CTA added as first description line on those plus Lonar, Sarangpur, Brihadeeswarar (Vaibhav untouched). All publishAt schedules, tags, categories unchanged. No 09:30 IST uploads were scheduled, so nothing had to move. Rani ki Vav 8A7hqFWGK1E already shows PUBLIC (target was 26 Nov 19:30 IST).
| 2026-11-27 | Stambheshwar Mahadev, Kavi Kamboi (disappears twice a day; raaz = moon, +50 min/day, Gulf of Khambhat funnel ~12 m) — papercraft: user's Google Flow clip (forward/fast/reverse) + Three.js earth-moon + code explainers, navy-gold look, wave-wipe transitions, sea/conch SFX | 2026-11-29 19:30 IST (14:00Z) | VJtLyq4YuRo (Zapier, private+publishAt) | 1,329 credits; voice -15.1 / music -36.2 / sfx -24.8 LUFS; file videos/2026-11-27_stambheshwar-mahadev.mp4 |
Uploads 2026-11-27 13:27-13:28 UK via Zapier (private + publishAt, titles changed to क्यों/कैसे hooks + poll CTA first line): Magnetic Hill Gc6aNc7ATAY 30 Nov 12:30 IST; Sarangpur part 2 (छड़ी) f7toOHAxwww 1 Dec 12:30 IST; Hampi musical pillars 443yeZEYzbQ 1 Dec 19:30 IST. No more pending uploads except Pushkar + Bali Jatra (old banned mascot style, say 'आज' 24 Nov — do not upload unless user asks) and bali-jatra-3d-demo (test only).
| 2026-11-27 | Virupaksha, Hampi — inverted gopuram shadow (pinhole camera) — papercraft 3D (dio3d engine): gopuram band build, flip-upside-down hook, dark mandapa + stone-wall ray diagram, camera card; transitions flash/page/iris/tear; music A-minor pizz → marimba | planned 4 Dec 12:30 IST (07:00Z) | PENDING (Zapier throttled 27 Nov 15:37 UK, retry 28 Nov 13:45 UK) | 1,169 credits; voice -14.7 / music -37.0 LUFS; final -14.1 LUFS, TP -1.5; videos/2026-11-27_virupaksha-ulti-parchhai_FINAL.mp4 |
| 2026-11-27 | Kedarnath 2013 flood — Bhim Shila — papercraft 3D: houses swept by flood strip, rock rolls in on water, top-down paper map with splitting arrows; transitions wave(mud)/blinds/slide; somber drone music | planned 2 Dec 19:30 IST (14:00Z) | PENDING (throttled) | 1,210 credits; voice -14.5 / music -36.0; final -14.0 LUFS, TP -1.7; videos/2026-11-27_kedarnath-bhim-shila_FINAL.mp4 |
| 2026-11-27 | Shani Shingnapur — no doors, UCO lockless branch 2011, shila legend — papercraft 3D: house/bank build, saffron halftone, night-sky dream bubble, stamp "आज भी नहीं"; transitions slide/tear/blinds/iris; tabla-heavy music | planned 3 Dec 19:30 IST (14:00Z) | PENDING (throttled) | 1,151 credits; voice -15.0 / music -37.8; final -14.4 LUFS, TP -1.5; videos/2026-11-27_shani-shingnapur_FINAL.mp4 |
| 2026-11-27 | Karni Mata, Deshnok — 20,000 kabbas, silver rat, white rats, Laxman/Yama legend, rare gene — papercraft 3D: marble temple build, rat bowl + white rat glow, Rajasthani miniature frame, green-chalk DNA helix; transitions page/iris/wave(sand)/blinds; desert music | planned 3 Dec 12:30 IST (07:00Z) | PENDING (throttled) | 1,303 credits; voice -14.7 / music -36.9; final -14.3 LUFS, TP -1.7; videos/2026-11-27_karni-mata_FINAL.mp4 |
Note 2026-11-27: new reusable engine template3d/dio/ (dio3d.js generic sets/bands/over, page_tpl captions auto-split, prep_voice.py fine-align + coarse-tighten, mix.sh with alimiter level=0, splice.sh for partial re-render). Voices kept in audio_vault/2026-11-27_v{1..4}_*_voice_vikas.mp3.
Note 2026-11-27 16:05 UK: outro redone (tap-to-subscribe). For the pending 4 uploads use raw URLs at commit 9d1bb14a3c111a3c53da19aab0c2463d952323b3 (NOT 78345ef, that has the old outro).
Note 2026-11-27 17:00 UK: new crisp coded end card template/common/BhooleKisse_Endcard_v2.mp4 (3 s, scene.html source); old Final card retired (user: low quality/fika). Pending 4 uploads now use the commit below.
Decision 2026-11-27 17:05 UK (user): NO end card at the end of videos any more — the in-video outro already asks to subscribe twice. Finals = main video only. Pending 4 uploads use the commit below.
Note 2026-11-27 ~18:15 UK: 4 shorts fully re-rendered — objects stand on a real ground plane (no floating), paper thickness edges, contact shadows, gentle camera drift (2.5D). Upload from the commit below.

## 2026-11-27 — 3 non-religious viral topics (papercraft 2.5D, ChatGPT images, grounded sets, no end card) — PENDING UPLOAD
- Jatinga (Assam) bird "suicide" — recipe: foggy night village, grey fog-wave wipes, lantern glow, clock/compass explainers; transitions wave/iris/blinds/page/flash; music cfg 'j'. videos/2026-11-27_jatinga-pakshi-raaz_FINAL.mp4 (71.5 s)
- Roopkund skeleton lake — recipe: icy Himalaya + snow, hail storm shake, teal DNA lab, 38-dot grid (23/14), cream timeline; transitions flash/blinds/slide/iris/page/tear; music cfg 'r'. videos/2026-11-27_roopkund-kankal-jheel_FINAL.mp4 (68.7 s)
- Solapur Boramani labyrinth — recipe: golden-hour savanna, flat-lying labyrinth on ground, ring counter, coin flip + India–Crete arc, sea + ship, trade exchange, Deccan route map with cart; transitions page/wave/slide/iris/blinds/tear; music cfg 'l'. videos/2026-11-27_solapur-bhoolbhulaiya_FINAL.mp4 (72.9 s)
- Planned slots (re-check first): 4 Dec 14:00Z, 5 Dec 07:00Z, 5 Dec 14:00Z (after the 4 temple videos 2–4 Dec).

## Uploads 2026-11-28 (new rule: odd-minute slots in IST peaks)
| Video | ID | publish_at (UTC) | IST |
|---|---|---|---|
| Khatu Shyam – हारे का सहारा (9:34, 16:9) | PvEn-e6-Lp8 | public (user published 28 Nov) | — |
| Stambheshwar Mahadev | VJtLyq4YuRo | 2026-11-29T14:13Z | 19:43 |
| Magnetic Hill | Gc6aNc7ATAY | 2026-11-30T07:07Z | 12:37 |
| Sarangpur Hanuman | f7toOHAxwww | 2026-12-01T07:04Z | 12:34 |
| Hampi musical pillars | 443yeZEYzbQ | 2026-12-01T14:17Z | 19:47 |
| Ramappa floating bricks | DuXthyd8XWg | 2026-12-02T07:09Z | 12:39 |
| Kedarnath Bhim Shila | rtv2phJsqbQ | 2026-12-02T14:11Z | 19:41 |
| Karni Mata | Wo5hvuwYAKM | 2026-12-03T07:06Z | 12:36 |
| Shani Shingnapur | eViAGNLjS_M | 2026-12-03T14:14Z | 19:44 |
| Virupaksha ulti parchhai | Y-kCywXg5Pg | 2026-12-04T07:08Z | 12:38 |
| Jatinga bird mystery | xAQFruQfVgQ | 2026-12-04T14:12Z | 19:42 |
| Roopkund skeleton lake | 2LwQeEeE1sg | 2026-12-05T07:05Z | 12:35 |
| Solapur labyrinth | 10ijhMPAN3I | 2026-12-05T14:16Z | 19:46 |
All set containsSyntheticMedia=true, made for kids = No. All 13 pending videos now uploaded (Roopkund/Solapur on 29 Nov 05:24Z) — 29 Nov 14:07Z retry reminder has nothing left to do.
| Dakshineswar train — 11,000V tar (cinematic night 3D, Blender; electric SFX pack) | n4VA_tTPG7A | published now 2026-11-30T06:37Z (user asked) | 12:07 |
- 2026-11-30 | Krishna's Butter Ball, Mahabalipuram (250 t on slope, 7 elephants 1908, CG + friction + erosion) — recipe 'sunset granite papercraft', ALL ART IN CODE (no images) incl. original papercraft Bal Krishna (pops at "कृष्ण की माखन गेंद" + outro); hook-first edit per retention (frame0 built, 3 shocks before place name, 59 s); sepia 1908 flashback, notebook-graph explainer, erosion time-lapse; transitions flash/cut/iris/page/tear/slide/blinds/flash | videos/2026-11-30_krishna-butter-ball_FINAL.mp4 | credits 731 | aDQ5nEwhqpc | 2026-12-06T07:07Z (12:37 IST) | Zapier upload (Windsor rate-limited), containsSyntheticMedia=true
- 2026-11-30 | Kaal Bhairav, Kotwal of Kashi — recipe "Kashi night diya-glow" (indigo night, miniature-painting legend panel, map journey); characters Bhairav+dog, Brahma (5 heads, 5th as golden light, no gore), Shiva; all art in code | videos/2026-11-30_bhairav_FINAL.mp4 | credits 809 | PENDING UPLOAD
- 2026-11-30 | Hornbill mother seals herself in (Hornbill Festival 1-10 Dec) — recipe "rainforest papercraft" (tree cut-away, kraft notebook explainer); characters mother/father hornbill, chick, snake, Naga dancer | videos/2026-11-30_hornbill_FINAL.mp4 | credits 808 | PENDING UPLOAD
- 2026-11-30 | Kumbhalgarh, India's Great Wall (fell once — water shortage) — recipe "Rajasthan golden-hour" (parchment map, 13 peaks/7 gates, bar chart); characters Rana Kumbha, Maharana Pratap, neutral soldiers, 8 horses | videos/2026-11-30_kumbhal_FINAL.mp4 | credits 783 | PENDING UPLOAD
- 2026-11-30 | Meghalaya living root bridges — recipe "monsoon misty valley" (growth time-lapse, wood-vs-roots split, double decker); characters Khasi grandfather + grandson | videos/2026-11-30_rootbridge_FINAL.mp4 | credits 797 | PENDING UPLOAD


## 2026-11-30 uploads (after big-frame fix review)
- Kaal Bhairav: kOCdREfOosA, scheduled 6 Dec 19:43 IST
- Hornbill: IvQbXtjgnnw, scheduled 7 Dec 12:37 IST
- Kumbhalgarh: YNZkygEvxo8, scheduled 7 Dec 19:47 IST
- Root Bridges: zSJPZ40mXsA, scheduled 8 Dec 12:33 IST (uploaded 1 Dec 19:36 UTC via Windsor after Zapier throttle)

## 2026-12-01 — 5 videos (all art in code, papercraft/2.5D, no images) — PENDING UPLOAD (user approved all 5 in chat)
- 2026-12-01 | Sonyachi Jejuri — Khandoba bhandara (Champa Shashti 15 Dec) — recipe "turmeric kinetic pop" (saffron stripes, haldi bursts, Maharashtra folk-line legend panel, six-day calendar, sun→gold); chars Khandoba on white horse + Mhalsa + dog, Mani & Malla (no gore), sages, Shiva, devotees; music cfg 'jj' (dhol + shehnai-like); transitions flash/wave/slide/tear/iris/blinds | videos/2026-12-01_jejuri-sonyachi_FINAL.mp4 (66.2 s) | credits 808 | PENDING UPLOAD
- 2026-12-01 | Amur falcon "Apapang" (5,400 km in 5 d 15 h, termites = fuel) — recipe "satellite tracker night ocean" (teal moon sea, radar map, km counter, Manipur dusk set, termite swarm, fat-fuel gauge); chars Apapang (tag), other falcons, kid + elder; music cfg 'fa' (flute-like); transitions flash/iris/wave/slide/blinds/page | videos/2026-12-01_amur-falcon-apapang_FINAL.mp4 (72.3 s) | credits 919 | PENDING UPLOAD
- 2026-12-01 | Similipal black tigers (Taqpep, 395 outside none, 1 in 3) — recipe "camera-trap night vision" (green trap tint + timestamp, globe pins, 395-dot DNA grid, helix with flipped base, live stripe-widening, island map); chars black tiger, tigress + cubs, scientist, forest guard; music cfg 'tg' (low pizz pulse) | videos/2026-12-01_similipal-black-tiger_FINAL.mp4 (62.9 s) | credits 815 | PENDING UPLOAD
- 2026-12-01 | Assam (Dima Hasao) stone jars (~797, >3 m, 1929 bones, Laos/Indonesia) — recipe "foggy ridge expedition" (fog layers, torch beam, height ruler, sepia 1929 photo, story-fire panel, SE-Asia map with boat); chars archaeologist, two 1929 officers (generic), Zeme Naga elder, legendary jar-makers; music cfg 'ja' (log drum, deep) | videos/2026-12-01_assam-stone-jars_FINAL.mp4 (63.2 s) | credits 780 | PENDING UPLOAD
- 2026-12-01 | Rann of Kutch white desert (sea in monsoon, salt crust, ancient sea arm, Flamingo City; Rann Utsav) — recipe "white salt + full moon" (hex salt crust, flood overlay, rain, salt crystal, evaporation cross-section, map morph, flamingo nests); chars camel + rider, salt farmer, folk musician, flamingos; music cfg 'rn' (bell-like) | videos/2026-12-01_rann-of-kutch_FINAL.mp4 (65.8 s) | credits 809 | PENDING UPLOAD
Credits used today 4,131 (49,412/121,051 used) → 71,639 left. Note: all 5 run 63-72 s (scripts were long; next scripts should target ~110 words so total incl. CTA clips stays ~45-55 s).
Engine additions: template3d/dio/audio2.py (new lead instruments + cfgs jj/fa/tg/ja/rn), levelsec.py (per-section voice leveling, ALL=1), splice_cta.py <Q> <K>, render2.py (F0/F1 ranges), prender.sh (2 parallel halves).

## 2026-12-01 uploads (Zapier, private + publishAt, category 27, not made for kids, hi, containsSyntheticMedia=true set via videos PUT)
| Video | ID | publish_at (UTC) | IST |
|---|---|---|---|
| Jejuri Khandoba bhandara | douHkPGWx5Y | 2026-12-08T14:13Z | 8 Dec 19:43 |
| Rann of Kutch | 7iyR2GDGscQ | 2026-12-09T07:07Z | 9 Dec 12:37 |
| Amur Falcon Apapang | dYRuaRWvF44 | 2026-12-09T14:11Z | 9 Dec 19:41 |
| Similipal Black Tiger | jq612R35uS0 | 2026-12-10T07:09Z | 10 Dec 12:39 |
| Assam Stone Jars | JjRCsdKnVCI | 2026-12-10T14:17Z | 10 Dec 19:47 |
Root Bridges uploaded later on 1 Dec via Windsor: zSJPZ40mXsA (8 Dec 12:33 IST).

## 2026-12-01 (extra) — Deepfake explainer (user request, replaces declined celebrity topic)
- File: videos/2026-12-01_deepfake_FINAL.mp4 (63.0 s) · recipe: paper phone-screen + glitch · new adult character lib template3d/dio/chars2.js (user: "kids cartoon na lage")
- Voice 773 credits · static-gain mix (mix_lin.sh) to avoid loudnorm ramp at start
- Not uploaded yet (upload only on request)

## Weekly analytics report — 2026-12-01 (run 19:45 UTC / 2 Dec 01:15 IST)
Source: Windsor youtube (account 117962, trial = last 30 days only). YouTube Analytics (avg viewed %, engaged views, subs) only reaches 28 Nov in Windsor, so those columns cover 24–28 Nov; views/likes/comments = lifetime public counts now. "Swiped away" not offered → proxy = 1 − engaged_views/views. Channel: 10 subs (last week 2), 1,657 views (last week 580), 19 public videos.
| video | id | slot (IST) | style | len s | views | views/h | likes | cmts | avg viewed % | swiped (proxy) | subs |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Dakshineswar train 11,000V "घायल क्यों नहीं?" | n4VA_tTPG7A | 30 Nov 12:07 | cinematic night 3D (Blender) | 72 | 487 | 13.1 | 8 | 0 | n/a (after 28 Nov) | n/a | n/a |
| Brihadeeswarar 80-ton stone | A_U_GO0oKaU | 25 Nov 19:30 | Vox paper + blueprint | 80 | 300 | 2.0 | 7 | 0 | 49.1% (40.5 s) | 62% | 0 |
| Sarangpur Shani stri roop "क्यों?" | ooIZZb4sKjo | 25 Nov 12:30 | Vox paper + user photos | 73 | 258 | 1.6 | 11 | 0 | 45.4% (35.4 s) | 76% | 1 |
| Kailasa Ellora | fycbSvUqJOI | 24 Nov 15:00 | 2.5D paper cut-out | 48 | 164 | 0.9 | 2 | 0 | 32.5% | 80% | 0 |
| Magnetic Hill | Gc6aNc7ATAY | 30 Nov 12:37 | kinetic pop, code-only | 62 | 129 | 3.5 | 3 | 0 | n/a | n/a | n/a |
| Stambheshwar Mahadev | VJtLyq4YuRo | 29 Nov 19:43 | papercraft + Flow clip | 90 | 105 | 2.0 | 6 | 0 | n/a | n/a | n/a |
| Lepakshi pillar | sLzo4gw3LcQ | 25 Nov 09:30 | cinematic 3D | 44 | 71 | 0.4 | 1 | 0 | 44.5% | 83% | 0 |
| Sarangpur part 2 छड़ी | f7toOHAxwww | 1 Dec 12:34 | Vox paper + photos | 63 | 58 (13 h) | 4.6 | 6 | 0 | n/a | n/a | n/a |
| Lonar crater | SCBLkcsmEGg | 29 Nov 12:30 | night sky, code-only | 63 | 47 | 0.8 | 1 | 0 | 27.9% (n=3) | n/a | 0 |
| Hasanamba | bZFW422j8Jw | 24 Nov 09:30 | old mascot style | 48 | 32 | 0.2 | 0 | 0 | 37.6% | 63% | 0 |
| Vaibhav 204(53) | doTh6-XQjUQ | 26 Nov 12:30 | records | 78 | 28 | 0.2 | 1 | 0 | 32.4% | 61% | 0 |
| Hampi SaReGaMa pillars | 443yeZEYzbQ | 1 Dec 19:47 | Vox paper + synth notes | 55 | 21 (5 h) | 3.9 | 3 | 2 | n/a | n/a | n/a |
| Modhera | 9I8MElCsV6s | 28 Nov 12:30 | Vox paper | 63 | 17 | 0.2 | 1 | 0 | 57.6% | 50% | 0 |
| Rani ki Vav | 8A7hqFWGK1E | 26 Nov 19:30 | Vox paper + ChatGPT imgs | 57 | 15 | 0.1 | 0 | 0 | 28.2% | 67% | 0 |
| Iron Pillar | 0QILlQ3ZdE0 | 27 Nov 12:30 | Vox paper | 56 | 10 | 0.1 | 0 | 0 | 75.0% | 60% | 0 |
| Loktak | cuJd18XLrgM | 27 Nov 19:30 | misty lake, code + photo | 74 | 7 | 0.1 | 1 | 0 | 77.0% (n=6) | 33% | 1 |
| Jantar Mantar | QAx1kYO6r9E | 28 Nov 19:30 | Vox paper | 53 | 5 | 0.1 | 0 | 0 | 35.3% | 50% | 0 |
| Khatu Shyam (long 9:35) | PvEn-e6-Lp8 | 28 Nov | long-form | 575 | 4 | 0.0 | 0 | 1 | 36.1% | — | 0 |
| Konark wheel | d6PgDc0Nfbk | 30 Nov 19:30 | Vox paper + ChatGPT imgs | 63 | 3 | 0.1 | 0 | 0 | n/a | n/a | n/a |
Takeaways: best = Dakshineswar (real viral incident + "क्यों नहीं?" danger hook + cinematic 3D; 13 views/h, 6x anything else). Devotional Hanuman series strong (Sarangpur part 2: 4.6 views/h, 10% like rate). Worst = heritage-science explainers with ₹-note / "कैसे बताता है" hooks (Konark 3, Jantar 5, Loktak 7, Iron Pillar 10, Rani ki Vav 15) — YouTube stopped testing them after the first swipes. No video reached 80% viewed; swipe proxy 50–83% (target <30%). Best avg view duration only 35–40 s while videos run 63–90 s. Slot: 12:30 vs 19:30 no clear winner (topic matters far more); 09:30 stays dropped. Comments: first ones arrived (Hampi 2, Khatu 1) — poll CTA starting to work. vs last week: subs 2→10, views 580→1,657.
Recommendations: (1) Hook in 0–2 s = the shocking visual + stake question (danger/miracle), no "क्या आपको पता है" preamble before it. (2) Length 45–50 s (~100 words), cut the kissa middle, faster cuts every 1.5–2 s. (3) Topic mix: devotional miracle/"क्यों" + real-incident/news-viral; pause pure monument-science explainers. Style: cinematic 3D or real-photo Vox paper; avoid ChatGPT-image Vox. Titles: "X हुआ, फिर भी Y क्यों?" contradiction format.
Next topic ideas: Mehandipur Balaji (prasad ghar kyun nahi le jaate?), Hanuman Dhara Chitrakoot (pahaad se paani seedha Hanuman ji par kyun girta hai?), Salasar Balaji (Hanuman ji ki daadhi-moonchh kyun?), train ke last dabbe par X kyun hota hai?, Pamban bridge (pul beech se upar kyun uthta hai?).

## 2026-12-02 — voices only (user OK in chat: all 5, NEW story-specific CTA in all 5, no saved CTA clips)
Credits: 890 + 866 + 980 + 954 + 957 = 4,647 (54,832/121,051 used) -> 66,219 left. Raw mp3s in audio_vault/2026-12-02_*; tightened (prep_voice, atempo 1.07) + per-line leveled (new template3d/dio/levellines.py, question line -2 LU) in projects/2026-12-02_voices/<id>/ (cues.json, *_voice_preview.mp3; voice_tight.wav (leveled, ready for build) committed too).
| id | tight len | place name at | question at |
|---|---|---|---|
| s1_salasar | 52.7 s | 10.8 s | 15.8 s |
| s2_red-rain | 51.7 s | 11.1 s | 16.4 s |
| s3_pamban | 58.6 s | 15.2 s | 21.8 s |
| s4_olive-ridley | 56.3 s | 13.5 s | 19.6 s |
| s5_datta | 58.0 s | 14.2 s | 19.1 s |
Videos not built yet (waiting for user OK). Scripts: projects/daily/2026-12-02/*_full.txt

## 2026-12-02 — 5 videos BUILT (user: "Sare video banado 5") — all art in code, story-specific CTA voice (no saved clips), NOT uploaded
- 2026-12-02 | Salasar Balaji — दाढ़ी-मूँछ (Mohandas ji darshan, 1754 Asota plough, churma bhog) — recipe "Thar dawn sand-kraft" (dunes, rangoli-dot border, sand-blow + diya-flare transitions, plough-team field scenes, vision circle); chars Hanuman ji (Salasar form), Sant Mohandas ji, Asota farmer + bullock + plough, farmer's wife with churma; music cfg 'sl' (harmonium-like) | videos/2026-12-02_salasar_FINAL.mp4 (53.6 s) | credits 890 | NOT UPLOADED
- 2026-12-02 | Kerala red rain 2001 (2 months, alien claim crossed out, Trentepohlia spores, ~50 t) — recipe "monsoon microscope" (grey monsoon, red paper rain, calendar flip, UFO claim, Kerala map pins, lens-iris zoom, crust time-lapse, spore->cloud->rain, 50-t scale; drip/lens transitions); chars village woman + umbrella, schoolboy with bowl, scientist, spore buddies; music 'rr' | videos/2026-12-02_red-rain_FINAL.mp4 (52.6 s) | credits 866 | NOT UPLOADED
- 2026-12-02 | New Pamban bridge (72.5 m span lifts 17 m, 1914 first sea bridge, 315 t counterweights = lift) — recipe "turquoise sea engineering cutaway" (2D coded bridge with live lift, ruler, sepia 1914 flashback, cut-away towers, lift-cabin inset; whip + lift-wipe); chars fisherman in boat, operator (helmet), train, ship; music 'pb' (marimba) | videos/2026-12-02_pamban_FINAL.mp4 (59.5 s) | credits 980 | NOT UPLOADED
- 2026-12-02 | Olive Ridley Rushikulya (6.82 lakh record, natal homing, magnetic signature, Nov–May fishing ban) — recipe "coral-pink dawn beach + magnetic lines" (crowd crawl, counter + nest cut-away, ocean life-loop, Odisha map, globe field lines, beach fingerprint cards; compass-spin + wave); chars mother turtle, hatchlings, forest guard, fisherman; music 'or' (santoor-like) | videos/2026-12-02_olive-ridley_FINAL.mp4 (57.2 s) | credits 954 | NOT UPLOADED
- 2026-12-02 | Dattatreya janma katha (Datta Jayanti 23 Dec) — recipe "pastel cradle lullaby + paithani border" (pastel ashram, magenta-gold border, cradles, sadhu->baby morph, 3D ashram pop-up; lotus-bloom + page-turn); chars Anasuya, Atri, Brahma/Vishnu/Shiva + sadhu + baby forms, Saraswati/Lakshmi/Parvati, Dattatreya + cow + dogs; music 'dt' (flute-like) | videos/2026-12-02_datta_FINAL.mp4 (58.9 s) | credits 957 | NOT UPLOADED (best publish before 23 Dec)
QA (all 5, final files): -14.3/-14.4 LUFS, TP -1.4…-1.5 dB, ducked music 21–24 LU under voice, voice line spread ≤1.3 LU (question line −2 LU on purpose), caption onset mean 0.03–0.05 s, no silence >1.2 s, >6 kHz −39…−40 dB, 1080x1920 30 fps. Big-frame review at 1 fps on every final: fixed before render — field figures too small/over captions, murti hidden behind ox, scientist face covered by lens + chip, card bridge off-centre, lift inset in YouTube UI zone, hatchlings/loop turtle floating in sky (→ ocean bg), Datta figures too small, outro date chip (moved off captions, re-rendered tail).
Engine additions: template3d/dio/levellines.py (per-line voice leveling), qa_lines.py, bld_v.sh; page_tpl outroCTA accepts t1/t2/f1/f2/ch; audio2 cfgs sl/rr/pb/or/dt + leads harm/santoor.

## 2026-12-02 uploads (Zapier, private + publishAt, category 27, not made for kids, hi, custom thumbnail set on upload, containsSyntheticMedia=true via videos PUT)
| Video | ID | publish_at (UTC) | IST | thumbnail |
|---|---|---|---|---|
| Salasar Balaji दाढ़ी-मूँछ | lgfYQFeSNeA | 2026-12-11T07:05Z | 11 Dec 12:35 | thumbs/2026-12-02_salasar.jpg |
| Kerala red rain | P_x-cB5su7M | 2026-12-11T14:15Z | 11 Dec 19:45 | thumbs/2026-12-02_red-rain.jpg |
| Pamban bridge | ogrrHjpxjDk | 2026-12-12T07:11Z | 12 Dec 12:41 | thumbs/2026-12-02_pamban.jpg |
| Olive Ridley | izmR0TMY0Yo | 2026-12-12T14:19Z | 12 Dec 19:49 | thumbs/2026-12-02_olive-ridley.jpg |
| Datta Jayanti katha | 4tqjeAlrjO8 | 2026-12-13T07:13Z | 13 Dec 12:43 | thumbs/2026-12-02_datta.jpg |
Thumbnails: made with template3d/dio/thumb_scene.py (scene frame without captions + 2-line Baloo headline). Zapier upload_video 'thumbnail' param (raw GitHub URL) set them in the same call (thumbnailSetResponse). Next free slot: 13 Dec ~19:45 IST.

## RULE (user, 2 Dec 2026): story-specific CTA in every script
From now on every daily script carries its own new mid CTA, "पता था/सुना था?" line and end subscribe line from the start, generated in the same TTS take; the saved clips in audio_vault/cta are no longer used. Credit estimates always include the CTA lines. Step B: prep_voice.py -> levellines.py (no splice), qa_lines.py for per-line loudness.
- 2026-12-02 | Banke Bihari ke saamne parda kyon (Vrindavan, Bihar Panchami 14 Dec) | voice: Kanika (female, Rich Mythological Narrator), 793 credits | video done 52.0s, not uploaded yet
- 2026-12-02 | Banke Bihari Instagram Reel scheduled via Buffer (post 6b1027180601ddd966fe8706, IG edit with blue follow pills, AI label on) for 13 Dec 19:45 IST (14:15 UTC). YouTube upload via Zapier FAILED 3x: "throttled without retry" (nothing was created; checked with search forMine). Still pending, same slot 13 Dec 14:15 UTC.

## Weekly analytics report — 2026-12-03 (run 09:50 UTC / 15:20 IST)
Source: Windsor youtube (account 117962, trial = last 30 days). YouTube Analytics (avg viewed %, engaged views, subs) only reaches 30 Nov in Windsor → those columns = 24–30 Nov; "views" column = lifetime public count now. "Swiped away" not offered by Windsor → proxy = 1 − engaged_views/views. Channel: 10 subs (1 Dec: 10, 26 Nov: 2), 1,860 views (1 Dec: 1,657), 22 public videos. Daily views (Analytics): 26 Nov 205 · 27 Nov 54 · 28 Nov 34 · 29 Nov 120 · 30 Nov 602.
| video | id | slot (IST) | style | len s | views | views/h | likes | avg viewed % | swiped (proxy) | subs |
|---|---|---|---|---|---|---|---|---|---|---|
| Dakshineswar 11,000V "घायल क्यों नहीं?" | n4VA_tTPG7A | 30 Nov 12:07 | cinematic night 3D (Blender) | 72 | 494 | 6.6 | 8 | 41.7% (30 s) | 30% | 2 |
| Brihadeeswarar 80-ton | A_U_GO0oKaU | 25 Nov 19:30 | Vox paper + blueprint | 80 | 300 | 1.6 | 7 | 49.1% | 62% | 0 |
| Sarangpur Shani stri roop | ooIZZb4sKjo | 25 Nov 12:30 | Vox paper + photos | 73 | 258 | 1.3 | 11 | 45.4% | 76% | 1 |
| Magnetic Hill | Gc6aNc7ATAY | 30 Nov 12:37 | kinetic pop, code-only | 62 | 146 | 2.0 | 3 | 43.3% | 41% | 0 |
| Stambheshwar Mahadev | VJtLyq4YuRo | 29 Nov 19:43 | papercraft + Flow clip | 90 | 105 | 1.2 | 6 | 44.7% (40 s) | 30% | 3 |
| Sarangpur part 2 छड़ी | f7toOHAxwww | 1 Dec 12:34 | Vox paper + photos | 63 | 95 | 1.9 | – | n/a (after 30 Nov) | n/a | n/a |
| Lonar crater | SCBLkcsmEGg | 29 Nov 12:30 | night sky, code-only | 63 | 47 | 0.5 | 1 | 45.3% | 43% | 0 |
| Hampi SaReGaMa | 443yeZEYzbQ | 1 Dec 19:47 | Vox paper | 55 | 29 | 0.7 | – | n/a | n/a | n/a |
| Kedarnath Bhim Shila | rtv2phJsqbQ | 2 Dec 19:41 | papercraft 3D (dio) | 79 | 19 | 1.0 | – | n/a | n/a | n/a |
| Modhera | 9I8MElCsV6s | 28 Nov 12:30 | Vox paper | 63 | 18 | 0.2 | 1 | 61.6% | 53% | 0 |
| Ramappa floating bricks | DuXthyd8XWg | 2 Dec 12:39 | papercraft 3D (dio) | 78 | 15 | 0.6 | – | n/a | n/a | n/a |
| Rani ki Vav | 8A7hqFWGK1E | 26 Nov 19:30 | Vox + ChatGPT imgs | 57 | 15 | 0.1 | 0 | 28.2% | 67% | 0 |
| Iron Pillar | 0QILlQ3ZdE0 | 27 Nov 12:30 | Vox paper | 56 | 10 | 0.1 | 0 | 75.0% | 60% | 0 |
| Loktak | cuJd18XLrgM | 27 Nov 19:30 | misty lake | 74 | 7 | 0.1 | 1 | 80.0% (n=7) | 29% | 1 |
| Jantar Mantar | QAx1kYO6r9E | 28 Nov 19:30 | Vox paper | 53 | 5 | 0.1 | 0 | 77.9% (n=5) | 40% | 0 |
| Karni Mata | Wo5hvuwYAKM | 3 Dec 12:36 | papercraft 3D (dio) | 83 | 5 (3 h) | – | – | n/a | n/a | n/a |
| Konark wheel | d6PgDc0Nfbk | 30 Nov 19:30 | Vox + ChatGPT imgs | 63 | 3 | 0.04 | 0 | 36.0% | 50% | 0 |
(older: Kailasa 164 / 32% / 80%, Lepakshi 71 / 45% / 83%, Hasanamba 32 / 31% / 72%, Vaibhav 28 / 32% / 61%, Khatu Shyam long 4 views.)
Takeaways: best = Dakshineswar again (real danger incident + "फिर भी क्यों?" + cinematic 3D), but it plateaued (487→494 since 1 Dec) — normal Shorts test end. Hook-first edit is working: swipe proxy on 29–30 Nov uploads 30–43% vs 60–83% on 24–26 Nov uploads (target <30% nearly hit). Problem now = middle: avg view duration stuck at 26–40 s whatever the length, so 62–90 s videos sit at 41–45% viewed (target 80%); only ≤56 s ones with tiny samples cross 75%. Worst = monument-science "कैसे बताता है/तैरती हैं" (Konark 3, Rani ki Vav 15, Ramappa 15 in 27 h). Devotional miracle keeps steady (Sarangpur 2: 1.9 views/h, Stambheshwar 3 subs = best sub converter). Slot: top 3 by views/h all at ~12:30–12:40 (Dakshineswar, Magnetic Hill, Sarangpur 2); 19:30–19:47 ones 0.7–1.2 views/h — slight edge to 12:30, topic still matters more. Comments still ~0. vs 1 Dec report: subs 10→10, views +203 in 2 days; daily views 30 Nov 602 = best day so far.
Recommendations: (1) Hard cap 45–48 s (~95 words): raaz reveal by 25–30 s, cut the kissa middle; the 2 Dec builds were still 52–59 s and the dio ones 78–83 s. (2) Topic: 60% real danger/incident "X हुआ, फिर भी Y क्यों?" with a physics/science reveal (Dakshineswar formula), 40% devotional miracle "क्यों"; pause pure monument-engineering explainers. (3) Style: cinematic 3D / real-footage feel for incident topics, papercraft only for devotional; cut every 1.5–2 s; put the strongest video at 12:3x. Pin a haan/naa comment on every upload (poll in description alone not getting comments).
Next topic ideas: हवाई जहाज़ पर बिजली गिरती है, फिर भी यात्री सुरक्षित क्यों? (Faraday cage, Dakshineswar formula) · 2004 सुनामी में अंडमान की ओंगे जनजाति सब कैसे बच गई? · बिजली महादेव (कुल्लू): हर 12 साल बिजली शिवलिंग तोड़ती है, फिर भी वो जुड़ कैसे जाता है? · जगन्नाथ पुरी का झंडा हवा की उल्टी दिशा में क्यों लहराता है? · ट्रेन की पटरी पर पत्थर (गिट्टी) क्यों बिछाए जाते हैं — हटा दें तो क्या होगा?
- 2026-12-05 | Onge 2004 tsunami (Little Andaman, all 96 survived via elders' oral story) — FIRST video on the new Scriptwriting Guide (story-first opening, one CTA) + NEW voice Viraj Suspense (K24eC7JpUgk8zMtQYrpV) + NEW recipe "Google Flow Veo clips (user-made, 5×Lite) + glowing 2D documentary map + 2D science cutaway" (wave wipe, zoom-dissolve, flash, ember dip, warm legend grade, light leak) | videos/2026-12-05_onge-tsunami_FINAL.mp4 (45.6 s) | credits 678 (voice) | YouTube kmVeCFTVCao (Zapier, private + publishAt 2026-12-14T07:07Z = 14 Dec 12:37 IST, cat 27, not for kids, hi, containsSyntheticMedia=true) · Instagram Reel via Buffer post 6b151de96f7991d6c528d9f5 (IG edit with blue follow pill, AI label on) same time. Pinned comment to add by hand: "क्या आपको ये किस्सा पहले से पता था? हाँ / ना 👇". A code-only Three.js 3D version was rejected by the user as low quality.
Next free YouTube slot: 14 Dec ~19:45 IST (Banke Bihari still pending for 13 Dec 19:45 IST).
- 2026-12-06 | Dalahi Kund, Bokaro (clap → water "boils" at a few spots; Dalahi Gosai legend + meteorite version; unproven dissolved-gas theory said honestly) — user's own topic (Gemini draft, fact-checked) — recipe "red-earth sal forest + visible sound ripples + soda fizz" (laterite ground, sal trees, white shrine + saffron flag, clap shock-rings, boiling spots, ripple-iris + bubble-rise + page + flash transitions, sepia legend frame, night meteor, ground cut-away, soda-bottle inset); chars boy visitor, woman visitor, Sant Dalahi Gosai, geologist; music cfg 'dk' (bell lead) + new SFX clap/bubble/fizz; CTA v3 (hold line mid, "अगला वीडियो भी आने वाला है" + subscribe at end) | voice Viraj K24eC7JpUgk8zMtQYrpV (user: no Vikas), 996 credits | videos/2026-12-06_dalahi_FINAL.mp4 (59.9 s, v3: animated clapping + full-screen swipe-zone re-edit) | YouTube AnqYqN3lLHA (Zapier, private + publishAt 2026-12-14T14:17Z = 14 Dec 19:47 IST, cat 27, not for kids, hi, containsSyntheticMedia=true, thumb thumbs/2026-12-06_dalahi.jpg) · Instagram Reel via Buffer post 6b15457c8f3fff7d72e7aa33 (IG edit videos/2026-12-06_dalahi_IG.mp4 57.4 s: blue follow pill, voice ends before the subscribe line, AI label on) same time. Buffer free plan: no first comment.
Next free YouTube slot: 15 Dec ~12:35 IST (13 Dec 19:45 IST still reserved for pending Banke Bihari).

## 2026-12-06 — 10 videos approved by user (Viraj voice, strong hooks + CTA v3) — BLOCKED
Scripts (~95–108 body words, teaser chain in upload order): projects/daily/2026-12-06/v10/01_srirangam … 10_dugong. Planned slots: 15 Dec 12:3x Srirangam · 15 Dec 19:4x Yeti · 16 Dec Khichan / Blind fish · 17 Dec Bijli Mahadev / Rail ballast · 18 Dec Hanuman Dhara / Frog · 19 Dec Chidambaram / Dugong (Geminids + Vivah Panchami dropped: all slots up to 14 Dec are full).
All 10 voice generations FAILED on 6 Dec ~11:35 UTC: ElevenLabs "Your subscription has a failed or incomplete payment" (account status past_due). No credits charged (character_count still 57,299). Do not retry until the user has paid the invoice; then generate each once.

## 2026-12-07 — 5 new scripts (research only, nothing generated)
projects/daily/2026-12-07_scripts.md: VVIP Bodhi tree Salamatpur · Bhakra-Nangal free train · Mangalajodi poachers→protectors · Kongthong whistling village · Kharmas (donkeys in Surya's chariot + perihelion). Estimates 1,047 + 1,059 + 1,022 + 1,005 + 995 = 5,128. ElevenLabs still past_due (credits left 63,752). Waiting for user OK.

## 2026-12-08 — 5 new scripts (research only, nothing generated)
projects/daily/2026-12-08_scripts.md: Sumatran orangutans in Odisha · Gita Jayanti "18" (akshauhini digit sum) · Ratneshwar Mahadev 9° lean · Wootz steel / Damascus nanotubes · Saanp-seedhi = Gyan Chaupar. Estimates 1,085 + 1,104 + 989 + 1,098 + 1,046 = 5,322. ElevenLabs still past_due (credits left 63,752). Waiting for user OK.

## 2026-12-09 — 5 new scripts (research only, nothing generated)
projects/daily/2026-12-09_scripts.md: Dhanu Jatra Kansa raj (24 Dec–3 Jan) · Tiger U93563 ~1,000 km to Debrigarh · Jwalamukhi 9 flames (natural gas) · Kuldhara "overnight" myth vs records · Kashmir kangri (Chillai Kalan). Estimates 1,056 + 1,032 + 1,015 + 1,022 + 1,022 = 5,147. ElevenLabs still past_due (credits left 63,752). Analytics: Krishna Butter Ball 509 views/7 d; retention cliff 45%→21% at the old mid-CTA "पहली बार आए हैं…" → hint before CTA, CTA ≤ ~10 words. Waiting for user OK.
- 2026-12-09 (v2, user rejected the first 9 Dec batch): analytics deep-dive (89% views from Shorts feed; winners = impossible number + deity/legend or real danger + "फिर भी क्यों नहीं"; hook relative retention 0.17–0.20; mid CTA cliff) → 5 new ~45 s scripts, no mid CTA: Nishkalank Mahadev · Dhanushkodi 1964 · birds on 25 kV wire · Lete Hanuman Prayagraj · Bhimkund. Estimates 741 + 699 + 722 + 784 + 743 = 3,689. projects/daily/2026-12-09_analytics_v2_scripts.md. Nothing generated (ElevenLabs past_due).

## 2026-12-09 — v2 growth batch MADE + SCHEDULED (user OK: all 5, Viraj voice K24eC7JpUgk8zMtQYrpV, eleven_v4, 1 take each)
3D papercraft diorama (Rann theme), own palette + own caption style + own signature edit per video, realistic-proportion code characters (hero()). No mid CTA; hook ≤2 s; one short end line. IG cut = ends before "और ऐसे… सब्सक्राइब".
| Topic | Look / signature | Credits | YT id | Slot (UTC) |
|---|---|---|---|---|
| Lete Hanuman, Prayagraj | saffron-sunset + brick, cinema letterbox captions; cut-away earth cross-section | 784 | h3yZ41Fk3UY | 2026-12-15 07:07 |
| 25 kV wire pigeons | lemon-saffron rail-yard, kinetic slam captions; X-ray current view | 722 | 1l1Q77VMYmE | 2026-12-15 14:13 |
| Nishkalank Mahadev | peach-jade sea, paper-cutout word captions; tide rise/fall over temple + Pandav/Krishna legend | 741 | CFRMaIGDCb0 | 2026-12-16 07:09 |
| Bhimkund | jade cave + amber torch, notebook-tape captions; dive depth meter + sonar | 743 | 9CljDKuV_JU | 2026-12-16 14:15 |
| Dhanushkodi 1964 | sepia news style + letterbox; storm-surge wall + train | 699 | XV06cw1MhiI | 2026-12-23 07:11 (61st anniversary) |
Total 3,689 credits; ElevenLabs left 181,063 (184,752 limit). All: private+publishAt, cat 27, not for kids, hi, containsSyntheticMedia=true. QA: −14.4…−14.5 LUFS, TP ≤ −1.2, music ~−36…−38 LUFS, line spread ≤1.1 LU, 0 silences.
Instagram: NOT scheduled — Buffer upload_asset failed ("connector requires additional permissions"); IG files ready in videos/*_IG.mp4.
Next free YouTube slots: 17 Dec 07:xx / 14:xx.

## 2026-12-09 — v2 REDRAW (user: "kids jaisa lagta hai, 18+ audience; Hanuman ji shastra jaise; SFX funny") — user approved Lete Hanuman v2 style, then all 5
New look: real.js (adult 7.8-head painted characters with joint rig, smooth easing, idle breathing/blink; Hanuman ji vanar mukh + mukut + gada + sindoori; murti = sindoor reclining form), cine.js (clean captions, film grade, letterbox, no bounce/emoji/confetti/cursor), audio_cine.py (tanpura drone, low strings, sparse drum, cinematic SFX; cartoon SFX removed). No new ElevenLabs credits (same voices).
Old v1 uploads (h3yZ41Fk3UY, 1l1Q77VMYmE, CFRMaIGDCb0, 9CljDKuV_JU, XV06cw1MhiI) = private, schedule removed — user can delete them in Studio.
v2 files: videos/2026-12-09_<slug>_v2_FINAL.mp4 (+ _v2_IG.mp4).
YouTube v2 upload: THROTTLED by Zapier/YouTube cap on 9 Dec — NOT uploaded yet. Planned slots: Lete Hanuman 15 Dec 07:07Z · Birds 15 Dec 14:13Z · Nishkalank 16 Dec 07:09Z · Bhimkund 16 Dec 14:15Z · Dhanushkodi 23 Dec 07:11Z.
Instagram (Buffer, bhoolekisse) SCHEDULED at those same times: posts 6b19574166e033f734fbcf83, 6b19574179afa38de30c668f, 6b19574240f0388af84247e1, 6b19574340f0388af842481d, 6b195743dbd5153a0d940153.

## 2026-12-10 batch (10 cinematic Shorts, Viraj voice, 6,371 credits total, each <1000)
| id | topic | look | YT slot (UTC) | YT id | IG |
|---|---|---|---|---|---|
| km | खरमास, सूर्य रथ में गधे | dawn gold, zodiac wheel | 2026-12-17 07:17 | VQ4RJuyuWOs | 6b19799072e5db6bb910c996 |
| bm | बिजली महादेव, कुल्लू | storm violet, lightning | 2026-12-17 14:19 | 9EM3mNrQdIY | 6b19799172e5db6bb910c9cb |
| kt | कोंगथोंग सीटी गाँव | green mist, tune ribbon | 2026-12-18 07:21 | Bjky18XNuFU | 6b22a1ca66e21c629ae98304 |
| rt | रत्नेश्वर महादेव झुका मंदिर | ghat dusk, protractor | 2026-12-18 14:23 | toSja-G1LRE | 6b22a1ca3c9f9dc86c65a25d |
| kc | खीचन कुरजां | desert dawn, migration map | 2026-12-19 07:13 | jY7VKqmRTqQ | 6b22a1cba6454a97727a914e |
| wz | वूट्ज़ स्टील नैनोट्यूब | forge orange, microscope | 2026-12-19 14:17 | xD83cszxj7s | 6b22a1cb5706401b798ca0bc |
| gj | गीता जयंती, 18 का रहस्य | Kurukshetra dust gold | 2026-12-20 07:09 | 8m6geJMTkLs | pending |
| kn | कोणार्क पहिया घड़ी | sandstone sunset, sundial | 2026-12-20 14:11 | kmtxyXjtIPE | pending |
| ck | चिल्लई कलां काँगड़ी | snow night, thermal view | 2026-12-21 07:15 | t7tS68kT79s | pending |
| jw | ज्वालामुखी मंदिर | sanctum red, gas cut-away | 2026-12-21 14:21 | C5SZHdsIWJk | pending |
YouTube retries: send_later 11 Dec 14:07Z (km bm kt rt kc), 12 Dec 14:09Z (wz gj kn ck jw). IG pending list: projects/daily/2026-12-09/ig_pending.md

- 2026-12-10 v3 re-render of all 10 (user: characters too small; Khichan cranes redrawn realistic, chugga ghar, Siberia scene; more story characters per scene; full HD 1080x1920, CRF15 medium, 18-33 MB each). Repo files overwritten, IG km/bm posts switched to new assets.

- 2026-12-10 v4 re-render of all 10 (user: hand invisible + check everything like a human). Fixed: figure canvas clipped hands (RFW 760->1300) + automatic hand-out-of-frame scan; horse redrawn; Surya on golden rath (km, kn); Krishna chariot with horses (gj); smith now holds a hammer at the anvil (wz); mother sings to child (kt); reactions to lightning (bm); pujari aarti (jw); grain falls from the hand (kc). IG km/bm posts switched to v4 assets.

## 2026-12-10 — 5 new scripts (research only, nothing generated)
projects/daily/2026-12-10_scripts.md: Annapurna murti 108 years (Annapurna Jayanti 24 Dec) · 1897 Assam earthquake pop-up · Sohra/Cherrapunji water paradox · Sahasralinga Sirsi · Barren Island volcano + goats. Estimates 848 + 820 + 863 + 852 + 896 = 4,279. ElevenLabs active, credits left 174,692. Waiting for user OK.

## Weekly analytics report — 2026-12-10 (run ~UTC morning)
Source: Windsor youtube (account 117962, trial = last 30 days). YouTube Analytics (views, engaged views, avg viewed %, subs) reaches 7 Dec → per-video analytics = upload..7 Dec; "public" = lifetime public count now. "Swiped away" not offered → proxy = 1 − engaged_views/views (not YouTube's real Viewed-vs-Swiped). Channel: 15 subs (3 Dec: 10), 4,132 views (3 Dec: 1,860 → +2,272), 36 public videos. Daily views: 3 Dec 48 · 4 Dec 111 · 5 Dec 139 · 6 Dec 580 · 7 Dec 536 (best 2-day run so far).
| video | id | slot (IST) | topic type | len s | public views | avg viewed % (dur) | swiped (proxy) | likes | subs |
|---|---|---|---|---|---|---|---|---|---|
| Krishna माखन गेंद 250 टन | aDQ5nEwhqpc | 6 Dec 12:37 | deity + impossible number | 60 | 558 | 34.4% (20 s) | 61% | 2 | 1 |
| Hornbill माँ पेड़ में क़ैद | IvQbXtjgnnw | 7 Dec 12:37 | nature / animal | 64 | 436 | 28.9% (18 s) | 62% | 1 | 0 |
| Root bridges "ये पुल उगाया गया है!" | zSJPZ40mXsA | 8 Dec 12:33 | nature wonder | 63 | 418 (~2 d) | n/a yet | n/a | – | – |
| Rann of Kutch "हर साल समंदर!" | 7iyR2GDGscQ | 9 Dec 12:37 | nature wonder | 66 | 189 (~1 d) | n/a | n/a | – | – |
| Jejuri Khandoba भंडारा | douHkPGWx5Y | 8 Dec 19:43 | devotional festival | 67 | 152 (~2 d) | n/a | n/a | – | – |
| Solapur भूलभुलैया | 10ijhMPAN3I | 5 Dec 19:46 | history mystery | 73 | 98 | 34.8% (25 s) | 69% | 1 | 0 |
| Kaal Bhairav काशी का कोतवाल | kOCdREfOosA | 6 Dec 19:43 | devotional legend | 64 | 96 | 39.5% (25 s) | 53% | 5 | 1 |
| Jatinga पक्षी गिरते हैं | xAQFruQfVgQ | 4 Dec 19:42 | nature mystery | 72 | 90 | 46.3% (33 s) | 58% | 2 | 1 |
| Amur Falcon Apapang | dYRuaRWvF44 | 9 Dec 19:41 | nature / animal | 73 | 65 (~1 d) | n/a | n/a | – | – |
| Kumbhalgarh ग्रेट वॉल | YNZkygEvxo8 | 7 Dec 19:47 | history | 63 | 51 | 33.0% (20 s) | 63% | 0 | 0 |
| Hampi उल्टी परछाई | Y-kCywXg5Pg | 4 Dec 12:38 | monument science | 78 | 45 | 48.7% (38 s) | 55% | 1 | 0 |
| Karni Mata चूहे | Wo5hvuwYAKM | 3 Dec 12:36 | devotional (well known) | 83 | 19 | 35.5% (29 s) | 39% | 2 | 0 |
| Roopkund कंकाल | 2LwQeEeE1sg | 5 Dec 12:35 | history mystery (well known) | 69 | 16 | 37.6% (25 s) | 53% | 1 | 0 |
| Similipal काले बाघ | jq612R35uS0 | 10 Dec 12:39 | nature / animal | 63 | 14 (hours) | n/a | n/a | – | – |
| Shani Shingnapur दरवाज़े | eViAGNLjS_M | 3 Dec 19:44 | devotional (well known) | 75 | 3 | 22.9% (17 s) | 67% | 0 | 0 |
(Assam Stone Jars JjRCsdKnVCI goes live 10 Dec 19:47 IST. Older still growing: Dakshineswar 494, Brihadeeswarar 302, Sarangpur 259/146, Magnetic Hill 150.)
Retention curves (Windsor audience retention, 4 videos): ALL show one big cliff at ~22–28 s — Butter Ball 45%→21% (24→27 s), Hornbill 32%→11% (22→28 s), Jatinga 58%→39% (25→28 s), Bhairav 60%→30% (16→22 s) — exactly where the old saved mid-CTA ("कमेंट… पहली बार आए हैं तो सब्सक्राइब") sat. After the cliff the curve is flat (those who stay, finish); second drop only in the last 3–7 s (outro). Steady loss of ~10 points per 3 s from 6 to 20 s. Relative retention vs similar Shorts 0.13–0.28 (bottom third).
Takeaways: views more than doubled (+2,272, subs +5) driven by 12:3x nature/deity "impossible" videos. Best = Butter Ball (number + deity + "गिरता क्यों नहीं?"), then Hornbill, Root bridges (418 in 2 days, statement title "ये पुल उगाया गया है!"), Rann (statement "!"). Worst = well-known topics (Shani Shingnapur 3, Roopkund 16, Karni Mata 19) and 19:4x history. Retention: nobody near 80% viewed (23–49%); swipe proxy 39–69%, worse than the 29–30 Nov uploads (30–43%) — these were older 63–83 s builds that still had the mid-CTA. Slot: 12:3x won again (median 189 vs 90 public views; top 4 all 12:3x). Style: all papercraft/2.5D code art this week, so no style comparison; the cinematic real.js batch from 15 Dec will give one. Comments: 0 on all 15.
Recommendations: (1) NO mid-video CTA at all (biggest single leak, 20–35 points lost at ~25 s); one short end line max, outro ≤2 s. (2) Length 40–45 s (~85–95 words), raaz by 20–25 s; test 2 videos at 30–35 s. (3) Topic mix: 50% nature/animal "impossible" wonders, 30% deity legend + impossible number, 20% real incident/danger; skip topics every Hindi channel already did. (4) Titles: impossible statement with "!" or contradiction "…फिर भी … क्यों नहीं?", number/deity first. (5) Strongest video always 12:3x. (6) Pin the two-choice comment by hand in Studio (API/Buffer cannot pin).
Next topic ideas: कोलकाता का Great Banyan — तना 100 साल पहले कट गया, फिर भी पेड़ ज़िंदा क्यों? · सुंदरबन में लोग सिर के पीछे मुखौटा क्यों पहनते हैं? (बाघ से बचाव) · हज़ारों जुगनू एक साथ कैसे चमकते हैं? (पुरुषवाड़ी, महाराष्ट्र) · हाथी अपने बच्चों को दफ़नाते हैं! (उत्तर बंगाल, 2024 शोध) · 57 फ़ुट, एक ही पत्थर, 1000 साल — गोम्मटेश्वर बाहुबली कैसे खड़े हैं?
## 2026-12-10 YouTube upload of the 5 v2 videos (private + scheduled, containsSyntheticMedia=true)
| slug | YT id | publishAt (UTC) |
|---|---|---|
| lete-hanuman | P_edkUyndSc | 2026-12-15 07:07 |
| birds25kv | g_-S5SrwnC8 | 2026-12-15 14:13 |
| nishkalank | jxWYeCRnJMg | 2026-12-16 07:09 |
| bhimkund | XIhwF4mYpvA | 2026-12-16 14:15 |
| dhanushkodi | JY4_HKINE4s | 2026-12-23 07:11 |
Note: these v2 files still use the old figure canvas (hands can clip, smaller characters). Old unscheduled private copies (h3yZ41Fk3UY, 1l1Q77VMYmE, CFRMaIGDCb0, 9CljDKuV_JU, XV06cw1MhiI) remain private, no schedule.

## 2026-12-11 — 5 new scripts (research only, nothing generated)
projects/daily/2026-12-11_scripts.md: हाथी बच्चों को दफ़नाते हैं (N Bengal) · Great Banyan Howrah (trunk removed 1925) · Gommateshwara Bahubali (57 ft, vines) · Kanyakumari coloured sand (wedding legend + garnet/ilmenite) · Kuttanad below-sea farming (Thanneermukkom Dec–Jun). Estimates 474 + 502 + 511 + 490 + 476 = 2,454. Credits left 174,692. Waiting for user OK.

- 2026-12-11 YouTube uploads (part 1, v4 files): km VQ4RJuyuWOs, bm 9EM3mNrQdIY, kt Bjky18XNuFU, rt toSja-G1LRE, kc jY7VKqmRTqQ (private + publishAt, containsSyntheticMedia=true). Part 2 (wz gj kn ck jw) on 12 Dec.

## 2026-12-12 — 5 new scripts (research only, nothing generated)
projects/daily/2026-12-12_scripts.md: जुड़वाँ तूफ़ान Kaani+Bertrand (Coriolis, trending) · Andal's worn garland → Tirumala Tiruppavai (Dhanurmas 16 Dec) · Ghati Subramanya mirror darshan (Shashti 15 Dec) · Ganges dolphin blind + side-swimming · Zawar zinc distillation. Estimates 502 + 517 + 519 + 484 + 486 = 2,508. Credits left 174,692. Waiting for user OK.

- 2026-12-12 YouTube uploads (part 2, v4 files): wz xD83cszxj7s, gj 8m6geJMTkLs, kn kmtxyXjtIPE, ck t7tS68kT79s, jw C5SZHdsIWJk (private + publishAt, containsSyntheticMedia=true). All 10 of the 10-Dec batch now scheduled on YouTube.

## 2026-12-13 — 5 new scripts (research only, nothing generated)
projects/daily/2026-12-13_scripts.md: Kutch amber flower (BSIP, 9 Dec, trending) · Zanskar Chadar (river = road, ice floats/4 °C) · Sundarbans back-of-head masks · Puri Nabakalebara · Assam bagan time. Estimates 484 + 482 + 464 + 526 + 453 = 2,409. Credits left 174,692. Waiting for user OK.
- v2 same day (user: pick topics by analytics): 30-day type ranking → danger/physics best, deity+impossible fact = likes/subs, animal/nature reach but low retention, history weakest. Dropped amber + bagan time (reserve); added Orchha Ram Raja (515) + Jharia underground fire (466). Final: Ram Raja · Navkalevar · Jharia · Chadar · Sundarban = 2,453 credits.

## 2026-12-14 — batch20 (user 13 Dec: 20 videos/day, YT + IG, ElevenLabs no-permission, <1000 credits each, analytics-picked topics, trend26 edit, human ending, bigger faces + expressions)
Voice: Viraj (K24eC7JpUgk8zMtQYrpV), eleven_v4, 1 take each; ONE generation per story incl. IG "फ़ॉलो" CTA lines → igsplit.py. Credits 10,909 for 20 (473–598 each).
Engine: template3d/dio trend.js + page_tpl2.html + make.sh + qa_full.sh + qa_frames.py (every-frame check); skill skills/bhoole-kisse-trend-edit/SKILL.md.
| slug | type | YT id | YT publishAt (UTC) | IG (Buffer) |
|---|---|---|---|---|
| 01_ramraja | deity + impossible fact | pMs6MRI7QF8 | 2026-12-22 07:13 | 6b1fd830799ad0f88f33f0e8 (22 Dec 07:13) |
| 02_navkalevar | deity + number | nJkbMkPbdyk | 2026-12-22 14:15 | 6b1fd8319268188c781a7c89 (22 Dec 14:15) |
| 04_chadar | nature + physics | 0knr-mK10U0 | 2026-12-23 14:17 | queue |
| 05_mukhauta | animal + danger | BtRgppobntc | 2026-12-24 07:13 | queue |
| 06_annapurna | deity legend | l0h41O3-QXc | 2026-12-24 14:15 | queue |
All YT: private + publishAt, cat 27, not for kids, hi, containsSyntheticMedia=true. YouTube daily cap reached (5 uploads 14 Dec). Buffer at 10/10 scheduled. Remaining videos → videos/queue.md.
- 14 Dec batch20 complete: all 20 stories rendered as YT + IG (40 finals, 13-19 MB each, 50-67 s). QA on every final: -14.3…-14.5 LUFS, TP ≤ -1.2 dB, music 20+ LU under voice, line spread 0.6-2.0 LU (whisper/question lines intentionally ~2 LU lower; 03 + 12 re-levelled), caption onset mean 0.04-0.07 s, 0 silences > 1.2 s, qa_frames: no glitch/blank/clipped frames (single dip-to-black frames at dip transitions only; 18_soons IG one 3.3 s calm span). Fixed during QA: 18_soons render crash (negative arc radius → global clamp in trend.js; re-rendered), file size 180 MB → 15-18 MB (final compress step), user's mid-run ask: bigger characters (BIGK 2.15, medium shot), detailed faces + narration-driven expressions + face zoom on whisper lines (trend.js/real.js).
- Pending uploads: videos/queue.md (15 YT + 18 IG with planned slots 25 Dec → 1 Jan).
- Old schedules "daily 5 trending scripts" + "weekly analytics report" disabled 13 Dec (user). New daily-20 schedule NOT created (needs the user's OK in a new message) — prompt draft: projects/2026-12-14_batch20/NEW_SCHEDULE_PROMPT.md.

## 2026-12-15 — batch20b (user 14 Dec: "aaj ke 20 aur banado"; resume automatically if limit hits)
Voice Viraj, eleven_v4, 1 take each incl. IG फ़ॉलो lines. Credits 11,422 for 20 (495–644 each). Topics = unproduced researched scripts, analytics mix. Files videos/2026-12-15_<slug>_{YT,IG}.mp4, metadata projects/2026-12-15_batch20b/<slug>/.
| slug | type | credits | title |
|---|---|---|---|
| 21_chidambaram | deity mystery | 560 | चिदंबरम मंदिर में खाली जगह की पूजा! चिदंबर रहस्यम 🕉️ #shorts |
| 22_dugong | animal | 589 | डुगोंग: समुद्र में घास चरने वाली गाय, भारत में बस 250 🌊 #shorts |
| 23_hanuman-dhara | deity + physics | 550 | हनुमान धारा चित्रकूट: पहाड़ से सीधे पूँछ पर गिरती धार 🙏 #shorts |
| 24_bar-headed-goose | animal record | 554 | 8 घंटे में पूरा हिमालय पार! बार हेडेड गूज़ का राज़ 🪿 #shorts |
| 25_frog | animal rediscovery | 542 | 40 साल बाद मिला ये मेंढक! देहरादून स्ट्रीम फ्रॉग का राज़ 🐸 #shorts |
| 26_vivah | deity custom | 575 | विवाह पंचमी पर कई घरों में बेटी की शादी क्यों नहीं होती? #shorts |
| 27_bodhi-tree | faith + number | 611 | VVIP पेड़: 24 घंटे पहरा, ₹12 लाख खर्च! 🌳 सलामतपुर का बोधि वृक्ष #shorts |
| 28_bhakra-train | "phir bhi kyon" fact | 627 | भारत की इकलौती फ़्री ट्रेन — 78 साल से टिकट नहीं! 🚂 भाखड़ा-नंगल #shorts |
| 29_mangalajodi | nature + people | 608 | जो कभी पक्षियों के शिकारी थे, आज रखवाले हैं 🦩 मंगलाजोड़ी, चिल्का #shorts |
| 30_orangutan | animal news | 644 | ओडिशा के जंगल में 5 ओरंगुटान — जो भारत में होते ही नहीं! 🦧 #shorts |
| 31_saanp_seedhi | history/culture | 620 | साँप-सीढ़ी असल में मोक्ष का नक्शा था 🎲 ज्ञान चौपड़ का राज़ #shorts |
| 32_dhanu | festival + number | 597 | धनु जात्रा: 11 दिन कंस का राज, CM पर भी जुर्माना! 👑 #shorts |
| 33_tiger | animal journey | 594 | 1,000 KM पैदल चला ये बाघ! ओडिशा के देबरीगढ़ तक का सफ़र 🐅 #shorts |
| 34_kuldhara | myth busted | 591 | "रातों-रात ख़ाली हुआ गाँव" — कुलधरा का असली सच 🏚️ #shorts |
| 35_amber | science discovery | 559 | करोड़ों साल पुराना फूल, आज भी साफ़! 🌸 कच्छ के अंबर का राज़ #shorts |
| 36_bagan | fact/time | 526 | यहाँ घड़ी 1 घंटा आगे चलती है! ⏰ असम का 'बागान टाइम' #shorts |
| 37_yeti | myth busted | 499 | यति का DNA टेस्ट हुआ… 9 में से 8 निकले भालू! सेना वाले पैरों का सच 🐻 #shorts |
| 38_blind-fish | animal discovery | 495 | असम के कुएँ में मिली बिना आँख, बिना खोपड़ी की मछली! 🐟 #shorts |
| 39_srirangam | deity legend | 512 | श्रीरंगम का स्वर्ग द्वार साल में सिर्फ़ 1 दिन क्यों खुलता है? 🕉️ #shorts |
| 40_gol-gumbaz | physics/acoustics | 569 | गोल गुंबज़: एक ताली, सात गूँज! 400 साल पुराना साउंड सिस्टम 🔊 #shorts |
QA all 40 finals: -14.3…-14.5 LUFS, TP ≤ -1.0 dB, silences 0, caption onset mean 0.04-0.07 s, line spread 1.0-2.6 (whisper lines lower); frame check: only one black frame in 38_blind-fish at 15.5 s.
Uploads: YouTube throttled 15 Dec (daily cap) → all 20 added to videos/queue.md.

## 2026-12-16 — "daily 20 continue" run
No projects/daily/*_batch/STATE.md exists (no new daily batch started yet), so nothing to resume; only the upload queue was drained.
QA before upload (loudness + fresh sub-agent contact-sheet review): all checked finals -14.3…-14.4 LUFS. Visual: 07_bhukamp1897, 11_haathi, 05_mukhauta(IG), 06_annapurna(IG) only minor issues → uploaded. 13 other queued videos still have SEVERE visual defects (stick arms, broken transition frames, labels over captions) even after the 16 Dec fix commit → held (see videos/queue.md, projects/daily/2026-12-16_continue_qa.md).
Uploads (YouTube via Zapier, private + publishAt, cat 27, not for kids, hi, containsSyntheticMedia=true):
- 07_bhukamp1897 AdLX6MShLBY 2026-12-26T07:15Z · IG Buffer 6b228363da34eb853dbbbaa0 same time
- 11_haathi vDNereE0_tk 2026-12-30T07:11Z · IG Buffer 6b228364510f451b2dcab334 same time
- IG only (YT already scheduled): 05_mukhauta 6b2283621c9b4bb50e176664 2026-12-24T07:13Z; 06_annapurna 6b22836372d72990ef2f0ef2 2026-12-24T14:15Z
Buffer now 10/10 scheduled (full). ElevenLabs: 152,361 credits left (none used this run).
- 2026-12-16 IG (Buffer) scheduled: kt, rt, kc, wz. gj, kn on 17 Dec and ck, jw on 18 Dec (send_later, Buffer 10-post limit).
- 2026-12-19 (continue run): batch20 + batch20b backlog complete — all 40 re-rendered/fixed + fresh visual review PASS, pushed. YT uploaded: 05_mukhauta 2y3oEzArih8 (24 Dec 07:13Z), 06_annapurna VNBgRnNIE0k (24 Dec 14:15Z), 07_bhukamp1897 gznfUvczZSw (26 Dec 07:15Z). IG Buffer: 04 created, 06/07/11 scheduled (Buffer 10/10). ElevenLabs 152,303 left (none used).
- 2026-12-20 (continue run): 19 Dec batch complete — 06-20 rendered, audio QA + fresh visual review; 11 (end-card seam), 12 (bare-feet posts), 17 (detached snake head, 2 rounds) fixed + re-reviewed; all 20 pushed. YT uploaded: 03_jharia 4krOATVTqAU, 16_andal Jy9ykpj78Ls, 17_ghati prXZaDkwTWw, 20_ballast D_87XLTabJY, 13_bahubali fXeoc6Wiueg (5/day cap). Buffer full (10/10). ElevenLabs 140,295 left (none used).
- 2026-12-23 (continue run): YT 21_chidambaram ulNqwhpfE60 (Windsor); IG Buffer 20_ballast. Zapier throttled.
- 2026-12-23 (continue run 3): YT 22_dugong FBGLtu6gCeQ, 23_hanuman-dhara E3mZHNCSnPo, 24_bar-headed-goose G22G0VIIz_4, 25_frog mIUknMd7H0M; IG 13_bahubali. Zapier throttled at 26_vivah. ElevenLabs credits not checked (none used).
- 2026-12-24 (continue run): YT 26_vivah dAVAegeST5s (Windsor, publishAt 2027-01-04T07:13Z); IG 10_barren. Zapier throttled.
- 2026-12-27 (daily run): YT 33_tiger Qq4QkrZxf7Y (Windsor); IG 18_soons, 19_zawar. Zapier throttled. ElevenLabs credits not checked (none used).
- 2026-12-28 (daily run): YT 34_kuldhara Q5YUpuVCliw (Windsor); IG 21_chidambaram, 22_dugong. Zapier throttled. ElevenLabs credits not checked (none used).
28 Dec: 02_manikaran uploaded to YouTube (private, scheduled), loop style old-flat
28 Dec: 03_gue_mummy uploaded to YouTube (private, scheduled), loop style old-flat
28 Dec: 04_rameswaram uploaded to YouTube (private, scheduled), loop style old-flat
28 Dec: 05_tehri_dam uploaded to YouTube (private, scheduled), loop style old-flat
28 Dec: 06_gidh uploaded to YouTube (private, scheduled), loop style old-flat
28 Dec evening: 02_manikaran LEMO_SHORT YT -nGqI_bzxxA (2027-01-08T15:23Z) + IG; 03_gue_mummy LEMO_SHORT IG scheduled; old-style 02-06 unscheduled. Rest: see videos/queue.md LEMO_SHORT table.
28 Dec: kailash_LEMO (low-poly 3D, dawn blue/saffron, triangle-shatter cuts, flute), tirupati_LEMO (80s cel anime, purple/marigold, light-band wipe, veena), kamrunag_LEMO (paper lantern, teal/gold, paper-curtain wipe, santoor) - made from 20 Dec voices, approved, slots 13-14 Jan 2027.

28 Dec: 15 Lemo films from 20 Dec voices, awaiting approval, looks: jakhu (screen-print poster), ekamb (kantha embroidery), omkar (stained glass), tungnath (woodblock print), kotil (terracotta relief), uchchi (watercolour), plane (synthwave neon), metro (riso cut-away), statue (banknote engraving), atal (chalkboard), mumbai (oil paint), rajgir (clean gradient), frog (Gond folk), gharial (linocut), cat (scratchboard).

29 Dec: LEMO_SHORT 03, 04, 05, 06, 01, 07 scheduled on YouTube for 9-11 Jan, with custom thumbnails.

30 Dec: 08, 09, 10, 02 (watermarked re-upload) and kailash scheduled on YouTube with thumbnails; IG 24_bar-headed-goose scheduled.

30 Dec 2026 - 20 festival films (own look each, common/looks.js): lohri, til, ganga, baba, palani, netaji, sakat, samvidhan, vat, morgaon, saraswati, arasa, narmada, bhishma, hirkani, raman, gir, kedar, mahakal, phalen. Waiting for approval; dates in videos/queue.md.

31 Dec: lohri, til, kamrunag, ganga, baba scheduled on YouTube for 13-15 Jan with thumbnails; IG 26_vivah scheduled.

1 Jan 2027 - 20 films (_JAN, own look each, common/looks2.js): kakan (Kakanmath), badri (Badrinath no conch), nidhi (Nidhivan), baan (Baan Stambh), unakoti, mitaoli (64 Yogini), bullet (Om Banna), bhangarh, chirbatti (Banni lights), mawph (Mawphlang grove), kodinhi (twins), kolar (KGF neutrino), jal (Jal Mahal), shetti (Shettihalli church), kurinji (Neelakurinji), metro0 (driverless metro), lathmar (Lathmar Holi), sparrow (World Sparrow Day), devi (Dhari Devi), tilak (Surya Tilak). Dates in videos/queue.md.

1 Jan 2027 - 22 films (_FEB, own look each, common/looks3.js), topics picked from analytics (birds/animals, Hanuman, Shiva, living trees do best): ulte (upside-down Hanuman Sanwer), stri (Hanuman as Devi, Ratanpur), namak (Namakkal Anjaneya), anjana (Anjanadri), kedarg (Kedareshwar cave, Harishchandragad), lakh (Lakshmaneshwar Kharod), yaganti (growing Nandi), visa (Chilkur Balaji), barbarik (Khatu Shyam), kokkare (Kokkarebellur pelicans), hargila (Hargila Army), cobra (Shetphal), oont (Kharai camel), jawai (leopards), khejri (Khejarli 1730), thimma (Thimmamma Marrimanu), chandan (sandalwood), xmark (X on last coach), gangajal (bacteriophage), saras (Sarus crane), rasoi (Jagannath kitchen), hawamahal. Dates in videos/queue.md.

1 Jan 2027 upload run: YT scheduled gharial wo1M1uR31_0 (16 Jan), omkar UTU8tnyDOwQ (16 Jan), metro jyK9JMBCPCY (17 Jan), frog k8NHxj3zYJU (17 Jan), kotil SEXVEebDk04 (18 Jan); IG 28_bhakra-train 6b37890057624d7ef7b102bc (5 Jan).

2 Jan 2027 upload run: YT scheduled atal yJ2g79Vjzms (18 Jan), cat V0NqGFAo38o (19 Jan), ekamb TJSh7v1fHXg (19 Jan), statue aYwQH0tfNUg (20 Jan), uchchi 7qD73qfGEbw (20 Jan); IG 30_orangutan 6b38dabc4ded4d9c917999e1 (6 Jan).
