# Scene brief — 19 Dec batch (20 Dec continue run)
Goal: for each of your slugs write /home/claude/v/<slug>/scenes.js and /home/claude/v/<slug>/audio.env, test with stills, fix, then copy both files to
/home/claude/bhoolekisse-videos/projects/daily/2026-12-19_batch/<slug>/ . Do NOT git commit/push (the main session does). Do NOT call ElevenLabs or upload anything.

Inputs already prepared (do not re-run prep):
- Script lines: /home/claude/v/scripts/<slug>.tts.txt (YT lines + 2 IG CTA lines at the end). Metadata + sources: projects/daily/2026-12-19_batch/<slug>/meta.json, metadata.md. Topic/type: projects/daily/2026-12-19_batch/STATE.md.
- Phrase timing: /home/claude/v/<slug>/yt/cues.json (phrases [text,start,end], line_end_idx). In scenes.js P[k] / R(k) = start of phrase k (see examples). YT and IG have the same phrase count; build SCN from R(k) only so both work. Last YT-body phrase index before the CTA end → OUT scene.
Read first (style + engine):
- skills/bhoole-kisse-trend-edit/SKILL.md (MUST follow), skills/bhoole-kisse-shorts/SKILL.md, skills/bhoole-kisse-papercraft/SKILL.md (skim).
- 3-4 recent example scenes.js: projects/2026-12-15_batch20b/36_bagan/scenes.js, 39_srirangam, 23_hanuman-dhara, 33_tiger, projects/2026-12-14_batch20/16_andal, 11_haathi (+ their audio.env). Engine: template3d/dio/{trend.js,real.js,cine.js,b10kit.js,lib_chars.js,chars2.js,kit2d.js,lib_art.js}. Use only helpers that exist there.
Rules (user, non-negotiable):
- Story's own characters BIG with clear faces + expressions, on the line that names them, on question/raaz screens and in the ending (outroHuman). Deities drawn respectfully (dedicated shapes, no rig-leg dance). Something changes every 2-3 s; map/fact card/countTo every 8-10 s; key facts as on-screen tape text; KEYW from the script's shock words; mixed transitions (whip, leak, match, push, iris2, fade, dip) — never the same on every cut; events() with hit/boom on shock words; outroHumanEv at the OUT start; outro loop:S1.
- RIG LIMITS (real.js): lhip/rhip within ±0.35, lkn/rkn ≤ 0.6; raised/pointing arm keeps elbow bent (rel ≥ 0.5) or use POSE presets; no arm crossing another character; no T-pose; no stick arms.
- LAYOUT: characters stand on ground (boats: people INSIDE hull); nothing floating unless it flies; people never on water; labels/fact cards never over faces or the caption band (y 1300-1540, CAPY 1420); end-card text area clear of props; all labels inside frame (x 60..1020); no subject cut off at frame edge.
- audio.env: ROOT SEED MODE MV — different per video (vary ROOT 48-60, unique SEED, MODE from the examples: devotional/science/tense/etc. as used in examples).
Test: bash /home/claude/bhoolekisse-videos/template3d/dio/make.sh <slug> yt stills t1 t2 ... (6-8 times spread over the video incl. hook, place reveal, question, raaz, ending) — stills land in /home/claude/v/<slug>/yt/stills/. LOOK at every still with the Read tool (it shows images). Fix anything breaking the rules (broken limbs, stick arms, floating, labels over faces/caption, cut-off, JS errors, blank frames) and re-test. Also run one IG still at the ending to check the फ़ॉलो outro. Only 2 CPUs are shared by 4 agents: keep stills to ≤8 per run, never start full video renders.
Report back: per slug — done/not done, stills checked times, anything you could not fix.
