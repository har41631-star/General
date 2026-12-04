# Synaptic Recall: five animated episodes

Five original vertical shorts (1080x1920, 30 fps, 51–72 s), in the same cartoon-3D style as
"Who Got the Better Grades?". Each one uses a different format, and Dr. Synapse appears in all five.

| # | Title | Format | Length | Product angle | Final video |
|---|---|---|---|---|---|
| 1 | The Man Who Memorized Nonsense | History fact (1879) | 63 s | Spaced repetition → Anki decks | `out/ep1_1080.mp4` |
| 2 | The Roof That Invented the Memory Palace | Ancient legend (Cicero) | 72 s | Brains love stories → Story mode | `out/ep2_1080.mp4` |
| 3 | 2 A.M. | Comedy (all-night cram) | 59 s | Story mode turns the heart into a city | `out/ep3_1080.mp4` |
| 4 | The Firehose | Visual gag (med school) | 52 s | One cup a day: Anki deck + daily reviews | `out/ep4_1080.mp4` |
| 5 | Study Showdown | Game show (2006 experiment) | 51 s | Quiz yourself with an Anki deck | `out/ep5_1080.mp4` |

Every episode also has a music + SFX version without narration (`out/epN_1080_novoice.mp4`, not committed: rebuild
with the queue script below).

## Facts used, and their sources

- **EP1:** Hermann Ebbinghaus began his memory experiments in 1879 and published them in 1885. He made about 2,300
  nonsense syllables and was his own only subject. Twenty minutes after learning a list he kept about 58% of it
  ("nearly half gone"), and repetitions spread out over time held up better.
  ([Forgetting curve](https://en.wikipedia.org/wiki/Forgetting_curve), [Hermann Ebbinghaus](https://www.wikipedia.org/wiki/Herman_Ebbinghaus),
  [Murre & Dros 2015 replication](https://journals.plos.org/plosone/article%3Fid%3D10.1371/journal.pone.0120644))
- **EP2:** The Simonides story as Cicero tells it (*De Oratore*): Scopas paid half the fee and said to ask Castor and
  Pollux for the rest. Two young men called Simonides outside, the hall fell in, and he named the guests by where they had sat.
  It's a legend; the method of loci itself is well documented.
  ([Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/archives/sum2008/entries/mental-imagery/ancient-imagery-mnemonics.html),
  [Cicero text](https://laits.utexas.edu/memoria/Cicero.html))
- **EP3:** The heart has four chambers, and red blood cells carry oxygen. The rest is fiction.
- **EP4:** "Getting an education there is like drinking from a firehose" is an old MIT saying with no confirmed
  author, so it isn't attributed to anyone. ([MIT Admissions blog](https://mitadmissions.org/blogs/entry/getting-an-education-from-mit/))
- **EP5:** Roediger & Karpicke (2006), *Psychological Science*. One week later, students who read a passage once and
  took three recall tests remembered 61%; students who read it four times remembered 40%. Five minutes after studying,
  the re-readers had done better.
  ([PubMed](https://pubmed.ncbi.nlm.nih.gov/16507066/), [WashU press release](https://source.washu.edu/2006/03/repeated-testtaking-better-for-retention-than-repeated-studying-research-shows/))

## Product claims (please check before posting)

All claims come from the app's own home page: you upload a lecture (PDF or PowerPoint) or paste text, and get a
**Story** ("to understand it") and an **Anki deck** ("to memorize it"). The screens shown in the videos are redrawn
copies of the upload page plus a Story page and an Anki-deck page that I drew for the videos. Check that they look
close enough to the real app. Exam mode is shown on the upload page but isn't claimed in any line. No statistics are
claimed about Synaptic Recall itself. Add an ad / paid-partnership label where the platform needs one.

## Rebuild

```bash
python3 episodes/voice.py episodes/ep1 --models <dir with kokoro-v1.0.onnx + voices-v1.0.bin>
```

```bash
python3 episodes/ep1/cues.py
```

```bash
scripts/render_queue.sh ep1
```

- Scripts and voices: `episodes/epN/script.json` (each line: id, speaker, pause before, text; voices per speaker).
  The picture and the sound are timed to the voice, so a changed line re-times everything.
- Shot plans: `src/videos/eps/epN.tsx`. Shared code: `kit.ts`, `world.ts`, `Short.tsx`, `sets2.ts`, `tex2.ts`.
- Sound cues: `episodes/epN/cues.py` on the shared engine `episodes/sound.py`.
- Stills: `node scripts/stills.mjs out/e1/s_ 90,840,1050 0.5 EP1`.
- End-card link: set `PRODUCT_URL` in `src/videos/eps/Short.tsx`.
