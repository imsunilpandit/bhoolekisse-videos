# Dalahi Kund (Bokaro) — metadata (6 Dec 2026)
Voice: Viraj – Intimidating and Suspenseful (K24eC7JpUgk8zMtQYrpV), eleven_v4, 1 take, 996 credits, prep_voice tempo 1.12, levellines.
Recipe: "red-earth sal forest + visible sound ripples + soda fizz" — papercraft 3D diorama (dio engine) for hook / place reveal / outro, 2D paper explainers, ripple-iris + bubble-rise + page + flash transitions, sepia legend frame, night meteor, ground cut-away, soda-bottle inset. Music cfg 'dk' (bell lead, soft tabla, pond-water bed). New SFX: clap, bubble, fizz.
Characters: boy visitor (clapping), woman visitor, Sant Dalahi Gosai (legend, original figure), geologist with magnifier.

## YouTube
**Title:** दलाही कुंड: ताली बजाओ, पानी उबलने लगे! 👏 झारखंड का राज़ #shorts

**Description:**
👇 आपका तुक्का — ताली से पानी क्यों उछलता है? कमेंट में लिखिए!
सब्सक्राइब करें: https://www.youtube.com/@BhooleKisse?sub_confirmation=1

झारखंड के बोकारो ज़िले (जरीडीह प्रखंड) का दलाही कुंड — यहाँ ताली बजाने पर पानी कुछ ख़ास जगहों पर उबलने जैसा उछलने लगता है, जबकि पानी गरम नहीं होता और उसका रंग भी नहीं बदलता।
कहते हैं, शिवभक्त दलाही गोसाईं ने यहाँ ताली बजाई और पानी उठ खड़ा हुआ; एक और कहानी कहती है कि ये गड्ढा उल्कापिंड से बना। (ये लोक-कथाएँ हैं।)
विज्ञान का अंदाज़ा: ज़मीन के नीचे से आने वाले पानी में घुली गैस, ताली की धमक से बुलबुले बनकर निकलती है — पर ये अभी साबित नहीं हुआ।
मकर संक्रांति पर यहाँ हर साल हज़ारों लोग आते हैं।
वीडियो के दृश्य कागज़-शैली में बनाए गए सांकेतिक चित्र हैं।

Sources: Outlook Traveller (1 Oct 2023) "This mysterious pond in Bokaro reacts to the sound of clapping"; Savaari blog "Dalahi Kund – the clapping pond of India"; Bokaro district website (bokaro.nic.in, places of interest).

#भूलेकिस्से #BhooleKisse #दलाहीकुंड #बोकारो #झारखंड #रहस्य

**Tags:** dalahi kund, दलाही कुंड, dalahi kund bokaro, clapping pond, ताली से उबलता पानी, bokaro jharkhand, jharkhand rahasya, dalahi gosai, mysterious pond india, makar sankranti mela bokaro, bhoole kisse, भूले किस्से, hindi shorts, rahasya
**Category:** 27 Education · Made for kids: No · Language: hi · Altered/synthetic: Yes (AI voice)
**Pinned comment:** आपका तुक्का क्या है — गैस, आवाज़ या चमत्कार? 👇
**Related video (Studio):** next upload in the chain (set after it exists).

## Instagram
दलाही कुंड, बोकारो — ताली बजाओ और पानी उबलने लगे! 👏 कहानी भी, विज्ञान भी। आपका तुक्का कमेंट में 👇 
#दलाहीकुंड #Bokaro #Jharkhand #mystery #भूलेकिस्से #BhooleKisse #reels

## Asset licence check
| asset | source | licence | OK |
|---|---|---|---|
| all visuals (diorama, characters, maps, explainers) | drawn in code (canvas + Three.js) | own | OK |
| Three.js | npm three@0.170.0 | MIT | OK |
| font Baloo 2 | Fontsource | OFL | OK |
| voice | ElevenLabs paid plan (Viraj) | commercial | OK |
| music + SFX | synthesized locally (audio_dk.py) | own | OK |
| logo | channel's own | own | OK |
YouTube policy check: OK — legends as "कहते हैं", theory labelled "अभी साबित नहीं", mid line asks only for a comment, end line announces the next video + subscribe (no fake promise, no named topic), story-specific comment word "जय दलाही गोसाईं", outro with the story's own characters.

