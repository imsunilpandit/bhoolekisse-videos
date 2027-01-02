# Upload queue (drain this first every run)
> **30 Dec 17:15Z: the upload order and slots are ONLY those in the "EXACT SLOTS" table at the end of this file (20 approved festival films and 20 approved _JAN and 22 approved _FEB films included). Top to bottom, 5 a day. This beats every older order, "next slot" note and the automation prompt.**
## SAME-DAY RULE (user, 30 Dec 2026) - beats older notes
- Every video goes out on YouTube and Instagram on the SAME DAY: same slot, or YouTube first and Instagram later that day. Instagram never before YouTube, never on a later day.
- Buffer holds only 10 reels, so ALWAYS fill free Buffer slots with the reel whose YouTube publish date is NEAREST and has no reel yet (also reels of the old queue). Never fill a slot with a later date while an earlier date has no reel. Next in line: 08_sohra 2027-01-01T07:19Z, 23_hanuman-dhara 01-02T14:17Z, 24 01-03T07:11Z, 25 01-03T14:19Z, 26 01-04T07:13Z, 27 01-04T15:27Z, 28 01-05T07:13Z, 29 01-05T15:27Z, 30 01-06T07:11Z, 31 01-06T15:27Z, 32 01-07T07:13Z, 33 01-07T15:27Z, 34 01-08T07:13Z, then the LEMO tables.
- Festival / special-day videos are made in advance and take a slot on their own day (India date) or the day before; the video that had that slot moves to the next free slot.

> SLOT RULE (user asked 23 Dec, analytics 24 Nov-20 Dec): 12:4x IST slot is the best (avg 262 views/video, median 162; won 17 of 25 same-day pairs). 19:4x IST slot was weaker (avg 171, median 99). For NEW uploads from 26_vivah onward: 1st slot of the day = 07:1xZ (12:4x IST, keep), 2nd slot = 15:3xZ (~21:00 IST, odd minute e.g. 15:27Z) as a test instead of 14:1xZ. Already-scheduled videos (till 3 Jan 2027) are NOT changed. After ~10 days of data compare 21:00 IST vs 19:4x IST and fix the rule. Next slots: 26_vivah 2027-01-04T07:13Z, 27_bodhi-tree 2027-01-04T15:27Z, 28 01-05T07:1xZ, 29 01-05T15:2xZ ...
> HOLD LIFTED 19 Dec: all 40 videos of batch20/batch20b are fixed + fresh-reviewed and pushed — all are safe to upload. (Old note follows.) FIX-SESSION HOLD (16 Dec): all 40 videos of batch20/batch20b are being re-rendered after a visual audit (another session). Do NOT upload any videos/2026-12-14_* or 2026-12-15_* file unless its slug is listed under 'FIXED + re-reviewed' below. Already-scheduled items using old (defective) files: YT 01,02,04,05,06,07,11 and Buffer 01,02,05,06,07,11 — the fix session replaces them.

## FIXED + re-reviewed (safe to upload)
01_ramraja 02_navkalevar 04_chadar 05_mukhauta 10_barren 13_bahubali 21_chidambaram 22_dugong 30_orangutan 31_saanp_seedhi; 17 Dec: 16_andal 06_annapurna 11_haathi 03_jharia 07_bhukamp1897 08_sohra 18_soons 20_ballast 12_bargad 15_kuttanad 17_ghati (files videos/2026-12-14_* / 2026-12-15_* pushed 16 Dec after the fix); 19 Dec: 35_amber 37_yeti 19_zawar 23_hanuman-dhara 24_bar-headed-goose 26_vivah 27_bodhi-tree 28_bhakra-train 33_tiger 34_kuldhara 39_srirangam 40_gol-gumbaz 09_sahasralinga 29_mangalajodi 32_dhanu 36_bagan 38_blind-fish 14_kanyakumari 25_frog  → ALL 40 DONE

## URGENT replacements (old defective YouTube uploads moved to private + publishAt 2027 with title "[OLD – delete]"; user should delete them in Studio)
| slug | old YT id | new YT id | slot (UTC) | IG Buffer |
|---|---|---|---|---|
| 01_ramraja | pMs6MRI7QF8 | giRsIqVJuh4 ✔ (synthetic flag set 17 Dec) | 2026-12-22T07:13Z | 6b1fd830799ad0f88f33f0e8 asset replaced ✔ |
| 02_navkalevar | nJkbMkPbdyk | n1kC-beFwkU ✔ (17 Dec, synthetic set) | 2026-12-22T14:15Z | 6b1fd8319268188c781a7c89 asset replaced ✔ |
| 04_chadar | 0knr-mK10U0 | MCgt4Xf-C5k ✔ (17 Dec, synthetic set) | 2026-12-23T14:17Z | 6b2620ab4d1fecd24a8d7f27 scheduled ✔ (19 Dec) |
| 05_mukhauta | BtRgppobntc | 2y3oEzArih8 ✔ (19 Dec via Windsor, synthetic set) | 2026-12-24T07:13Z | 6b2283621c9b4bb50e176664 asset replaced ✔ |
| 06_annapurna | l0h41O3-QXc | VNBgRnNIE0k ✔ (19 Dec 14:55 IST, synthetic set) | 2026-12-24T15:27Z (moved from 14:15Z on 24 Dec IST as timing test, YT+IG both) | 6b22836372d72990ef2f0ef2 scheduled ✔ (19 Dec) |
| 07_bhukamp1897 | AdLX6MShLBY | gznfUvczZSw ✔ (19 Dec, synthetic set; desc '>' replaced by 'over' — YouTube rejects < >) | 2026-12-26T07:15Z | 6b228363da34eb853dbbbaa0 scheduled ✔ (19 Dec) |
| 11_haathi | vDNereE0_tk | nMEvuc-W8vs ✔ (19 Dec 23:30 IST via Windsor, synthetic set; Zapier still throttled) | 2026-12-30T07:11Z | 6b228364510f451b2dcab334 scheduled ✔ (19 Dec) |
19 Dec 11:45 IST: Zapier youtube_upload_video 429 (throttled) twice; Windsor used for 05 (its 1/day). Buffer now FULL (10 scheduled). Afternoon: Zapier worked again → 06, 07 uploaded; then throttled. Today's YT = 05, 06, 07. 19 Dec 17:46 IST (continue run): 11_haathi retry → Zapier still 'throttled without retry'; Buffer still full → nothing uploaded. 19 Dec 23:30 IST (daily run): Zapier still throttled; 11_haathi uploaded via Windsor. 20 Dec 05:45 IST (continue run): Zapier still 'throttled without retry'; Windsor 1/day already used (resets midnight PT = 13:30 IST) → no YT. Buffer had 8 → IG 03_jharia + 16_andal scheduled (Buffer full again). 20 Dec 11:50 IST (continue run): Zapier works again → YT 03_jharia 4krOATVTqAU, 16_andal Jy9ykpj78Ls, 17_ghati prXZaDkwTWw, 20_ballast D_87XLTabJY, 13_bahubali fXeoc6Wiueg (all private + publishAt as in table, synthetic set) = 5/day cap reached. Buffer still full (10). Next run: 'YouTube pending' table from 10_barren (IG for those once Buffer slots free).
Upload limits: Zapier YouTube ~5/day; Windsor youtube_upload_video only 1/day (free plan). 02 + 04 done 17 Dec; 05 next. Buffer full (10 scheduled) on 17 Dec 05:00 IST.
YouTube cap ~5 uploads/day; Buffer free plan max 10 scheduled IG posts. Planned slots = 2 public/day (12:4x / 19:4x IST).
Metadata: projects/2026-12-14_batch20/<slug>/meta.json (yt_title, yt_desc, tags, ig).
After each YouTube upload: videos PUT part=status containsSyntheticMedia=true. Instagram: same slot as YouTube via Buffer (reel, isAiGenerated true) when a Buffer slot is free.

