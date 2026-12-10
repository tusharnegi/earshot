# Earshot

Ear training for audio engineers, in the browser. Identify frequencies, EQ boosts and cuts, and gain changes on popular songs or noise.

- **Tone ID:** name the frequency of a sine tone (octave or ⅓-octave bands).
- **EQ Boost / EQ Cut:** a band is boosted or cut on a song or noise. Switch between Flat and EQ and name the band.
- **Gain Change:** compare A and B and name the level difference.
- **Intervals:** name the interval between two notes (ascending, descending or harmonic), with song mnemonics.
- **Scale Degrees:** after a I–IV–V–I cadence, name the scale degree of a note, then hear it resolve to the tonic.

Songs are the official 30-second previews from Apple's public iTunes Search API. Nothing is bundled. Stats and your playlist are saved in your browser.

It's a single static page with no build step. To run it locally:

```bash
python3 -m http.server 5173
```
