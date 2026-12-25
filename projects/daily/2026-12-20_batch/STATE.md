# STATE — daily-20 batch started 20 Dec 2026 23:24 IST
Previous batches: 14 Dec (batch20+20b) and 19 Dec — all 60 pushed (visual_ok); only uploads remain (videos/queue.md).
Stages: topic → script → voice → prep → scenes → stills_ok → rendered → visual_ok → pushed → uploaded
Voices: audio_vault/2026-12-20_batch/<slug>.mp3 ; per-slug files: projects/daily/2026-12-20_batch/<slug>/

| slug | type (follows) | stage | note |
|---|---|---|---|
| 01_kailash | deity+impossible (लेटे हनुमान/बिजली महादेव) | prep | Mount Kailash: never climbed, Shiva's abode |
| 02_kalahasti | deity legend+chamatkari (खरमास/सारंगपुर) | awaiting_approval | Srikalahasti: spider-snake-elephant, Vayu linga lamp flickers |
| 03_jagannath-rasoi | deity+physics (माखन गेंद) | prep | Puri kitchen: 7 stacked pots, top cooks first |
| 04_tirupati-baal | deity legend (खरमास) | prep | why hair is offered at Tirumala (Neela Devi legend) |
| 05_jakhu-hanuman | Hanuman legend (लेटे हनुमान) | prep | Jakhu, Shimla: Sanjeevani stop legend, 108 ft |
| 06_ekambareswarar | deity+number (लेटे हनुमान) | prep | Kanchipuram 3,500-yr mango tree, 4 tastes |
| 07_omkareshwar | deity+geography impossible (स्तंभेश्वर) | prep | island shaped like ॐ on Narmada |
| 08_tungnath | deity+record (बिजली महादेव) | prep | world's highest Shiva temple, 3,680 m |
| 09_kotilingeshwara | deity+number (लेटे हनुमान) | prep | one crore lingas, 108 ft linga |
| 10_uchchi-pillayar | deity legend (खरमास) | prep | Trichy Rockfort Ganesha ran from Vibhishana |
| 11_kamrunag | deity+impossible (लेटे हनुमान) | prep | lake full of gold offerings, never looted |
| 12_plane-bijli | physics phir bhi (11,000 वोल्ट) | prep | lightning hits plane, passengers safe |
| 13_kolkata-metro | physics/engineering phir bhi (11,000 वोल्ट) | prep | metro under Hooghly river, no water inside |
| 14_statue-unity | physics phir bhi (कबूतर) | prep | 182 m statue, 180 km/h wind, why it doesn't fall |
| 15_atal-tunnel | danger/engineering (ओंगे/11,000 वोल्ट) | prep | 9 km tunnel at 3,000 m under snow |
| 16_mumbai-2005 | danger/survival (ओंगे) | prep | 944 mm rain in a day — how Mumbai survived |
| 17_rajgir-glass | physics phir bhi (कबूतर) | prep | glass skywalk, why glass doesn't break |
| 18_purple-frog | animal shock (हॉर्नबिल) | prep | frog underground ~364 days |
| 19_gharial | animal shock (हॉर्नबिल) | prep | male gharial carries babies, bulb nose |
| 20_fishing-cat | animal shock (Similipal) | prep | cat that swims and fishes |

## 20 Dec 23:24 IST daily run log
- Analytics: projects/daily/2026-12-20_analytics.md (Windsor ok; खरमास + बिजली महादेव new top-5) → mix 11 deity / 6 physics-danger / 3 animal-shock. Topics checked vs topics_done + queue (skipped Ram Setu = political, dolphin/Vaikuntha = done).
- 20 scripts by 4 research agents (SCRIPT_BRIEF.md), all format-checked; no topic replaced.
- Voices: 20 × eleven_v4 Viraj, 1 take each, 625-680 credits each, 12,843 total (flows.txt); ~127,450 credits left. 12_plane-bijli 1963 line changed (fuel-tank rules, not wicks) before generation.
- Prep (prep_voice→igsplit→levellines) done for all 20 in /home/claude/v (needs pip soundfile pyloudnorm).

