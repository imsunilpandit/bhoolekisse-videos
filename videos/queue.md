# Upload queue (drain this first every run)
YouTube cap ~5 uploads/day; Buffer free plan max 10 scheduled IG posts. Planned slots = 2 public/day (12:4x / 19:4x IST).
Metadata: projects/2026-12-14_batch20/<slug>/meta.json (yt_title, yt_desc, tags, ig).
After each YouTube upload: videos PUT part=status containsSyntheticMedia=true. Instagram: same slot as YouTube via Buffer (reel, isAiGenerated true) when a Buffer slot is free.

## YouTube pending (planned publishAt)
| slug | publishAt (UTC) | YT file | IG file |
|---|---|---|---|
| 03_jharia | 2026-12-25T07:11:00Z | videos/2026-12-14_03_jharia_YT.mp4 | videos/2026-12-14_03_jharia_IG.mp4 |
| 16_andal | 2026-12-25T14:13:00Z | videos/2026-12-14_16_andal_YT.mp4 | videos/2026-12-14_16_andal_IG.mp4 |
| 07_bhukamp1897 | 2026-12-26T07:15:00Z | videos/2026-12-14_07_bhukamp1897_YT.mp4 | videos/2026-12-14_07_bhukamp1897_IG.mp4 |
| 17_ghati | 2026-12-26T14:17:00Z | videos/2026-12-14_17_ghati_YT.mp4 | videos/2026-12-14_17_ghati_IG.mp4 |
| 20_ballast | 2026-12-27T07:19:00Z | videos/2026-12-14_20_ballast_YT.mp4 | videos/2026-12-14_20_ballast_IG.mp4 |
| 13_bahubali | 2026-12-27T14:11:00Z | videos/2026-12-14_13_bahubali_YT.mp4 | videos/2026-12-14_13_bahubali_IG.mp4 |
| 10_barren | 2026-12-28T07:13:00Z | videos/2026-12-14_10_barren_YT.mp4 | videos/2026-12-14_10_barren_IG.mp4 |
| 09_sahasralinga | 2026-12-28T14:15:00Z | videos/2026-12-14_09_sahasralinga_YT.mp4 | videos/2026-12-14_09_sahasralinga_IG.mp4 |
| 12_bargad | 2026-12-29T07:17:00Z | videos/2026-12-14_12_bargad_YT.mp4 | videos/2026-12-14_12_bargad_IG.mp4 |
| 14_kanyakumari | 2026-12-29T14:19:00Z | videos/2026-12-14_14_kanyakumari_YT.mp4 | videos/2026-12-14_14_kanyakumari_IG.mp4 |
| 11_haathi | 2026-12-30T07:11:00Z | videos/2026-12-14_11_haathi_YT.mp4 | videos/2026-12-14_11_haathi_IG.mp4 |
| 15_kuttanad | 2026-12-30T14:13:00Z | videos/2026-12-14_15_kuttanad_YT.mp4 | videos/2026-12-14_15_kuttanad_IG.mp4 |
| 18_soons | 2026-12-31T07:15:00Z | videos/2026-12-14_18_soons_YT.mp4 | videos/2026-12-14_18_soons_IG.mp4 |
| 19_zawar | 2026-12-31T14:17:00Z | videos/2026-12-14_19_zawar_YT.mp4 | videos/2026-12-14_19_zawar_IG.mp4 |
| 08_sohra | 2027-01-01T07:19:00Z | videos/2026-12-14_08_sohra_YT.mp4 | videos/2026-12-14_08_sohra_IG.mp4 |

## Instagram pending (YouTube already scheduled; IG not yet)
| slug | IG at (UTC, same as YT) |
|---|---|
| 04_chadar | 2026-12-23T14:17:00Z |
| 05_mukhauta | 2026-12-24T07:13:00Z |
| 06_annapurna | 2026-12-24T14:15:00Z |
(+ every YouTube-pending row above)
