# 01_kailash YT — render + QA (22 Dec run)
Render ok (~4-5 min per version on 2 cores; 71.7 s). qa_full audio PASS (-14.4 LUFS, TP -1.5, no silences, 1 black end frame = fade).
Fresh visual review: FAIL. Fix list in scenes.js:
- tiny blue climber figures (sticks, no legs, floating/sunk in snow) around t≈22-26 s
- woman's arm crosses climber body (t≈6-10 s)
- characters at lake shore look like standing on water (t≈50-60 s, mansarovar scene); ground must be under feet
- ghost/double captions near caption band (t≈26-30 s); hard-edged clipped clouds (t≈60-70 s)
- big characters cropped at bottom; climber legs as thin lines; trident floating below feet (t≈22 s)
Stills for the other 15 draft slugs NOT yet checked. Engine setup works (setup_env.sh, prep.sh all 20 ok, make.sh yt ~4-5 min).

## 22 Dec fix pass (visual self-review, NOT a fresh-agent review)
Fixed in scenes.js: soft radial-gradient clouds (softClouds), custom climber() with legs/boots standing on snow ledges (mid-mountain, above caption band), permit moved off the torso, trident base on ground (1740), people heights capped to <=390-460 and kb zoom capped 1.03 so feet are on-screen, pairs moved to x 290/800 (no edge crop), lake narrowed/left so the woman stands on ground beside it. qa_full YT: -14.4 LUFS, TP -1.5, 0 silences, only fade black frame. IG: -14.4 LUFS, TP -1.3, 0 silences.
Residual (minor): feet of the old man/woman pairs in S9/S11/S12 still touch/clip the bottom edge in a few contact-sheet frames (h could drop to ~340). Fresh sub-agent review NOT done (agent cannot spawn sub-agents) -> stage stays 'rendered', not visual_ok. Finals left at /home/claude/v/01_kailash/{yt,ig}/final.mp4 (not copied to videos/).
