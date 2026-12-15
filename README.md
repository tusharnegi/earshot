# Earshot

Ear training for audio engineers, in the browser. Identify frequencies, EQ boosts and cuts, and gain changes on popular songs or noise.

- **Tone ID:** name the frequency of a sine tone (octave or ⅓-octave bands).
- **EQ Boost / EQ Cut:** a band is boosted or cut on a song or noise. Switch between Flat and EQ and name the band.
- **Gain Change:** compare A and B and name the level difference.
- **Match EQ:** set frequency and gain by ear until your EQ matches a hidden target, scored out of 100.
- **EQ Width:** is the boost narrow or wide?
- **Two-Band:** spot two EQ changes at once.
- **Ringing:** name the frequency of a resonance or feedback tone.
- **Fix the Mix:** name the problem (muddy, boxy, harsh, dull, thin) or pick the fix.
- **Distortion:** clean or distorted, with loudness matched.
- **Stereo:** place a panned sound, or tell stereo from mono from out-of-phase. Use headphones.
- **Compression:** compressed or not, fast vs slow attack, ratio, and fast vs slow release, with loudness matched between A and B.
- **Chords:** major, minor, diminished, augmented and 7th chords, with inversions.
- **Sargam:** after a drone sets Sa, pick the sargam of a short melody.
- **Dictation:** hear a short melody and play it back on a keyboard.
- **Tempo:** estimate the BPM of a drum loop.
- **Timing:** is the snare early, late or on the grid?
- **Mastering:** pick which of two loudness-matched versions is over-limited.
- **Progressions:** name common major- and minor-key chord progressions.
- **Scales:** scales, modes, pentatonics and the ten thaats.
- **Raag:** name the raag (38 of them) from a short phrase over a drone, with a searchable aroha and avaroha reference.
- **In Tune?:** hear whether a note is sharp, flat or in tune, down to 5 cents.
- **Sing It:** sing a named note and see how close you are, in cents and Hz. The microphone is only analysed in the page; nothing is recorded or sent.
- **Find the Sa:** find a song's tonic on a keyboard.
- **Intervals:** name the interval between two notes (ascending, descending or harmonic), with song mnemonics.
- **Scale Degrees:** after a I–IV–V–I cadence, name the scale degree of a note, then hear it resolve to the tonic.

**Adaptive practice** (a checkbox under the answers) asks your weak answers more often. Six right in a row moves you up a difficulty level; three wrong in a row moves you down. A daily goal, day streak, calendar and 30-day accuracy chart sit beside the exercises.

**Offline:** after one visit, everything except songs works without a connection (`sw.js`). Set Source to noise for the EQ modes. If you change the icons, manifest or piano samples, bump `SHELL` in `sw.js`.

Interval and scale-degree questions use Steinway & Sons Model B samples from the [University of Iowa Electronic Music Studios](https://theremin.music.uiowa.edu/MISpiano.html), trimmed and encoded to AAC (`samples/piano/<midi>.m4a`, one every 3 semitones from C2 to C6).

Songs are the official 30-second previews from Apple's public iTunes Search API. Nothing is bundled. Stats and your playlist are saved in your browser.

It's a single static page with no build step. To run it locally:

```bash
python3 -m http.server 5173
```
