"""The Arabic voice: SILMA TTS (MIT, model Apache-2.0), which copies the sound of narrator-ar.wav.

It needs pip install silma-tts soundfile, and a folder with model.pt, vocab.txt and
config.yaml from huggingface.co/silma-ai/silma-tts. Expect several seconds of work for
each second of speech.
"""
import os, sys, types

# These helpers add vowels and spell out numbers. `sayAr` already has both.
for name, part in [('nemo_text_processing', None), ('nemo_text_processing.text_normalization', None),
                   ('nemo_text_processing.text_normalization.normalize', 'Normalizer'), ('catt_tashkeel', 'CATTEncoderOnly')]:
    module = sys.modules[name] = types.ModuleType(name)
    if part:
        setattr(module, part, None)

import numpy as np
import soundfile as sf
import torch
import torchaudio
from hydra.utils import get_class
from omegaconf import OmegaConf


def read(path, *_, **__):
    samples, rate = sf.read(path, dtype='float32', always_2d=True)
    return torch.from_numpy(samples.T.copy()), rate


torchaudio.load = read
import silma_tts.infer.utils_infer as silma

NARRATOR = f'{os.path.dirname(os.path.abspath(__file__))}/narrator-ar.wav'
NARRATOR_SAYS = 'الحَاسُوبُ لَا يُخَمِّنُ أَبَدًا مَا تَقْصِدُه. إِنَّهُ يُنَفِّذُ مَا كَتَبْتَهُ بِالضَّبْط.'


class Voice:
    def __init__(self, folder):
        config = OmegaConf.load(f'{folder}/config.yaml').model
        self.vocoder = silma.load_vocoder('vocos', False, '', 'cpu')
        self.model = silma.load_model(get_class(f'silma_tts.model.{config.backbone}'), config.arch, f'{folder}/model.pt', 'vocos', f'{folder}/vocab.txt', 'euler', False, 'cpu')
        # Half precision is several times faster on processors that have it, but only this part can use it.
        transformer = self.model.transformer
        forward = transformer.forward

        def fast(*args, **kwargs):
            with torch.autocast('cpu', dtype=torch.bfloat16):
                return forward(*args, **kwargs).float()

        transformer.forward = fast
        self.narrator = silma.preprocess_ref_audio_text(NARRATOR, NARRATOR_SAYS, show_info=lambda *_: None)

    def speak(self, text, speed, take=1):
        """Another `take` says the same a little differently."""
        torch.manual_seed(take)
        samples, rate, _ = silma.infer_process(*self.narrator, text, self.model, self.vocoder, 'vocos', show_info=lambda *_: None, progress=None, nfe_step=32, speed=speed, device='cpu', cross_fade_duration=0)
        return np.asarray(samples, 'float32'), rate
