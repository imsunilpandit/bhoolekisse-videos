# STATE — daily-20 batch started 19 Dec 2026 23:20 IST
Previous batch (batch20 + batch20b, 40 videos): all pushed; only uploads remain (videos/queue.md).
Analytics: projects/daily/2026-12-19b_analytics.md → mix 10 deity+chamatkari / 6 physics-danger "phir bhi kyon" / 4 animal-shock.
Stages: topic → script → voice → prep → scenes → stills_ok → rendered → visual_ok → pushed → uploaded
Voices: audio_vault/2026-12-19_batch/<slug>.mp3 ; per-slug files: projects/daily/2026-12-19_batch/<slug>/

| slug | type (follows) | stage | note |
|---|---|---|---|
| 01_tanot | deity+impossible (लेटे हनुमान) | pushed | 1965: shells fell, didn't explode |
| 02_puri-dhwaja | deity+impossible (लेटे हनुमान) | pushed | flag changed daily, 800 yrs |
| 03_kuber-karz | deity legend (सारंगपुर) | pushed | Venkateswara's loan from Kubera |
| 04_bhojpur | deity+engineering (बृहदेश्वर) | pushed | giant monolithic linga, ramp |
| 05_ganesh-doodh | deity+physics (माखन गेंद) | pushed | 21 Sep 1995 milk miracle, capillary |
| 06_kanipakam | deity legend (सारंगपुर छड़ी) | pushed | growing idol, well |
| 07_makardhwaj | deity shock (लेटे हनुमान) | pushed | Hanuman's son, Bet Dwarka |
| 08_kiranotsav | deity+astronomy (बृहदेश्वर/मोढेरा) | pushed | Kolhapur Mahalakshmi sun rays |
| 09_kanakana-kindi | deity legend (सारंगपुर) | pushed | Udupi Krishna turned around |
| 10_amarnath | deity+physics (माखन गेंद) | pushed | ice lingam formation |
| 11_chenab | physics phir bhi (11,000 वोल्ट) | pushed | world's highest rail arch bridge |
| 12_theemithi | physics/danger (कबूतर) | pushed | fire walking, why no burns |
| 13_leh-airport | physics phir bhi (11,000 वोल्ट) | pushed | flights only in morning |
| 14_howrah | physics/engineering (11,000 वोल्ट) | pushed | no nuts & bolts |
| 15_silkyara | survival (ओंगे सुनामी) | pushed | 41 workers, 17 days |
| 16_dras | danger/survival (ओंगे) | pushed | -60°C and people live |
| 17_king-cobra | animal shock (हॉर्नबिल) | pushed | only snake that builds a nest |
| 18_flying-snake | animal shock (हॉर्नबिल) | pushed | snake that glides |
| 19_yellow-frog | animal shock (Similipal) | pushed | bullfrogs turn yellow |
| 20_bhitarkanika-croc | animal+danger comeback (ओंगे) | pushed | 95 → 1,858 crocs (Sundarbans mask already done as 05_mukhauta) |

## 19/20 Dec run log
- 11_haathi YT uploaded via Windsor (nMEvuc-W8vs, 30 Dec 07:11Z); Zapier still throttled.
- 20 scripts by 4 research agents (SCRIPT_BRIEF.md), all format-checked. 20_sundarban-mask replaced by 20_bhitarkanika-croc (mask topic = 05_mukhauta).
- Voices: 20 × eleven_v4 Viraj, 1 take each, 575-631 credits each, 12,008 total (flows.txt). Prep (prep_voice→igsplit→levellines) done for all 20 in /home/claude/v (helper /home/claude/v/prep.sh, copy in this folder).

## 20 Dec 05:41 IST continue run
- Uploads: Zapier YT still throttled; Windsor 1/day used → no YT. IG Buffer: 03_jharia, 16_andal scheduled (Buffer full again).
- Fresh container: setup_env + prep.sh re-run for all 20 (needs pip soundfile pyloudnorm). Scenes by 4 sub-agents (SCENE_BRIEF.md) → scenes.js + audio.env for all 20, stills checked (≥17 per slug + IG ending). Gotchas: never name a scenes.js function like an engine one (foot, sky, dots, dark, SURYA…) — silent break; use PORT=<unique> for parallel stills.
- Render queue started (q.txt order 01..20, yt then ig).
- QA (fresh reviewer, contact sheets): 01 02 03 04 05 PASS (minor only) → pushed. 02 TP -0.9 → limiter. 06 FAIL (red jet through middle brother's face 42-44 s) → scene fixed (well/jet behind, jet stops at the cure), needs re-render.
- Audio note: line spread >1.5 in every video comes only from the [whispering] question line (~-17 LUFS, by design); other lines within ~1.2 LU.
- 20 Dec 11:41 IST continue run: fresh container, setup + prep 06-20, render queue 06..20. YT uploads 03 16 17 20 13 via Zapier (working again). 06 re-rendered → fresh review: jet-through-face fixed; only flag = 1 zoom-punch transition frame at 56 s YT (title briefly cut, <0.3 s, transition) → judged MINOR → visual_ok + pushed.
- 07 08: fresh review PASS (minor only) → visual_ok + pushed.
- 09 10: fresh review PASS (minor only; 'पता थी' matches the spoken feminine line) → visual_ok + pushed.
- 11 FAIL (end-card hard seam at y=330 from outroHuman gradient + bright sky) → engine trend.js outroHuman gradient now soft-edged (180→640) + 11 OUT darker top overlay. 12 FAIL (bare-feet hook drawn as posts) → bareFoot redrawn as shin+foot+toes+dhoti hem. Both stills checked → re-render queued.
- 13: fresh review PASS (minor; '3,055 m' was the count-up mid-animation, ends at 3,256) → visual_ok + pushed.
- 11 12 re-rendered → fresh re-review PASS (seam gone, feet fixed; minor only) → visual_ok + pushed.
- 14: fresh review PASS (minor only) → visual_ok + pushed.
- 15: fresh review PASS (minor only) → visual_ok + pushed.
- 16: fresh review PASS (minor only) → visual_ok + pushed.
- 17 FAIL (snake head detached from body end at 39-42 s, S10) → head now attached to body end, last band fixed; still checked → re-render queued.
- 18: fresh review PASS (minor only) → visual_ok + pushed.
- 17 re-review FAIL again (head floated beside body end) → body now rises into a neck + small hood under the head (raised-cobra look); stills checked → re-render queued.
- 19: fresh review PASS (minor only) → visual_ok + pushed.
- 20: fresh review PASS (minor only) → visual_ok + pushed.
- 17 re-rendered (v2) → fresh re-review PASS → visual_ok + pushed.
- ==> 20 Dec ~15:20 IST: ALL 20 slugs of the 19 Dec batch are pushed (visual_ok). Remaining = uploads only (videos/queue.md). Next daily run may start a new 20-batch. ElevenLabs: none used this run, 140,295 credits left.
