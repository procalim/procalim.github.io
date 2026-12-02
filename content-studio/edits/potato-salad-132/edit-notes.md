# The potato salad, on the lines of N° 132 (Smashed Potato Salad): «من كتابي», public post (2 Dec 2026)

Take: the owner's Magi 2 job d4c13960 (2 Dec, 10 s, 1080x1920, 25 fps, 25 credits; his hands and kitchen over the
reference media b1b85acc):
https://d8j0ntlcm91z4.cloudfront.net/user_2x0tp0odsOo92J2AkNG46XQD8Gw/hf_20261202_175018_d4c13960-2156-47ce-9b4b-eb75746b846b.mp4
The take: the dressing with quail eggs, fried onions, spring onion, pickles, cheese, dill, then the potatoes; plated with
halved eggs and sausages wrapped in bacon; the last shot builds the dressing (mayonnaise, sour cream, mustard, herbs),
which loops to frame one. The book's N° 132 holds the dressing and the potatoes; the add-ins are the video's own, so the
screen and the caption say «على طريقة وصفة ١٣٢». The Arabic book writes «بيكون بقري»; the screen says «البيكون والنقانق
بقري حلال» while the sausages are on it.

## The kitabi cut (edit_salad_kitabi.py)
- Every frame of the take at speed 1.0; added: an eased push or pull per shot (12 shots from scdet) and a punch-in on
  the hits, no shake. Sound: the take's own (6.5 dB of range, flat) at -20 LUFS, the typing clicks; -17.2 LUFS,
  -1.0 dBTP out.
- Cards: «عندك عزيمة؟ / هاي السلطة / بتخلص أول وحدة» (0.1-2.9 s, top); «اكتب «سلطة» / وببعتلك الوصفة» in the middle
  (3.76-5.84 s); «البيكون والنقانق بقري حلال» (5.84-6.72 s); «والسر… بالصلصة» (6.72-7.68 s); the end over the dressing:
  «على طريقة وصفة ١٣٢ بكتابي» in gold, «احفظها وابعتها / للي بتعزم كل جمعة» (top).
- Fixed after the frame checks: the hook sat on the white crock (moved to the top); the long gold line shrank into the
  yellow dressing (shorter, then moved to the top, where the marble stays dark; the last push eased to 1.03).
- Media 07b35b11 (md5 190f449a); cover (the platter, f128) 94bf5e77.
