"""Speak a video's script and work out when each line starts.

    python videos/voice.py <video> <folder of the voice model> <output folder> [en|ar]

Writes voice-<lang>.wav and timeline-<lang>.json. The voice is Supertonic 3, run
through sherpa-onnx (pip install sherpa-onnx soundfile numpy). In Arabic, write
every vowel in `sayAr`: without them the voice guesses, and says some words wrong.
"""
import json, os, sys
import numpy as np
import sherpa_onnx
from join import join, trim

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
    return trim(samples, audio.sample_rate), audio.sample_rate


for lang in langs:
    lines, rate = [], 44100
    for cue in script['cues']:
        samples, rate = speak(cue.get(f'say{lang.title()}', cue[lang]), lang)
        lines.append(samples * 0.09 / np.sqrt((samples ** 2).mean()))
    join(script, lang, lines, rate, out)
