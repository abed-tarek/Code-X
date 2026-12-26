"""Use a recording of a video's whole script, read in one go, as its voice.

    python videos/recording.py <video> <recording> <folder of a Whisper model> <output folder> [ar|en]

Writes the same files as voice.py. Whisper (pip install faster-whisper soundfile
numpy) says when each word is spoken, so that every line can be cut out and
placed at its scene. Lines that sound different from the script are printed.
"""
import difflib, json, os, re, subprocess, sys, tempfile
import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel
from join import join, trim

video, recording, model, out = sys.argv[1:5]
lang = sys.argv[5] if len(sys.argv) > 5 else 'ar'
script = json.load(open(f'{os.path.dirname(__file__)}/{video}/script.json', encoding='utf8'))
os.makedirs(out, exist_ok=True)


def read(rate):
    with tempfile.TemporaryDirectory() as folder:
        subprocess.run(['ffmpeg', '-v', 'error', '-i', recording, '-ac', '1', '-ar', str(rate), f'{folder}/all.wav'], check=True)
        return sf.read(f'{folder}/all.wav', dtype='float32')[0]


def letters(text):
    """Only what can be heard: no vowel signs, and one form for letters that sound alike."""
    text = re.sub('[\u064b-\u0652]', '', text.lower())
    for some, one in [('أإآ', 'ا'), ('ى', 'ي'), ('ة', 'ه')]:
        text = re.sub(f'[{some}]', one, text)
    return re.sub(r'[\W_]', '', text)


heard, times = '', []
segments, _ = WhisperModel(model, device='cpu', compute_type='int8').transcribe(read(16000), language=lang, word_timestamps=True, condition_on_previous_text=False)
for word in (word for segment in segments for word in segment.words):
    heard += letters(word.word)
    times += [(word.start, word.end)] * (len(heard) - len(times))

# Which cue each heard letter belongs to
written, owner = '', []
for i, cue in enumerate(script['cues']):
    written += letters(cue.get(f'say{lang.title()}', cue[lang]))
    owner += [i] * (len(written) - len(owner))
found = [[] for _ in script['cues']]
for a, b, size in difflib.SequenceMatcher(None, written, heard, False).get_matching_blocks():
    for k in range(size):
        found[owner[a + k]].append(b + k)
for i, cue in enumerate(script['cues']):
    share = len(found[i]) / owner.count(i)
    if share < 0.85:
        said = heard[found[i][0]:found[i][-1] + 1] if found[i] else ''
        print(f'Listen to "{cue["id"]}", {share:.0%} was recognized: {said}')
    if share < 0.5:
        sys.exit('This line seems to be missing.')

# Cut in the middle of the longest silence between the last word of a line and the first of the next
rate = 44100
samples = read(rate)
samples *= 0.09 / np.sqrt((samples[np.abs(samples) > 0.01] ** 2).mean())
step = rate // 100
loud = np.array([np.abs(samples[k:k + step]).max() for k in range(0, len(samples), step)]) > 0.02
cuts = [0]
for one, two in zip(found, found[1:]):
    first, last = int(times[one[-1]][0] * 100), int(times[two[0]][1] * 100)
    best, start = (0, 0), None
    for k in range(first, last + 1):
        if not loud[k]:
            start = k if start is None else start
            best = max(best, (k - start + 1, start))
        else:
            start = None
    if best[0] < 15:
        sys.exit(f'No pause after {times[one[-1]][1]:.1f} seconds.')
    cuts.append((best[1] + best[0] // 2) * step)
cuts.append(len(samples))
join(script, lang, [trim(samples[a:b], rate) for a, b in zip(cuts, cuts[1:])], rate, out)
print('Cuts:', *(round(cut / rate, 1) for cut in cuts))
