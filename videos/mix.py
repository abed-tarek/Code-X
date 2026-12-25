"""Add the small sounds of a video under its voice: python videos/mix.py <folder> <lang>"""
import json, sys
import numpy as np
import soundfile as sf

folder, lang = sys.argv[1:3]
mix, rate = sf.read(f'{folder}/voice-{lang}.wav', dtype='float32')

# Each sound is a few soft notes: pitch, start, length, loudness.
notes = {
    'pop': [(660, 0, 0.09, 0.05)],
    'step': [(392, 0, 0.12, 0.07)],
    'good': [(523, 0, 0.35, 0.06), (659, 0.1, 0.35, 0.06), (784, 0.2, 0.6, 0.07)],
    'bad': [(294, 0, 0.3, 0.07), (233, 0.16, 0.5, 0.07)],
}
for sound in json.load(open(f'{folder}/sounds-{lang}.json')):
    for pitch, start, length, loud in notes[sound['kind']]:
        t = np.arange(int(length * rate)) / rate
        wave = (np.sin(2 * np.pi * pitch * t) + 0.25 * np.sin(4 * np.pi * pitch * t)) * np.exp(-t * 5 / length)
        wave *= loud * np.minimum(1, t / 0.006) * np.minimum(1, (length - t) / 0.02)
        at = int((sound['t'] + start) * rate)
        size = max(0, min(len(wave), len(mix) - at))
        mix[at:at + size] += wave[:size].astype('float32')
sf.write(f'{folder}/mix-{lang}.wav', np.clip(mix, -0.98, 0.98), rate)