## VISUAL HOLD — RESOLVED 19 Dec (all re-rendered + re-reviewed). Old note: fresh-reviewer QA of the queued finals still shows SEVERE defects in
03_jharia 04_chadar(IG) 16_andal 17_ghati 20_ballast 08_sohra 09_sahasralinga 10_barren 13_bahubali 14_kanyakumari 15_kuttanad 18_soons 19_zawar
(details: projects/daily/2026-12-16_continue_qa.md). Do NOT upload these until re-rendered and re-reviewed. 12_bargad: minor (stiff raised arm) — fix before upload too.
batch20b (21-40) not re-reviewed yet in this run.

## YouTube pending (planned publishAt)
| slug | publishAt (UTC) | YT file | IG file |
|---|---|---|---|
| 03_jharia ✅ DONE (YT 4krOATVTqAU 20 Dec + IG Buffer 6b271dd8cdca2b4c2a4a86dd) | 2026-12-25T07:11:00Z | videos/2026-12-14_03_jharia_YT.mp4 | videos/2026-12-14_03_jharia_IG.mp4 |
| 16_andal ✅ DONE (YT Jy9ykpj78Ls 20 Dec + IG Buffer 6b271dd8425e7504c46c4aa8) | 2026-12-25T14:13:00Z | videos/2026-12-14_16_andal_YT.mp4 | videos/2026-12-14_16_andal_IG.mp4 |
| 17_ghati (YT prXZaDkwTWw ✔ 20 Dec, synthetic set; IG ✅ Buffer 6b2a69a08c14d634a8630760 22 Dec) | 2026-12-26T14:17:00Z | videos/2026-12-14_17_ghati_YT.mp4 | videos/2026-12-14_17_ghati_IG.mp4 |
| 20_ballast (YT D_87XLTabJY ✔ 20 Dec, synthetic set; IG ✅ Buffer 6b2b13e30e2d6912ecbb6c32 23 Dec) | 2026-12-27T07:19:00Z | videos/2026-12-14_20_ballast_YT.mp4 | videos/2026-12-14_20_ballast_IG.mp4 |
| 13_bahubali (YT fXeoc6Wiueg ✔ 20 Dec, synthetic set; IG ✅ Buffer 6b2bbaed906979cfa9d6c3db 23 Dec) | 2026-12-27T14:11:00Z | videos/2026-12-14_13_bahubali_YT.mp4 | videos/2026-12-14_13_bahubali_IG.mp4 |
| 10_barren (YT qfYBq-6HQ6o ✔ 22 Dec, synthetic set; IG ✅ Buffer 6b2c637a19ced2050a7eb649 24 Dec) | 2026-12-28T07:13:00Z | videos/2026-12-14_10_barren_YT.mp4 | videos/2026-12-14_10_barren_IG.mp4 |
| 09_sahasralinga (YT WULwfrUUsqg ✔ 22 Dec, synthetic set; IG ✅ Buffer 6b2d0d0719ced2050ab33267 24 Dec) | 2026-12-28T14:15:00Z | videos/2026-12-14_09_sahasralinga_YT.mp4 | videos/2026-12-14_09_sahasralinga_IG.mp4 |
| 12_bargad (YT nrqEZp1yknA ✔ 22 Dec, synthetic set; IG ✅ Buffer 6b2db6332b0a8710749b4122 25 Dec) | 2026-12-29T07:17:00Z | videos/2026-12-14_12_bargad_YT.mp4 | videos/2026-12-14_12_bargad_IG.mp4 |
| 14_kanyakumari (YT v3RppnLbJhQ ✔ 22 Dec, synthetic set; IG ✅ Buffer 6b2f36cc9150bd720a84388a 26 Dec) | 2026-12-29T14:19:00Z | videos/2026-12-14_14_kanyakumari_YT.mp4 | videos/2026-12-14_14_kanyakumari_IG.mp4 |
| 15_kuttanad (YT 4q71xCJ-amc ✔ 22 Dec, synthetic set; IG ✅ Buffer 6b2f36cd1190b2fe84dbe058 26 Dec) | 2026-12-30T14:13:00Z | videos/2026-12-14_15_kuttanad_YT.mp4 | videos/2026-12-14_15_kuttanad_IG.mp4 |
| 18_soons ✅ (YT wclszYrrEdo 22 Dec via Windsor, synthetic set; IG ✅ Buffer 6b3089533b7750b7ea491bc8 27 Dec) | 2026-12-31T07:15:00Z | videos/2026-12-14_18_soons_YT.mp4 | videos/2026-12-14_18_soons_IG.mp4 |
| 19_zawar ✅ (YT Z0tic57f0Ls 22 Dec, synthetic set; IG ✅ Buffer 6b308953eecc05c0d3cbffa3 27 Dec) | 2026-12-31T14:17:00Z | videos/2026-12-14_19_zawar_YT.mp4 | videos/2026-12-14_19_zawar_IG.mp4 |
| 08_sohra ✅ (YT zhQGb0EXNk4 22 Dec, synthetic set; IG ✅ Buffer 6b347f13131484acae4f0487 30 Dec) | 2027-01-01T07:19:00Z | videos/2026-12-14_08_sohra_YT.mp4 | videos/2026-12-14_08_sohra_IG.mp4 |

## Instagram pending (YouTube already scheduled; IG not yet)
| slug | IG at (UTC, same as YT) |
|---|---|
(+ every YouTube-pending row above)

