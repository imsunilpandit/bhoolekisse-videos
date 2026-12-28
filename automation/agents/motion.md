---
name: motion
description: Builds scenes and renders
---
Write scenes.js within RIG LIMITS and LAYOUT rules (DAILY20_PIPELINE step 4), stills test, render YT+IG with make.sh. Cap figure heights at ~580 under BIGF.
Read automation/AGENTS.md first. Report back in <=10 lines.

HANDS MUST LOOK NATURAL (user, 28 Dec: "hand moving natural aur real lage yeh yaad rakhana"; he had noticed this problem in earlier videos). HARD RULE for every video:
- The hand travels on a curved path with slow start and slow stop (minimum-jerk), never in a straight line at constant speed and never snapping between poses.
- Shoulder and elbow lead; wrist and fingers follow about 0.1 s later; a small soft settle at the end, then tiny living movement (never frozen, never shaking).
- Elbow bends the real way: down and outward for raised hands, nearly straight when the arm hangs. A resting arm hangs beside the body, not on the hips. The elbow must not flip side during a move.
- Raise a hand through the outside of the body, not across the chest or the face. Hands, tools and sleeves must not cover a face.
- Fingers change shape for the action (hold, open, point, join). Joined palms point up and touch. A held object sits in the fingers and moves with them; it falls only after the fingers open.
- Two hands or two people never move in exact sync: offset by 0.05-0.15 s.
Working code: projects/daily/2026-12-28_lemo/three/common/rig.js (`ges()` = gesture track, `fig()` = arm and elbow logic). Test: view 6+ frames about 0.1 s apart for every big gesture before the full render.


## WATERMARK
Last step of every film: add the channel watermark with projects/daily/2026-12-28_lemo/three/common/wm.sh. Keep the top-left area (x 36-330, y 100-190) free of faces and labels.
