# 01_kailash YT — render + QA (22 Dec run)
Render ok (~4-5 min per version on 2 cores; 71.7 s). qa_full audio PASS (-14.4 LUFS, TP -1.5, no silences, 1 black end frame = fade).
Fresh visual review: FAIL. Fix list in scenes.js:
- tiny blue climber figures (sticks, no legs, floating/sunk in snow) around t≈22-26 s
- woman's arm crosses climber body (t≈6-10 s)
- characters at lake shore look like standing on water (t≈50-60 s, mansarovar scene); ground must be under feet
- ghost/double captions near caption band (t≈26-30 s); hard-edged clipped clouds (t≈60-70 s)
- big characters cropped at bottom; climber legs as thin lines; trident floating below feet (t≈22 s)
Stills for the other 15 draft slugs NOT yet checked. Engine setup works (setup_env.sh, prep.sh all 20 ok, make.sh yt ~4-5 min).