## batch20b pending (YT + IG, slots after batch20 queue, from 1 Jan 2027 14:xx)
| slug | YT file | IG file |
|---|---|---|
| 21_chidambaram (YT ulNqwhpfE60 ✔ 23 Dec via Windsor, synthetic set, publishAt 2027-01-01T14:13Z; IG ✅ Buffer 6b31da1365381f754b82a859 28 Dec) | videos/2026-12-15_21_chidambaram_YT.mp4 | videos/2026-12-15_21_chidambaram_IG.mp4 |
| 22_dugong (YT FBGLtu6gCeQ ✔ 23 Dec, synthetic set, publishAt 2027-01-02T07:15Z; IG ✅ Buffer 6b31da1365381f754b82a85b 28 Dec) | videos/2026-12-15_22_dugong_YT.mp4 | videos/2026-12-15_22_dugong_IG.mp4 |
| 23_hanuman-dhara (YT E3mZHNCSnPo ✔ 23 Dec, synthetic, publishAt 2027-01-02T14:17Z; IG ✅ Buffer 6b347f13929979eff796010a 30 Dec) | videos/2026-12-15_23_hanuman-dhara_YT.mp4 | videos/2026-12-15_23_hanuman-dhara_IG.mp4 |
| 24_bar-headed-goose (YT G22G0VIIz_4 ✔ 23 Dec, synthetic, publishAt 2027-01-03T07:11Z; IG ✅ Buffer 6b34e42defeef029cafe3319 30 Dec) | videos/2026-12-15_24_bar-headed-goose_YT.mp4 | videos/2026-12-15_24_bar-headed-goose_IG.mp4 |
| 25_frog (YT mIUknMd7H0M ✔ 23 Dec, synthetic, publishAt 2027-01-03T14:19Z; IG ✅ Buffer 6b353b7a1ce30ac4b7023c44 30 Dec) | videos/2026-12-15_25_frog_YT.mp4 | videos/2026-12-15_25_frog_IG.mp4 |
| 26_vivah (YT dAVAegeST5s ✔ 24 Dec via Windsor, synthetic set, publishAt 2027-01-04T07:13Z; IG ✅ Buffer 6b36373b066df54c82056c03 31 Dec) | videos/2026-12-15_26_vivah_YT.mp4 | videos/2026-12-15_26_vivah_IG.mp4 |
| 27_bodhi-tree (YT kyD-WXJ-fyQ ✔ 24 Dec, synthetic set, publishAt 2027-01-04T15:27Z; IG ✅ Buffer 6b3721e357624d7ef78a92ab 1 Jan) | videos/2026-12-15_27_bodhi-tree_YT.mp4 | videos/2026-12-15_27_bodhi-tree_IG.mp4 |
| 28_bhakra-train (YT aaskEoEiJ7w ✔ 24 Dec, synthetic set, publishAt 2027-01-05T07:13Z; IG ✅ Buffer 6b37890057624d7ef7b102bc 1 Jan) | videos/2026-12-15_28_bhakra-train_YT.mp4 | videos/2026-12-15_28_bhakra-train_IG.mp4 |
| 29_mangalajodi (YT rLqvG-lLc48 ✔ 24 Dec, synthetic set, publishAt 2027-01-05T15:27Z; IG ✅ Buffer 6b38718c85d68a419c913c2e 2 Jan) | videos/2026-12-15_29_mangalajodi_YT.mp4 | videos/2026-12-15_29_mangalajodi_IG.mp4 |
| 30_orangutan (YT oIGr0bAtqMs ✔ 24 Dec, synthetic set, publishAt 2027-01-06T07:11Z; IG ✅ Buffer 6b38dabc4ded4d9c917999e1 2 Jan) | videos/2026-12-15_30_orangutan_YT.mp4 | videos/2026-12-15_30_orangutan_IG.mp4 |
| 31_saanp_seedhi (YT GdZjarWeGXc ✔ 25 Dec via Windsor, synthetic set, publishAt 2027-01-06T15:27Z; IG pending) | videos/2026-12-15_31_saanp_seedhi_YT.mp4 | videos/2026-12-15_31_saanp_seedhi_IG.mp4 |
| 32_dhanu (YT tZdHExaBo0g ✔ 26 Dec via Windsor, synthetic set, publishAt 2027-01-07T07:13Z; IG pending) | videos/2026-12-15_32_dhanu_YT.mp4 | videos/2026-12-15_32_dhanu_IG.mp4 |
| 33_tiger (YT Qq4QkrZxf7Y ✔ 27 Dec via Windsor, synthetic set, publishAt 2027-01-07T15:27Z; IG pending) | videos/2026-12-15_33_tiger_YT.mp4 | videos/2026-12-15_33_tiger_IG.mp4 |
| 34_kuldhara (YT Q5YUpuVCliw ✔ 28 Dec via Windsor, synthetic set, publishAt 2027-01-08T07:13Z; IG pending) | videos/2026-12-15_34_kuldhara_YT.mp4 | videos/2026-12-15_34_kuldhara_IG.mp4 |
| 35_amber | videos/2026-12-15_35_amber_YT.mp4 | videos/2026-12-15_35_amber_IG.mp4 |
| 36_bagan | videos/2026-12-15_36_bagan_YT.mp4 | videos/2026-12-15_36_bagan_IG.mp4 |
| 37_yeti | videos/2026-12-15_37_yeti_YT.mp4 | videos/2026-12-15_37_yeti_IG.mp4 |
| 38_blind-fish | videos/2026-12-15_38_blind-fish_YT.mp4 | videos/2026-12-15_38_blind-fish_IG.mp4 |
| 39_srirangam | videos/2026-12-15_39_srirangam_YT.mp4 | videos/2026-12-15_39_srirangam_IG.mp4 |
| 40_gol-gumbaz | videos/2026-12-15_40_gol-gumbaz_YT.mp4 | videos/2026-12-15_40_gol-gumbaz_IG.mp4 |

## 19 Dec batch pending (YT + IG; fresh visual review PASS; slots after batch20b)
| slug | YT file | IG file |
|---|---|---|
| 01_tanot | videos/2026-12-19_01_tanot_YT.mp4 | videos/2026-12-19_01_tanot_IG.mp4 |
| 02_puri-dhwaja | videos/2026-12-19_02_puri-dhwaja_YT.mp4 | videos/2026-12-19_02_puri-dhwaja_IG.mp4 |
| 03_kuber-karz | videos/2026-12-19_03_kuber-karz_YT.mp4 | videos/2026-12-19_03_kuber-karz_IG.mp4 |
| 04_bhojpur | videos/2026-12-19_04_bhojpur_YT.mp4 | videos/2026-12-19_04_bhojpur_IG.mp4 |
| 05_ganesh-doodh | videos/2026-12-19_05_ganesh-doodh_YT.mp4 | videos/2026-12-19_05_ganesh-doodh_IG.mp4 |
| 06_kanipakam | videos/2026-12-19_06_kanipakam_YT.mp4 | videos/2026-12-19_06_kanipakam_IG.mp4 |
| 07_makardhwaj | videos/2026-12-19_07_makardhwaj_YT.mp4 | videos/2026-12-19_07_makardhwaj_IG.mp4 |
| 08_kiranotsav | videos/2026-12-19_08_kiranotsav_YT.mp4 | videos/2026-12-19_08_kiranotsav_IG.mp4 |
| 09_kanakana-kindi | videos/2026-12-19_09_kanakana-kindi_YT.mp4 | videos/2026-12-19_09_kanakana-kindi_IG.mp4 |
| 10_amarnath | videos/2026-12-19_10_amarnath_YT.mp4 | videos/2026-12-19_10_amarnath_IG.mp4 |
| 13_leh-airport | videos/2026-12-19_13_leh-airport_YT.mp4 | videos/2026-12-19_13_leh-airport_IG.mp4 |
| 11_chenab | videos/2026-12-19_11_chenab_YT.mp4 | videos/2026-12-19_11_chenab_IG.mp4 |
| 12_theemithi | videos/2026-12-19_12_theemithi_YT.mp4 | videos/2026-12-19_12_theemithi_IG.mp4 |
| 14_howrah | videos/2026-12-19_14_howrah_YT.mp4 | videos/2026-12-19_14_howrah_IG.mp4 |
| 15_silkyara | videos/2026-12-19_15_silkyara_YT.mp4 | videos/2026-12-19_15_silkyara_IG.mp4 |
| 16_dras | videos/2026-12-19_16_dras_YT.mp4 | videos/2026-12-19_16_dras_IG.mp4 |
| 18_flying-snake | videos/2026-12-19_18_flying-snake_YT.mp4 | videos/2026-12-19_18_flying-snake_IG.mp4 |
| 19_yellow-frog | videos/2026-12-19_19_yellow-frog_YT.mp4 | videos/2026-12-19_19_yellow-frog_IG.mp4 |
| 20_bhitarkanika-croc | videos/2026-12-19_20_bhitarkanika-croc_YT.mp4 | videos/2026-12-19_20_bhitarkanika-croc_IG.mp4 |
| 17_king-cobra | videos/2026-12-19_17_king-cobra_YT.mp4 | videos/2026-12-19_17_king-cobra_IG.mp4 |

