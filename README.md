# Earshot

Ear training for audio engineers, in the browser. Identify frequencies, EQ boosts and cuts, and gain changes on popular songs or noise.

- **Tone ID:** name the frequency of a sine tone (octave or ⅓-octave bands).
- **EQ Boost / EQ Cut:** a band is boosted or cut on a song or noise. Switch between Flat and EQ and name the band.
- **Gain Change:** compare A and B and name the level difference.
- **Match EQ:** set frequency and gain by ear until your EQ matches a hidden target, scored out of 100.
- **Compression:** compressed or not, fast vs slow attack, ratio, and fast vs slow release, with loudness matched between A and B.
- **Chords:** major, minor, diminished, augmented and 7th chords, with inversions.
- **Sargam:** after a drone sets Sa, pick the sargam of a short melody.
- **Intervals:** name the interval between two notes (ascending, descending or harmonic), with song mnemonics.
- **Scale Degrees:** after a I–IV–V–I cadence, name the scale degree of a note, then hear it resolve to the tonic.

Interval and scale-degree questions use Steinway & Sons Model B samples from the [University of Iowa Electronic Music Studios](https://theremin.music.uiowa.edu/MISpiano.html), trimmed and encoded to AAC (`samples/piano/<midi>.m4a`, one every 3 semitones from C2 to C6).

Songs are the official 30-second previews from Apple's public iTunes Search API. Nothing is bundled. Stats and your playlist are saved in your browser.

It's a single static page with no build step. To run it locally:

```bash
python3 -m http.server 5173
```
