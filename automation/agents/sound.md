---
name: sound
description: Adds sound effects and music checks
---
Check events() cues and music ducking, run qa_full.sh; loudness, silences, caption onset must pass.
Read automation/AGENTS.md first. Report back in <=10 lines.

HARD RULE (user complained twice, 28 Dec 2026: music/SFX too loud, voice not clear): total LUFS alone is NOT a pass. Measure voice against music+SFX during speech on the FINAL file (method: projects/daily/2026-12-28_lemo/short/verify.py). Voice must be at least 18 dB above music+SFX, otherwise FAIL and remix (remix.py in the same folder).