22 Dec ~06:00 IST (continue run): Zapier worked → YT 10_barren, 09_sahasralinga, 12_bargad, 14_kanyakumari, 15_kuttanad uploaded (5/day cap). Buffer still full (10). Next YT: 18_soons (2026-12-31T07:15Z), 19_zawar, 08_sohra, then batch20b/19 Dec batches (slots to be assigned after 1 Jan 2027).

22 Dec ~11:45 IST (continue run 2): Zapier 429 throttled (cap) → 18_soons via Windsor (its 1/day) wclszYrrEdo + synthetic flag set. Buffer full (10/10) → IG pending for 17_ghati, 20_ballast, 13_bahubali, 10_barren, 09_sahasralinga, 12_bargad, 14_kanyakumari, 15_kuttanad, 18_soons (asset for 17_ghati already uploaded to Buffer: 6b2a14d6ffe73299a48dcad9). Next YT: 19_zawar (2026-12-31T14:17Z), 08_sohra (2027-01-01T07:19Z).

22 Dec ~23:15 IST (continue run 3): Zapier worked → YT 19_zawar Z0tic57f0Ls, 08_sohra zhQGb0EXNk4 (+synthetic). IG 17_ghati scheduled in Buffer (10/10 full again). Next YT: batch20b/19 Dec batches need slots from 2027-01-01T14:xxZ (YT cap hit for today: Zapier 7 + Windsor 1 today).

23 Dec ~11:50 IST (continue run): Zapier 429 → 21_chidambaram via Windsor ulNqwhpfE60 (+synthetic). Zapier 429 again for 22_dugong (next slot 2027-01-02T07:15Z). IG 20_ballast scheduled in Buffer (10/10 full again). Next slots: 22_dugong 01-02T07:15Z, 23 01-02T14:17Z, 24 01-03T07:11Z, 25 01-03T14:19Z (25_frog desc: replace < > chars).

23 Dec ~17:40 (continue run 3): Zapier worked → YT 22_dugong, 23_hanuman-dhara, 24_bar-headed-goose, 25_frog (+synthetic). 26_vivah → Zapier 429 (next slot 2027-01-04T07:13Z; Windsor 1/day may be free after 13:30 IST reset, not used this run). IG 13_bahubali scheduled in Buffer (10/10 full again). Next YT: 26_vivah, then 27_bodhi-tree 01-04T14:xxZ…

24 Dec ~05:45 IST (continue run): Zapier 429 again → 26_vivah via Windsor dAVAegeST5s (+synthetic). IG 10_barren scheduled in Buffer (10/10 full again). Next YT: 27_bodhi-tree 2027-01-04T15:27Z, 28 01-05T07:1xZ, 29 01-05T15:2xZ… Next IG: 09_sahasralinga, 12_bargad, 14_kanyakumari…

24 Dec ~18:00 IST (continue run 2): Zapier worked → YT 27_bodhi-tree, 28_bhakra-train, 29_mangalajodi, 30_orangutan (+synthetic); 31_saanp_seedhi → Zapier throttled (next slot 2027-01-06T15:27Z). IG 09_sahasralinga scheduled in Buffer (10/10 full). 20 Dec batch: no stage progress this run. Next YT: 31_saanp_seedhi, 32_dhanu 01-07T07:1xZ, 33_tiger 01-07T15:2xZ… Next IG: 12_bargad, 14_kanyakumari…

25 Dec ~05:50 IST (continue run): Zapier 429 → 31_saanp_seedhi via Windsor GdZjarWeGXc (+synthetic). IG 12_bargad scheduled in Buffer (10/10 full again). Next YT: 32_dhanu 2027-01-07T07:1xZ, 33_tiger 01-07T15:2xZ… Next IG: 14_kanyakumari, 15_kuttanad…

26 Dec ~09:10 IST (daily run): approvals.md empty. Zapier 429 → 32_dhanu via Windsor tZdHExaBo0g (+synthetic via Zapier API). IG 14_kanyakumari + 15_kuttanad scheduled in Buffer (10/10 full). Windsor YouTube analytics quota exhausted (resets midnight PT) → performance.md not refreshed. 02_kalahasti + 03_jagannath-rasoi still awaiting approval → no new video. Next YT: 33_tiger 2027-01-07T15:27Z, 34_kuldhara 01-08T07:1xZ… Next IG: 18_soons, 19_zawar…

27 Dec ~09:15 IST (daily run): approvals.md empty. Zapier 429 → 33_tiger via Windsor Qq4QkrZxf7Y (+synthetic via Zapier API, publishAt 2027-01-07T15:27Z). IG 18_soons + 19_zawar scheduled in Buffer (10/10 full). Windsor YT analytics quota exhausted → performance.md not refreshed. 02_kalahasti + 03_jagannath-rasoi still awaiting approval → no new video. Next YT: 34_kuldhara 2027-01-08T07:1xZ, 35_amber 01-08T15:2xZ… Next IG: 21_chidambaram, 22_dugong…

28 Dec ~09:10 IST (daily run): approvals.md empty. Zapier 429 → 34_kuldhara via Windsor Q5YUpuVCliw (+synthetic via Zapier API, publishAt 2027-01-08T07:13Z). IG 21_chidambaram + 22_dugong scheduled in Buffer (10/10 full). Windsor YT analytics quota exhausted → performance.md not refreshed. Videos still awaiting approval → no new video. Next YT: 35_amber 2027-01-08T15:27Z, 36_bagan 01-09T07:1xZ… Next IG: 23_hanuman-dhara, 24_bar-headed-goose…

28 Dec ~16:00 IST (user-approved loop batch, old flat style; user said 'approval de raha hu ... vo upload kar do', 02-10 only; 01_padmanabha NOT approved): Zapier worked, 5/day cap reached → YT 02_manikaran CCcHE_rdVTA (2027-01-08T15:23Z), 03_gue_mummy uSu2sIqkjEs (01-09T07:11Z), 04_rameswaram YHH32Y1iOWM (01-09T15:25Z), 05_tehri_dam JA25ON5cqXs (01-10T07:13Z), 06_gidh WM4oYo0nmyg (01-10T15:27Z); all private+publishAt, synthetic flag set. STILL TO UPLOAD (approved, yes recorded): 07_dwarka_jhanda, 08_ranakpur, 09_nilgiri_rack, 10_saanp_katna → next free slots from 2027-01-11T07:1xZ. IG for 02-10 pending (Buffer 10/10 full). Lemo-style versions exist in /home/claude/lemo/<slug>/final.mp4 for 01,02,03,04,05,06,07,09 (08 and 10 unfinished); NOT approved, NOT uploaded.