## 21 Dec ~00:50 IST — PAUSED BY USER
Run hit the 5-hour usage limit while 4 scene agents were working. User then said: "ab hum 20 video nahi banayenge, scheduled stop karo". Both scheduled tasks (daily 20 videos + daily 20 continue) are disabled. Nothing of this batch is rendered or uploaded.
Done for all 20: analytics, scripts + metadata, ElevenLabs voices (audio_vault/2026-12-20_batch, 12,843 credits), prep (rebuildable).
Draft (unchecked) scenes.js saved for 16 slugs; missing for 05_jakhu-hanuman, 10_uchchi-pillayar, 15_atal-tunnel, 20_fishing-cat (09 has no audio.env).
Remaining per slug if resumed: scenes (finish/check) → stills → render YT+IG → QA (audio + fresh visual review) → push → upload.
- User 21 Dec: option B = finish this batch + all uploads, with a smaller model; no new batches.

## 22 Dec run (continue)
- Setup + prep ok for all 20. 01_kailash YT rendered; audio QA PASS; fresh visual review FAIL -> see _notes/01_kailash_review.md. Needs scenes.js fixes then re-render. No slug advanced beyond 'prep' (scenes still draft/unchecked). Realistic cost: ~4-5 min render per version (40 versions) + fixes + reviews — needs several more runs.
- Uploads: 5 YT uploaded from queue (see queue.md).

## 22 Dec run 2 (continue)
- 01_kailash: scenes.js fixed per review (climbers w/ legs, soft clouds, trident on ground, no crop, lake/ground). YT+IG rendered, audio QA PASS. NOT visual_ok: (1) pair heights in S9/S11/S12 -> ~340 to stop feet clipping bottom (38-44s, 50-60s), re-render; (2) fresh sub-agent contact-sheet review still to run (sub-agents can't spawn sub-agents -> main session must run it). Then push finals.
- Uploads: YT 18_soons via Windsor (Zapier 429). Buffer full 10/10, IG pending (see queue.md).

## 22 Dec run 3 (continue)
- Setup ok. 01_kailash: pair heights 340, YT re-rendered (qa audio ok); fresh sub-agent review (main session spawns it fine) = FAIL again -> _notes/01_kailash_review2.md (11 items). Stage stays 'rendered'. Other 19 slugs still 'prep'. At ~8 min per render + review loops, this batch is far from done; needs many runs or a user decision.
- Uploads: YT 19_zawar, 08_sohra; IG 17_ghati (Buffer full 10/10).

## 23 Dec run (continue)
- Uploads only this run (YT 21_chidambaram via Windsor; IG 20_ballast). Batch slugs untouched (01 rendered, 02-20 prep). Zapier throttled.

## 23 Dec run 2 (continue, ~11:45 IST)
- Uploads blocked: Zapier 429 (22_dugong), Windsor 1/day already used (21_chidambaram), Buffer 10/10. Batch slugs untouched (01 rendered, 02-20 prep). Next YT: 22_dugong 2027-01-02T07:15Z.

## 23 Dec run 3 (continue)
- Uploads only: YT 22_dugong, 23, 24, 25 via Zapier; IG 13_bahubali. Batch slugs untouched (01 rendered, 02-20 prep) — ~40 renders + reviews still needed; needs a user decision on scope.

## 24 Dec run (continue)
- Uploads only (YT 26_vivah via Windsor; IG 10_barren). Batch slugs untouched (01 rendered, 02-20 prep). Zapier throttled.

## 24 Dec run 2 (continue, ~11:45 IST)
- Setup + prep ok for all 20 again. Uploads blocked: Zapier 429, Windsor 1/day used, Buffer 10/10 -> nothing uploaded (next YT: 27_bodhi-tree 2027-01-04T15:27Z). Batch slugs untouched (01 rendered/FAIL review2, 02-20 prep; only 2 CPU cores -> ~8 min/render). Still needs a user decision on scope.

## 25 Dec run (continue, ~05:50 IST)
- Uploads only (YT 31_saanp_seedhi via Windsor; IG 12_bargad). Zapier throttled. Batch slugs untouched (01 rendered/FAIL review2, 02-20 prep); renders not started this run.

## 25 Dec run 2 (continue, ~17:00 IST)
- Uploads: none possible (Zapier 429, Windsor 1/day used, Buffer 10/10). Next YT: 32_dhanu 2027-01-07T07:17Z.
- 02_kalahasti: scenes.js checked, putLive heights 580 (feet fix). YT+IG rendered (~4-5 min each, faster than before), audio QA PASS. Fresh review round 1+2 = FAIL -> _notes/02_kalahasti_review.md (S10 overlap/cobra clip, OUT feet, IG ghost crossfade + ring). Stage stays 'rendered'. Others 'prep'. Finals NOT pushed.
