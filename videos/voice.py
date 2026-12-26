"""Speak a video's script and work out when each line starts.

    python videos/voice.py <video> <folder of the voice model> <output folder> <en|ar>

Writes voice-<lang>.wav and timeline-<lang>.json. English is Supertonic 3, run through
sherpa-onnx (pip install sherpa-onnx soundfile numpy). Arabic is slower: see voice_ar.py.
Lines that are done are kept in <output folder>/lines-<lang>, so a second run only speaks
what has changed. In Arabic, write every vowel in `sayAr`: without them the voice guesses,
and says some words wrong. If a line still comes out badly, give it another `takeAr`.
"""
import hashlib, json, os, sys
import numpy as np
import soundfile as sf

video, model, out, lang = sys.argv[1:5]
script = json.load(open(f'{os.path.dirname(os.path.abspath(__file__))}/{video}/script.json', encoding='utf8'))
lines = f'{out}/lines-{lang}'
os.makedirs(lines, exist_ok=True)


def english(folder):
    import sherpa_onnx
    config = sherpa_onnx.OfflineTtsConfig()
    names = ['duration_predictor.onnx', 'text_encoder.onnx', 'vector_estimator.onnx', 'vocoder.onnx', 'tts.json', 'unicode_indexer.bin', 'voice.bin']
    config.model.supertonic = sherpa_onnx.OfflineTtsSupertonicModelConfig(*[f'{folder}/{name}' for name in names])
    config.model.num_threads = 4
    tts = sherpa_onnx.OfflineTts(config)

    def speak(text, speed, take):
        how = sherpa_onnx.GenerationConfig()
        how.sid = script['voice']
        how.speed = speed
        how.num_steps = 16
        how.extra = {'lang': 'en'}
        audio = tts.generate(text, how)
        return np.array(audio.samples, dtype='float32'), audio.sample_rate
    return speak


def arabic(folder):
    from voice_ar import Voice
    return Voice(folder).speak


voice = None


def line(text, speed, take):
    global voice
    file = f'{lines}/{hashlib.sha1(f"{text}|{speed}|{take}".encode()).hexdigest()[:12]}.wav'
    if not os.path.exists(file):
        voice = voice or (arabic if lang == 'ar' else english)(model)
        samples, rate = voice(text, speed, take)
        loud = np.flatnonzero(np.abs(samples) > 0.01)
        # Keep a breath on both sides, and let the pauses come from the script.
        edge = int(rate * 0.05)
        sf.write(file, samples[max(0, loud[0] - edge): loud[-1] + 2 * edge], rate, subtype='FLOAT')
        print(text, flush=True)
    return sf.read(file, dtype='float32')


parts, cues, now = [], [], 0.0
for cue in script['cues']:
    samples, rate = line(cue.get(f'say{lang.title()}', cue[lang]), script['speed'][lang], cue.get(f'take{lang.title()}', 1))
    samples *= 0.09 / np.sqrt((samples ** 2).mean())
    before, after, length = cue.get('before', 0), cue.get('after', 0.35), len(samples) / rate
    parts += [np.zeros(int(before * rate), 'float32'), samples, np.zeros(int(after * rate), 'float32')]
    cues.append({'id': cue['id'], 'text': cue[lang], 'from': round(now + before, 3), 'to': round(now + before + length, 3)})
    now += before + length + after
sf.write(f'{out}/voice-{lang}.wav', np.clip(np.concatenate(parts), -0.98, 0.98), rate)
json.dump({'length': round(now, 3), 'cues': cues}, open(f'{out}/timeline-{lang}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print(lang, round(now, 1), 'seconds')