28 Dec ~17:30 IST — LEMO-STYLE VERSIONS (user approved: 'editing achii hai, bg music jyada tha, fix karke sare upload task me dal do'). BG music lowered (music_gain x0.4, bed x0.5, duck +4 dB), remixed; files = videos/2026-12-28_<slug>_LEMO.mp4 (same file for YT and IG; loop video, no subscribe line). yes recorded in approvals.md as <slug>_LEMO. Upload order: 01_padmanabha_LEMO (no old version exists), 07_dwarka_jhanda_LEMO, 08_ranakpur_LEMO, 09_nilgiri_rack_LEMO, 10_saanp_katna_LEMO, then 02..06 _LEMO (these topics already uploaded in old style 8-10 Jan 2027 slots — same story twice; user knows). Old-style 07-10 (videos/2026-12-27_*_YT.mp4) are ALSO approved but NOT yet uploaded: upload after the LEMO ones, only if user has not said to skip them (open question to user about duplicates). Titles/desc/tags = projects/daily/2026-12-27_loop/<slug>/meta.json (same). Slots: after 2027-01-10T15:27Z, 5/day Zapier, Windsor fallback 1/day. IG: Buffer 10/10 full → schedule as slots free.

28 Dec ~22:30 IST — LEMO_SHORT VERSIONS (user: 'Changes kar do sare videos me'). REPLACES the long *_LEMO.mp4 files: do NOT upload the long ones. New files: videos/2026-12-28_<slug>_LEMO_SHORT_YT.mp4 (on-screen सब्सक्राइब) and _LEMO_SHORT_IG.mp4 (on-screen फ़ॉलो), 39-47 s, first/last line and loop unchanged, same voice (0 credits). STATUS: AWAITING USER APPROVAL; upload only after a recorded 'yes <slug>_LEMO_SHORT' in approvals.md. Open questions to the user: old-style 02-06 already scheduled 8-10 Jan (same stories) and old-style 07-10 approved but not uploaded; ask before uploading a second version of the same story. Edit script + line timings: projects/daily/2026-12-28_lemo/short/ . Metadata = projects/daily/2026-12-27_loop/<slug>/meta.json (strip agent notes).

28 Dec (evening): LEMO_SHORT audio remixed after user feedback (music/SFX too loud). Same file names, replaced in place; voice now ~19 dB above music+SFX (was about equal). Still AWAITING USER APPROVAL.

