# The food talks «الأكل بيحكي», ep 1: the smashed potato (30 Nov), the script for the owner's approval. Nothing generated.
The owner: «رقم 1، الأكل بيحكي، اكتبلي الحكي». Invention bank 9.1. The potato speaks in Levantine and does not know
what it will become; it is answered only on the last shot. Picture: one AI clip (0-2 s, the potato with a face) and
the smashed potatoes footage (v1.mp4, Genjutsu d9f79077). Voice: one dramatic, funny Levantine voice for every line.
Every line is also a card (Arabic big, English small) for viewers on mute. About 12.5 s.
| s | picture | the potato says | card (English) |
|---|---|---|---|
| 0-2.0 | AI: a raw potato with a face sitting on the cheese, the glass coming down on it | «لا لا لا… مش الكاسة! 😰» | "No no no… not the glass! 😰" |
| 2.0-2.6 | the smash (46-72) | «آآآخ!» | "Ouch!" |
| 2.6-4.8 | the glass up, the salt and spices (72-112) | «ملح؟ بهار؟ شو ناويين تعملوا فيّ؟!» | "Salt? Spices? What are you doing to me?!" |
| 4.8-7.0 | the oil, the cheese on top, the tray (112-142) | «جبنة تحت وجبنة فوق… حاطّيني بساندويش؟! 🧀» | "Cheese under, cheese on top… am I a sandwich?! 🧀" |
| 7.0-8.4 | the oven (142-158) | «الفرن؟! ٢٢٠ درجة؟! 🔥» | "The oven?! 220°C?! 🔥" |
| 8.4-10.6 | the lace lifted, into the garlic dip (158-217) | «طيب… ٣… ٢… ١…» | "Okay… 3… 2… 1…" |
| 10.6-12.4 | out of the dip, dripping (217-265), the end | «…طلعت أطيب منكم كلكم 😌» | "…turns out I'm tastier than all of you 😌" |
To generate (credits, only on «ولد»): the 2 s talking potato clip; the voice for the seven lines.

## The generation plan (the owner approved the script: «تمام»). Nothing runs before «ولد». About 16 credits (balance 158.17).
1. The face, gpt_image_2_6 (high, 2k, 9:16; 2 credits), on frame 36 of v1.mp4 (the glass coming down; media
   b977ef73-ea1c-4fec-a3fa-ac3406d69393):
   "Edit this photo. Give the potato a cartoon face: two big round expressive eyes wide open in panic looking up at the
   glass, raised eyebrows, and a small open mouth mid-scream, drawn as part of the potato skin, Pixar-like but keeping
   the potato's real photographic skin texture and colour. Keep everything else exactly as it is: the glass coming down,
   the shredded cheese, the parchment paper, the light, the framing."
2. The scream, gemini_omni_flash_1_2 (image-to-video, 4 s, 1080p, 9:16; 13 credits), start image = step 1:
   "Static top-down camera. A clear drinking glass slowly comes down from above toward the potato. The cartoon-faced
   potato looks up at it in panic, its eyes widen, and it screams in Levantine Arabic: «لا لا لا… مش الكاسة!», its
   mouth moving with every word. At the end the glass base touches the top of the potato. Real kitchen light, a
   photorealistic potato with a cartoon face, nothing else changes."
3. The voice, elevenlabs_v4_turbo (0.6 credits), the seven lines in one voice: the owner's cloned voice «Chef-Ahmad--1»
   (element d0a5674d-b81e-4113-998c-1bb3a4424ad4) for a native Levantine accent, pitched up about 4 semitones in the
   edit so it reads as the potato, not him. The clip's own audio is muted under it.
Then the edit (no credits): the 2 s clip, the smashed footage, the voice, the seven cards, -14.5 LUFS.

## Made (30 Nov, the owner: «تمام صوتي ولد»). 15.6 credits (158.17 to 142.57).
- The face: gpt_image_2_6 job 7fc23357-be58-4423-9350-14d1b039e4e1. The scream: gemini_omni_flash_1_2 job
  44c3bea1-b325-4906-afba-1971347f094f (4 s; its own voice says the line, muted under ours). The voice:
  elevenlabs_v4_turbo job 6c589905-ced2-4b2f-a0dd-dce2ab355341 (19.1 s as spoken).
- The edit (Higgsfield sandbox /home/user/tp/build.py): each line cut from the voice and raised with asetrate x1.30-1.35
  (higher and quicker, about 4.5 semitones), long pauses inside a line shortened; each picture group stretched to its
  line (slowest 0.7x); the footage sound 12 dB under the voice; the seven cards on their lines (the hook and the
  countdown in the centre, the rest at the top). 13.79 s, -14.9 LUFS, peak -1.9 dBFS.
- A fault found and fixed before delivery: one ffmpeg graph that took the same input stream for every piece showed the
  wrong frames after the order jumped back (the oven, the lace and the dip showed the cheese shots). Each piece is now
  rendered to its own file and the files are joined.
- Media 82afba62-60ab-4d7f-92e9-42400412a776.
