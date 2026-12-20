# Script brief — Bhoole Kisse daily batch 20 Dec 2026 (for script sub-agents)
Channel: "भूले किस्से / Bhoole Kisse" — Hindi YouTube Shorts + Instagram Reels about forgotten/amazing stories of India. Repo: /home/claude/bhoolekisse-videos (git, do NOT commit or push — the main session does that).

## Your job per slug
Research the topic with WebSearch (mode standard; "extended" only if thin) and write 3 files into
/home/claude/bhoolekisse-videos/projects/daily/2026-12-20_batch/<slug>/ :
1. `<slug>.tts.txt` — the ElevenLabs text (format below)
2. `meta.json` — keys: yt_title, yt_desc, tags (list, 10-14), ig (Instagram caption)
3. `metadata.md` — topic line ("follows: <top video/type from analytics>"), the script, sources with URLs + which fact each supports, "YouTube policy check: OK" line with title/CTA variation, and an asset licence table (voice ElevenLabs paid plan; visuals drawn in code; music/SFX synthesized locally; fonts Fontsource OFL; Three.js MIT).
Look at examples first: projects/2026-12-15_batch20b/40_gol-gumbaz/ (tts.txt, meta.json, metadata.md) and projects/2026-12-14_batch20/16_andal/. Analytics: projects/daily/2026-12-20_analytics.md.
If a topic cannot be verified with at least 2 decent sources, or is already done (check /home/claude/bhoolekisse-videos/topics_done.md), replace it with another topic of the SAME type, keep the slug number, choose a new short slug name, and say so in your report.

## TTS file format (STRICT — a script parses it)
- Devanagari Hindi, numbers written in words (e.g. "उन्नीस सौ पैंसठ", "तीन हज़ार"), no digits, no English letters.
- One script line per paragraph, blank line between lines. Each line may start with ONE eleven_v4 tag in lowercase brackets: [dramatic] [tense] [suspenseful] [mysterious] [whispering] [curious] [excited] [calm] [serious] [warm]. No other brackets anywhere.
- Phrase breaks are made by "," "।" "!" "?" and "..." — keep phrases 2-8 words.
- Structure (YT part, 13-15 lines, body ~110-130 words before the CTA lines):
  1-3: three shocks, line 1 is the shock hook (≤ 3 s spoken, the most impossible/strongest fact), 2nd and 3rd shocks BEFORE the place name.
  4: place/name reveal ("ये है ... का ...").
  5: one quick context line ("कहते हैं" for legends).
  6: the question, tagged [whispering], must contain "क्यों" or "कैसे" and end with "?".
  7: hint line: "[suspenseful] क्योंकि जवाब, <short hint>।"
  8: short story-specific mid CTA containing the word "सब्सक्राइब" exactly once (e.g. "[excited] जवाब कमेंट कीजिए... और ऐसे <topic-specific> किस्सों के लिए, सब्सक्राइब कीजिए!"). Make it different for each slug.
  9-12: the raaz / explanation, 3-4 lines with the real insight, a clear story arc; legends as "कहते हैं".
  13: "पता था?" line (story-specific, e.g. "[curious] ये बात, आपको पता थी?").
  14: comment line with ONE-WORD answer prompt (weak spot: comments ≈ 0): e.g. [excited] कमेंट में "जय तनोट माता" लिखिए... or a one-word question like "हाँ या ना?".
  15: story-specific end subscribe line with a real reason, containing "सब्सक्राइब" exactly once (e.g. "[excited] और सीमा के अगले चमत्कारी किस्से के लिए, अभी सब्सक्राइब कीजिए!").
  Then the 2 IG lines appended at the very end: line 8 again and line 15 again, identical except "सब्सक्राइब" → "फ़ॉलो" (and "चैनल" → "पेज").
- Exactly 2 lines contain "सब्सक्राइब" (8 and 15) and no other line may contain it. Total file length (python len) 950-1400 characters.
- Hook/title pattern from the top videos: impossible number/fact first ("लेटे हनुमान जी: 20 फ़ुट मूर्ति, जिसे गंगा ख़ुद नहलाती है"), danger + "फिर भी … क्यों नहीं?" ("11,000 वोल्ट का तार ट्रेन पर गिरा, फिर भी कोई घायल क्यों नहीं?"), survival ("लहर आने से पहले ही भाग गए 96 लोग — … कैसे बचे?").
- YouTube policy: every claim true and sourced; legends/beliefs as "कहते हैं"/"मान्यता है"; no medical claims, no politics, no communal angle, no gore; no real-person likeness (we draw generic characters). Don't present myths as science; where science explains a "miracle", say so respectfully.

## meta.json
- yt_title < 70 chars, Hindi hook + keyword + 1 emoji + " #shorts"; vary the formula across your 5 (statement, number-first, question, quote). Must match the video. No "<" or ">" anywhere in title/desc (YouTube rejects them).
- yt_desc: hook line, 2-3 fact lines, comment prompt line with 👇, "ऐसे भूले किस्सों के लिए सब्सक्राइब करें — भूले किस्से", line "किंवदंतियाँ 'कहते हैं' के रूप में बताई गई हैं। आवाज़ AI (ElevenLabs) से बनी है, सारे दृश्य कोड में बनाए गए हैं।", "Sources:" with "- <site> — <fact>: <url>" lines, then 4-6 hashtags (#भूलेकिस्से #BhooleKisse #shorts #hindi + topic).
- ig: 2 hook lines + place line + comment prompt + "फ़ॉलो करें @bhoolekisse" + "आवाज़ AI से बनी है।" + hashtags (#reels instead of #shorts).

## Report back (short)
Per slug: final slug, title, char count of tts.txt, the story's characters (who must appear on screen, e.g. "Tanot Mata (devi figure), soldiers, BSF jawan"), and a 1-line scene idea per script line group (hook / reveal / raaz / outro) so the scene writer knows what to draw. Mention any topic replaced and why.

## 20 Dec additions
- Good examples of finished scripts from yesterday: projects/daily/2026-12-19_batch/01_tanot/ and 11_chenab/ (tts.txt, meta.json, metadata.md) — copy their format exactly.
- New top performers: "खरमास: सूर्य देव के रथ में गधे क्यों?" (deity legend, 55% retention) and "बिजली महादेव: शिवलिंग पर बिजली, मक्खन से जुड़ता है!" (49%). Strong legend storytelling + one impossible-sounding fact works.
- Avoid political/communal angles completely (e.g. no Ram Setu, no border/religion disputes). Kailash: no China/politics angle, just belief + mountaineering facts (never climbed; Reinhold Messner declined is widely reported — use only if sourced).
- Animals: avg view % is weak (~25%) → the hook must be a truly shocking visual fact in the first 2 seconds.
