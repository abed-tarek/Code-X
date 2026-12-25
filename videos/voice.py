"""Speak a video's script and work out when each line starts.

    python videos/voice.py <video> <folder of the voice model> <output folder> [en|ar]

Writes voice-<lang>.wav and timeline-<lang>.json. The voice is Supertonic 3, run
through sherpa-onnx (pip install sherpa-onnx soundfile numpy). In Arabic, write
every vowel in `sayAr`: without them the voice guesses, and says some words wrong.
"""
import json, os, sys
import numpy as np
import sherpa_onnx
import soundfile as sf

video, model, out = sys.argv[1:4]
langs = sys.argv[4:] or ['en', 'ar']
script = json.load(open(f'{os.path.dirname(__file__)}/{video}/script.json', encoding='utf8'))
os.makedirs(out, exist_ok=True)

config = sherpa_onnx.OfflineTtsConfig()
names = ['duration_predictor.onnx', 'text_encoder.onnx', 'vector_estimator.onnx', 'vocoder.onnx', 'tts.json', 'unicode_indexer.bin', 'voice.bin']
config.model.supertonic = sherpa_onnx.OfflineTtsSupertonicModelConfig(*[f'{model}/{name}' for name in names])
config.model.num_threads = 4
tts = sherpa_onnx.OfflineTts(config)


def speak(text, lang):
    how = sherpa_onnx.GenerationConfig()
    how.sid = script['voice']
    how.speed = script['speed'][lang]
    how.num_steps = 16
    how.extra = {'lang': lang}
    audio = tts.generate(text, how)
    samples = np.array(audio.samples, dtype='float32')
    loud = np.flatnonzero(np.abs(samples) > 0.01)
    # Keep a breath on both sides, and let the pauses come from the script.
    edge = int(audio.sample_rate * 0.05)
    return samples[max(0, loud[0] - edge): loud[-1] + 2 * edge], audio.sample_rate


for lang in langs:
    parts, cues, now, rate = [], [], 0.0, 44100
    for cue in script['cues']:
        samples, rate = speak(cue.get(f'say{lang.title()}', cue[lang]), lang)
        samples *= 0.09 / np.sqrt((samples ** 2).mean())
        before, after, length = cue.get('before', 0), cue.get('after', 0.35), len(samples) / rate
        parts += [np.zeros(int(before * rate), 'float32'), samples, np.zeros(int(after * rate), 'float32')]
        cues.append({'id': cue['id'], 'text': cue[lang], 'from': round(now + before, 3), 'to': round(now + before + length, 3)})
        now += before + length + after
    voice = np.concatenate(parts)
    sf.write(f'{out}/voice-{lang}.wav', np.clip(voice, -0.98, 0.98), rate)
    json.dump({'length': round(now, 3), 'cues': cues}, open(f'{out}/timeline-{lang}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(lang, round(now, 1), 'seconds')