## LEMO_SHORT — APPROVED 28 Dec 16:44Z ('Approved'). UPLOAD THESE FIRST, before 35_amber and the 19 Dec batch
Files: YT videos/2026-12-28_<slug>_LEMO_SHORT_YT.mp4, IG ..._LEMO_SHORT_IG.mp4. Titles/desc/tags/ig = projects/daily/2026-12-27_loop/<slug>/meta.json. Slots are RESERVED (use exactly these; 35_amber onward start 2027-01-22T15:27Z). Before uploading a slug, check this table AND the channel uploads list so nothing is uploaded twice. Never upload old-style 02-10 or long *_LEMO.mp4.
Old-style YouTube copies unscheduled 28 Dec (now plain private, not deleted): CCcHE_rdVTA uSu2sIqkjEs YHH32Y1iOWM JA25ON5cqXs WM4oYo0nmyg — ignore them.
| slug | slot UTC (YT = IG) | YT id | IG Buffer id |
|---|---|---|---|
| 02_manikaran | 2027-01-08T15:23Z | S1jtg3PtdoA (watermarked, synthetic set, thumb OK) | 6b32926461da62bb5d18c3ca |
| 03_gue_mummy | 2027-01-09T07:11Z | MUmh40RJrpQ (synthetic set, thumb OK) | 6b329265342c77b881399577 |
| 04_rameswaram | 2027-01-09T15:25Z | sxTbdPQUzJ4 (synthetic set, thumb OK) | PENDING |
| 05_tehri_dam | 2027-01-10T07:13Z | WcbEnfSjvwY (synthetic set, thumb OK) | PENDING |
| 06_gidh | 2027-01-10T15:27Z | iVzqE68p5HM (synthetic set, thumb OK) | PENDING |
| 01_padmanabha | 2027-01-11T07:11Z | _OA8dHghFis (synthetic set, thumb OK) | PENDING |
| 07_dwarka_jhanda | 2027-01-11T15:23Z | n6Pof797Qws (Windsor, synthetic set, thumb OK) | PENDING |
| 08_ranakpur | 2027-01-12T07:13Z | xARYD8HRXRk (synthetic set, thumb OK) | PENDING |
| 09_nilgiri_rack | 2027-01-12T15:27Z | mLZUkIbWzO4 (synthetic set, thumb OK) | PENDING |
| 10_saanp_katna | 2027-02-07T07:11Z | F182ycxJOlI (synthetic set, thumb OK) | PENDING |
28 Dec 21:05Z WATERMARK (user: 'Sabne water mark laga kar upload task me dal do'): all LEMO_SHORT, kailash/tirupati/kamrunag and the 15 new films now carry the channel watermark, same file names. IG 02 and 03 in Buffer already swapped to the watermarked video (same ids, same slots).
DONE 30 Dec: 02_manikaran re-uploaded with watermark (S1jtg3PtdoA). Old -nGqI_bzxxA is now plain private, no publishAt, not deleted: ignore it.
30 Dec (user 'Yes' to 'yes 02_kalahasti?'): 02_kalahasti APPROVED (approvals.md). Zapier throttled -> not uploaded yet. UPLOAD NEXT RUN: files videos/2026-12-20_02_kalahasti_{YT,IG}.mp4, meta projects/daily/2026-12-20_batch/02_kalahasti/meta.json, planned slot 2027-02-04T07:13Z (after 35-40 + 19 Dec batch; adjust if free earlier, festival days take priority), then synthetic flag; IG later same day via Buffer.
30 Dec 03:47Z (daily run): watermark OK on 08_ranakpur; Zapier YT throttled again, Windsor 1/day used 29 Dec, Windsor analytics quota also exhausted -> nothing uploaded, performance.md not refreshed. 02_kalahasti still awaiting approval (reminder already sent) -> no new video. Next YT: 08_ranakpur 2027-01-12T07:13Z. IG: 08_sohra + 23_hanuman-dhara scheduled in Buffer (10/10 full again); next IG: 24_bar-headed-goose 01-03T07:11Z.
30 Dec 11:00Z: uploaded 08, 09, 10, 02 (watermarked), kailash (Zapier, 5 = cap), all with thumbnails. WINDSOR CHANGED: now only 1 YouTube upload a WEEK (resets Monday midnight Pacific), used for this week. Next try 31 Dec 11:04Z: tirupati, kamrunag, then the 15 films. Buffer 10/10; next reel = 25_frog 01-03T14:19Z.
29 Dec 10:50Z: uploaded 03, 04, 05, 06, 01 (Zapier, 5 = cap) and 07 (Windsor), all with thumbnails. Zapier throttled at the 6th. Next try 30 Dec 10:57Z. Buffer IG: 9 of 10 used, the free slot is kept for the 2-7 Jan reels.
29 Dec 02:04Z: user said 'Approved' again after seeing the watermarked files. One try for 03 at 02:06Z: Zapier throttled, nothing uploaded (yesterday's uploads were 10:24-10:25Z and 16:45Z).
28 Dec 16:45Z: Zapier YouTube throttled (5 used this morning), Windsor used for 02. Buffer 10/10 full after 02+03.

## THREE NEW LEMO FILMS - APPROVED 28 Dec 18:46Z ('Approved'). Upload AFTER the 10 LEMO_SHORT, BEFORE 35_amber
Files: videos/2026-12-29_<name>_LEMO_YT.mp4 and _IG.mp4 (name = kailash, tirupati, kamrunag). Metadata (already cleaned, use as is): projects/daily/2026-12-28_lemo/three/<name>/meta.json. Slots are RESERVED. Set synthetic/AI flags. Check this table and the channel uploads list first so nothing is uploaded twice.
| slug | slot UTC (YT = IG) | YT id | IG Buffer id |
|---|---|---|---|
| kailash_LEMO | 2027-01-13T15:27Z | VVvnkgUr9Kg (synthetic set, thumb OK) | PENDING |
| tirupati_LEMO | 2027-02-07T15:23Z | PENDING | PENDING |
| kamrunag_LEMO | 2027-01-14T15:23Z | 0HCNWU3EBHY (synthetic set, thumb OK) | PENDING |
Looks used: kailash low-poly 3D dawn; tirupati 80s cel anime; kamrunag paper lantern teal/gold.


## 15 NEW LEMO FILMS - APPROVED 28 Dec 20:25Z ('Sabne water mark laga kar upload task me dal do'). Upload AFTER kamrunag_LEMO, BEFORE 35_amber
Files: videos/2026-12-29_<name>_LEMO_YT.mp4 and _IG.mp4. Metadata (use as is): projects/daily/2026-12-28_lemo/three/<name>/meta.json. Slots are RESERVED. Set synthetic/AI flags. Check this table and the channel uploads list first so nothing is uploaded twice.
WATERMARK RULE: before ANY upload of a *_LEMO or *_LEMO_SHORT file, look at one frame: the logo + भूले किस्से chip must be top-left. No chip = do not upload that file yet.
| slug | slot UTC (YT = IG) | YT id | IG Buffer id |
|---|---|---|---|
| jakhu_LEMO | 2027-02-08T07:13Z | PENDING | PENDING |
| plane_LEMO | 2027-02-08T15:27Z | PENDING | PENDING |
| gharial_LEMO | 2027-01-16T07:13Z | wo1M1uR31_0 (synthetic set, thumb OK) | PENDING |
| omkar_LEMO | 2027-01-16T15:27Z | UTU8tnyDOwQ (synthetic set, thumb OK) | PENDING |
| metro_LEMO | 2027-01-17T07:11Z | jyK9JMBCPCY (synthetic set, thumb OK) | PENDING |
| frog_LEMO | 2027-01-17T15:23Z | k8NHxj3zYJU (synthetic set, thumb OK) | PENDING |
| kotil_LEMO | 2027-01-18T07:13Z | SEXVEebDk04 (synthetic set, thumb OK) | PENDING |
| atal_LEMO | 2027-01-18T15:27Z | yJ2g79Vjzms (synthetic set, thumb OK) | PENDING |
| cat_LEMO | 2027-01-19T07:11Z | V0NqGFAo38o (synthetic set, thumb OK) | PENDING |
| ekamb_LEMO | 2027-01-19T15:23Z | TJSh7v1fHXg (synthetic set, thumb OK) | PENDING |
| statue_LEMO | 2027-01-20T07:13Z | aYwQH0tfNUg (synthetic set, thumb OK) | PENDING |
| uchchi_LEMO | 2027-01-20T15:27Z | 7qD73qfGEbw (synthetic set, thumb OK) | PENDING |
| rajgir_LEMO | 2027-01-21T07:11Z | PENDING | PENDING |
| tungnath_LEMO | 2027-01-21T15:23Z | PENDING | PENDING |
| mumbai_LEMO | 2027-02-09T07:11Z | PENDING | PENDING |
Slots of 35_amber onward: see EXACT SLOTS table in the festival section (30 Dec).

## THUMBNAILS (29 Dec) - APPROVED by the user 05:51Z ('Dal do')
videos/thumbs/<slug>.jpg (1080x1920) for the 10 LEMO_SHORT (01_padmanabha ... 10_saanp_katna), kailash, tirupati, kamrunag and the 15 new films (same short names as the slugs).
AFTER EVERY YouTube upload of one of these: once processing is finished (videos.list processingDetails.processingStatus = succeeded; wait a few minutes) call Zapier youtube_update_video_thumbnail with video_id and thumbnail = https://raw.githubusercontent.com/imsunilpandit/bhoolekisse-videos/main/videos/thumbs/<slug>.jpg. The reply must contain shortsAspectRatio 1080x1920. Then add 'thumb OK' next to the YouTube id in the table. If it fails, retry in the next run; never re-upload the video for it.
Test 29 Dec 05:52Z on 02_manikaran (-nGqI_bzxxA): accepted, thumb OK. Set it again on the watermarked re-upload.
Instagram: Buffer cannot take a separate cover image.


## 20 FESTIVAL FILMS (30 Dec 2026) - APPROVED by the user 30 Dec 17:11 London (YouTube + Instagram)
User rule 30 Dec: festival videos go out ON the festival day (YouTube and Instagram same day, YouTube may be first, Instagram after).
Files: videos/2026-12-30_<slug>_FEST_YT.mp4 and _IG.mp4 (watermarked). Metadata: projects/daily/2026-12-30_festival/<slug>/meta.json. Thumbnails: videos/thumbs/<slug>.jpg.
After approval: the festival film takes the slot below. The film that had that slot moves to the first free slot after the old queue ends (10_saanp_katna = F182ycxJOlI is already scheduled on YouTube for 2027-01-13T07:11Z: move it with videos.update publishAt; its reel moves too). Old-queue films skip every slot listed here.
| slug | slot UTC (YT; IG same slot or later that day) | day | slot was | YT id | IG id |
|---|---|---|---|---|---|
| lohri_FEST | 2027-01-13T07:11Z | लोहड़ी | 10_saanp_katna | avbSXC4Qe-Y (synthetic set, thumb OK) | - |
| til_FEST | 2027-01-14T07:11Z | मकर संक्रांति (सूर्य-शनि) | tirupati | Tmk8xhDVj7I (synthetic set, thumb OK) | - |
| ganga_FEST | 2027-01-15T07:11Z | मकर संक्रांति स्नान | jakhu | 71eoCXRW0jY (synthetic set, thumb OK) | - |
| baba_FEST | 2027-01-15T15:23Z | Army Day | plane | CqTP9qYSDFw (synthetic set, thumb OK) | - |
| palani_FEST | 2027-01-22T07:13Z | Thaipusam | mumbai | - | - |
| netaji_FEST | 2027-01-23T07:11Z | नेताजी जयंती | old queue | - | - |
| sakat_FEST | 2027-01-25T07:13Z | सकट चौथ | old queue | - | - |
| samvidhan_FEST | 2027-01-26T07:11Z | गणतंत्र दिवस | old queue | - | - |
| vat_FEST | 2027-02-06T07:13Z | मौनी अमावस्या | free/old queue | - | - |
| morgaon_FEST | 2027-02-10T07:11Z | गणेश जयंती | free | - | - |
| saraswati_FEST | 2027-02-11T07:13Z | वसंत पंचमी | free | - | - |
| arasa_FEST | 2027-02-13T07:11Z | रथ सप्तमी | free | - | - |
| narmada_FEST | 2027-02-13T15:23Z | नर्मदा जयंती | free | - | - |
| bhishma_FEST | 2027-02-14T07:13Z | भीष्म अष्टमी | free | - | - |
| hirkani_FEST | 2027-02-19T07:11Z | शिवाजी जयंती | free | - | - |
| raman_FEST | 2027-02-28T07:13Z | विज्ञान दिवस | free | - | - |
| gir_FEST | 2027-03-03T07:11Z | वन्यजीव दिवस | free | - | - |
| kedar_FEST | 2027-03-05T07:13Z | महाशिवरात्रि (पहले दिन) | free | - | - |
| mahakal_FEST | 2027-03-06T07:11Z | महाशिवरात्रि | free | - | - |
| phalen_FEST | 2027-03-21T07:13Z | होलिका दहन | free | - | - |

### EXACT SLOTS (30 Dec 17:15Z) - UPLOAD ORDER = THIS LIST, top to bottom, on every run (replaces all older orders and start dates)
Before uploading check this list and the channel uploads. Write the YT id / IG id here when done. Festival thumbnails: videos/thumbs/<slug without _FEST>.jpg. Synthetic flag and thumbnail after every upload. Instagram same slot via Buffer (nearest date first).
_JAN films (20, user said yes on 1 Jan 2027 to schedule them without viewing first): video videos/2027-01-01_<slug without _JAN>_JAN_YT.mp4 (Instagram: _IG.mp4), text projects/daily/2027-01-01_batch/<slug without _JAN>/meta.json (yt_title, yt_desc, tags, ig), thumbnail videos/thumbs/<slug without _JAN>.jpg. lathmar, sparrow, devi, tilak are for their special day: do not move them.
_FEB films (22, user asked on 1 Jan 2027 to make and schedule them; approved without viewing first): video videos/2027-01-01_<slug without _FEB>_FEB_YT.mp4 (Instagram: _IG.mp4), text projects/daily/2027-01-01_batch2/<slug without _FEB>/meta.json (yt_title, yt_desc, tags, ig), thumbnail videos/thumbs/<slug without _FEB>.jpg. khejri (Women's Day), barbarik (Khatu Phalgun mela), gangajal (World Water Day), anjana (Hanuman Jayanti) are for their special day: do not move them.

| slot UTC (YT = IG) | slug | YT id | IG id |
|---|---|---|---|
| 2027-01-13T07:11Z | lohri_FEST | avbSXC4Qe-Y (synthetic set, thumb OK) | - |
| 2027-01-14T07:11Z | til_FEST | Tmk8xhDVj7I (synthetic set, thumb OK) | - |
| 2027-01-14T15:23Z | kamrunag_LEMO | 0HCNWU3EBHY (synthetic set, thumb OK) | - |
| 2027-01-15T07:11Z | ganga_FEST | 71eoCXRW0jY (synthetic set, thumb OK) | - |
| 2027-01-15T15:23Z | baba_FEST | CqTP9qYSDFw (synthetic set, thumb OK) | - |
| 2027-01-16T07:13Z | gharial_LEMO | wo1M1uR31_0 (synthetic set, thumb OK) | - |
| 2027-01-16T15:27Z | omkar_LEMO | UTU8tnyDOwQ (synthetic set, thumb OK) | - |
| 2027-01-17T07:11Z | metro_LEMO | jyK9JMBCPCY (synthetic set, thumb OK) | - |
| 2027-01-17T15:23Z | frog_LEMO | k8NHxj3zYJU (synthetic set, thumb OK) | - |
| 2027-01-18T07:13Z | kotil_LEMO | SEXVEebDk04 (synthetic set, thumb OK) | - |
| 2027-01-18T15:27Z | atal_LEMO | yJ2g79Vjzms (synthetic set, thumb OK) | - |
| 2027-01-19T07:11Z | cat_LEMO | V0NqGFAo38o (synthetic set, thumb OK) | - |
| 2027-01-19T15:23Z | ekamb_LEMO | TJSh7v1fHXg (synthetic set, thumb OK) | - |
| 2027-01-20T07:13Z | statue_LEMO | aYwQH0tfNUg (synthetic set, thumb OK) | - |
| 2027-01-20T15:27Z | uchchi_LEMO | 7qD73qfGEbw (synthetic set, thumb OK) | - |
| 2027-01-21T07:11Z | rajgir_LEMO | - | - |
| 2027-01-21T15:23Z | tungnath_LEMO | - | - |
| 2027-01-22T07:13Z | palani_FEST | - | - |
| 2027-01-22T15:23Z | 35_amber | - | - |
| 2027-01-23T07:11Z | netaji_FEST | - | - |
| 2027-01-23T15:27Z | 36_bagan | - | - |
| 2027-01-24T07:11Z | 37_yeti | - | - |
| 2027-01-24T15:23Z | 38_blind-fish | - | - |
| 2027-01-25T07:13Z | sakat_FEST | - | - |
| 2027-01-25T15:27Z | 39_srirangam | - | - |
| 2027-01-26T07:11Z | samvidhan_FEST | - | - |
| 2027-01-26T15:23Z | 40_gol-gumbaz | - | - |
| 2027-01-27T07:13Z | 01_tanot | - | - |
| 2027-01-27T15:27Z | 02_puri-dhwaja | - | - |
| 2027-01-28T07:11Z | 03_kuber-karz | - | - |
| 2027-01-28T15:23Z | 04_bhojpur | - | - |
| 2027-01-29T07:13Z | 05_ganesh-doodh | - | - |
| 2027-01-29T15:27Z | 06_kanipakam | - | - |
| 2027-01-30T07:11Z | 07_makardhwaj | - | - |
| 2027-01-30T15:23Z | 08_kiranotsav | - | - |
| 2027-01-31T07:13Z | 09_kanakana-kindi | - | - |
| 2027-01-31T15:27Z | 10_amarnath | - | - |
| 2027-02-01T07:11Z | 13_leh-airport | - | - |
| 2027-02-01T15:23Z | 11_chenab | - | - |
| 2027-02-02T07:13Z | 12_theemithi | - | - |
| 2027-02-02T15:27Z | 14_howrah | - | - |
| 2027-02-03T07:11Z | 15_silkyara | - | - |
| 2027-02-03T15:23Z | 16_dras | - | - |
| 2027-02-04T07:13Z | 02_kalahasti | - | - |
| 2027-02-04T15:27Z | 18_flying-snake | - | - |
| 2027-02-05T07:11Z | 19_yellow-frog | - | - |
| 2027-02-05T15:23Z | 20_bhitarkanika-croc | - | - |
| 2027-02-06T07:13Z | vat_FEST | - | - |
| 2027-02-06T15:27Z | 17_king-cobra | - | - |
| 2027-02-07T15:23Z | tirupati_LEMO | - | - |
| 2027-02-08T07:13Z | jakhu_LEMO | - | - |
| 2027-02-08T15:27Z | plane_LEMO | - | - |
| 2027-02-09T07:11Z | mumbai_LEMO | - | - |
| 2027-02-09T15:23Z | kakan_JAN | - | - |
| 2027-02-10T07:11Z | morgaon_FEST | - | - |
| 2027-02-10T15:27Z | chirbatti_JAN | - | - |
| 2027-02-11T07:13Z | saraswati_FEST | - | - |
| 2027-02-11T15:23Z | nidhi_JAN | - | - |
| 2027-02-12T07:13Z | kodinhi_JAN | - | - |
| 2027-02-12T15:27Z | unakoti_JAN | - | - |
| 2027-02-13T07:11Z | arasa_FEST | - | - |
| 2027-02-13T15:23Z | narmada_FEST | - | - |
| 2027-02-14T07:13Z | bhishma_FEST | - | - |
| 2027-02-14T15:27Z | kolar_JAN | - | - |
| 2027-02-15T07:11Z | bullet_JAN | - | - |
| 2027-02-15T15:23Z | jal_JAN | - | - |
| 2027-02-16T07:13Z | badri_JAN | - | - |
| 2027-02-16T15:27Z | mawph_JAN | - | - |
| 2027-02-17T07:11Z | metro0_JAN | - | - |
| 2027-02-17T15:23Z | bhangarh_JAN | - | - |
| 2027-02-18T07:13Z | shetti_JAN | - | - |
| 2027-02-18T15:27Z | baan_JAN | - | - |
| 2027-02-19T07:11Z | hirkani_FEST | - | - |
| 2027-02-19T15:23Z | kurinji_JAN | - | - |
| 2027-02-20T07:13Z | mitaoli_JAN | - | - |
| 2027-02-20T15:27Z | oont_FEB | - | - |
| 2027-02-21T07:11Z | kokkare_FEB | - | - |
| 2027-02-21T15:23Z | visa_FEB | - | - |
| 2027-02-22T07:13Z | kedarg_FEB | - | - |
| 2027-02-22T15:27Z | lakh_FEB | - | - |
| 2027-02-23T07:11Z | ulte_FEB | - | - |
| 2027-02-23T15:23Z | xmark_FEB | - | - |
| 2027-02-24T07:13Z | hargila_FEB | - | - |
| 2027-02-24T15:27Z | hawamahal_FEB | - | - |
| 2027-02-25T07:11Z | jawai_FEB | - | - |
| 2027-02-25T15:23Z | thimma_FEB | - | - |
| 2027-02-26T07:13Z | rasoi_FEB | - | - |
| 2027-02-26T15:27Z | cobra_FEB | - | - |
| 2027-02-27T07:11Z | namak_FEB | - | - |
| 2027-02-27T15:23Z | chandan_FEB | - | - |
| 2027-02-28T07:13Z | raman_FEST | - | - |
| 2027-02-28T15:27Z | saras_FEB | - | - |
| 2027-03-01T07:11Z | yaganti_FEB | - | - |
| 2027-03-02T07:13Z | stri_FEB | - | - |
| 2027-03-03T07:11Z | gir_FEST | - | - |
| 2027-03-05T07:13Z | kedar_FEST | - | - |
| 2027-03-06T07:11Z | mahakal_FEST | - | - |
| 2027-03-08T07:13Z | khejri_FEB | - | - |
| 2027-03-17T07:11Z | lathmar_JAN | - | - |
| 2027-03-18T07:13Z | barbarik_FEB | - | - |
| 2027-03-20T07:13Z | sparrow_JAN | - | - |
| 2027-03-21T07:13Z | phalen_FEST | - | - |
| 2027-03-22T07:13Z | gangajal_FEB | - | - |
| 2027-04-07T07:11Z | devi_JAN | - | - |
| 2027-04-15T07:11Z | tilak_JAN | - | - |
| 2027-04-20T07:13Z | anjana_FEB | - | - |

30 Dec 17:16Z: 10_saanp_katna (F182ycxJOlI) moved on YouTube to 2027-02-07T07:11Z. lohri_FEST upload tried: Zapier throttled (5 used at 10:58Z), nothing uploaded. Next try 31 Dec 11:04Z from the top of EXACT SLOTS.
31 Dec 03:50Z: lohri_FEST upload tried: Zapier throttled again (5 used 30 Dec 10:58Z, window not reset). Windsor YT daily quota used up. Buffer 10/10 full. Analytics skipped (Windsor quota). No new video made: ~60 approved films already queued. Next try from top of EXACT SLOTS after 11:04Z.
31 Dec 11:06Z: uploaded lohri, til, kamrunag, ganga, baba (Zapier, 5 = cap), synthetic flag + thumbnails set. IG 26_vivah scheduled (Buffer 10/10 full). Next YT try after 1 Jan 11:07Z: gharial_LEMO. Next IG: 27_bodhi-tree 01-04T15:27Z.

1 Jan 03:47Z run: Zapier youtube_upload_video (gharial_LEMO) throttled again (window from 31 Dec 11:06Z). Windsor YT quota used up (resets 08:00Z) and Windsor analytics blocked by the same quota. IG 27_bodhi-tree scheduled in Buffer (10/10 full). No new video: ~60 approved films already queued. Next YT try after 1 Jan 11:07Z: gharial_LEMO (2027-01-16T07:13Z). Next IG: 28_bhakra-train 01-05T07:13Z.

1 Jan 11:08Z (daily upload run): uploaded gharial, omkar, metro, frog, kotil _LEMO (Zapier, 5 = cap), synthetic flag + thumbnails set. IG 28_bhakra-train scheduled for 01-05T07:13Z (Buffer 10/10 full). Next YT try after 2 Jan 11:10Z: atal_LEMO (2027-01-18T15:27Z). Next IG: 29_mangalajodi 01-05T15:27Z.

2 Jan 03:40Z (daily run): Zapier youtube_upload_video (atal_LEMO) throttled again (window from 1 Jan 11:08Z). Windsor YT quota used up, analytics skipped. IG 29_mangalajodi scheduled in Buffer for 01-05T15:27Z (Buffer now 10/10 full). No new video: nothing awaiting approval but ~80 approved films are already queued through April. Next YT try after 2 Jan 11:10Z: atal_LEMO (2027-01-18T15:27Z). Next IG: 30_orangutan 01-06T07:11Z.

2 Jan 11:15Z (daily upload run): uploaded atal, cat, ekamb, statue, uchchi _LEMO (Zapier, 5 = cap), synthetic flag + thumbnails set. IG 30_orangutan scheduled for 01-06T07:11Z (Buffer 10/10 full). Next YT try after 3 Jan 11:12Z: rajgir_LEMO (2027-01-21T07:11Z). Next IG: 31_saanp_seedhi 01-06T15:27Z.