## QA (final file videos/2026-12-06_dalahi_FINAL.mp4)
1080x1920, 30 fps, 59.9 s (voice 59.0 + 0.9), 17.7 MB. Integrated -14.4 LUFS, true peak -1.5 dB; voice -15.2 / ducked music -35.5 (20.3 LU under) / SFX -28.3 LUFS; >6 kHz mean -34.8 dB; no silence >1.2 s; per-line voice spread 1.5 LU (question line -2 LU on purpose); caption onset mean 0.058 s (max 0.21). Waveform + spectrogram: no clipping/dropouts.
Big-frame review (1 fps, 432x768, all 6 sheets) + 2 fps re-check of 33–41 s after fixes. Fixed before final: clap hands looked like brown blobs (redrawn with fingers/thumb, moved onto the boy's raised hands), boy cut off at frame edge in hook (moved in), big empty floor in hook/outro (paper grass + stones foreground), sound chips/tick outside safe zone, "?" marks colliding with 1/2 stickers, meteor crater tiny at left edge (centred, bigger), "ज़मीन के नीचे का पानी" chip below the YouTube UI line (moved up).
Known/accepted: length 59.9 s (Viraj reads slower than Vikas; target was 45–50 s); question screen 15–22 s changes only every ~1.5 s.

## Re-review after user feedback "clapping thik nahi hai" (v2 final)
Found on the final at 8–10 fps close-ups: hook hands were a separate pair floating above the boy's head, stayed pressed together for ~1 s and then jumped open; legend Gosai had no clapping motion at all (only rings) and the water rose ~1.1 s after the sound; science scene hands floated with no body and stayed joined for 6 s.
Fixed: new animated clapper (body drawn without arms + two paper arms from the shoulders that swing together exactly on each clap and open again; template3d/dio/lib_chars.js now accepts armL/armR:'none'). Hook = 3 overhead claps (0.10, 0.45, 1.84 s) with the water calm before and boiling only after each clap; legend = 2 chest claps on "ताली बजाई" (30.66, 31.01 s) and the water rises right after the 2nd; science = boy claps on "धमक" (41.43 s), shock rings + bubbles start on the clap, tank narrowed, soda bottle moved above. Clap SFX placed on the exact frame where the hands meet. Burst lines smaller so faces stay visible.
Audio after re-mix: -14.4 LUFS, TP -1.5 dB, music 20.3 LU under voice, >6 kHz -34.8 dB, no silence >1.2 s, line spread 1.5 LU, caption onset 0.058 s.

## v3 — swipe-zone re-edit (user: "jaha audience ja rahi hai vaha editing change karo, full screens")
Replaced the small card-on-dotted-paper screens in the drop zones with full-screen, always-moving scenes:
- 4–7.6 s: full-screen water macro (slow push-in), big fire + chulha icons crossed out, "फिर भी खलबली!" kick with screen shake + boom + 40 big bubbles rising.
- 7.6–12.3 s: full-screen aerial kund; 📢 and 🥁 drop into the water → white "✗ कुछ नहीं" stamps; 👏 drops → flash + 3 eruptions + red circles, then zoom into the spots.
- 15.5–28 s: full-screen low-angle kund scene with a big boy (head tilt), camera dives into the bubbling water on "क्योंकि जवाब" (18.8 s), hourglass flip on "कहीं जाइएगा नहीं", split-screen panels 1 कहानी / 2 विज्ञान slide in from both sides, comment box types guesses (गैस? / चमत्कार? / आवाज़ का असर?) on "तुक्का कमेंट कीजिए".
QA after re-render: big frames 1 fps all sheets + 2 fps for 15–28 s; -14.4 LUFS, TP -1.5 dB, music 20.3 LU under voice, no silence >1.2 s, line spread 1.5 LU.
