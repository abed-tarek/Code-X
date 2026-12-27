"""Speak a video's English script with a lively voice, and check every line by listening to it.

    python videos/lively.py <video> <sample of the voice> <Chatterbox folder> <Whisper folder> <output folder>

Writes voice-en.wav and timeline-en.json. The model is Chatterbox (MIT license),
from huggingface.co/onnx-community/chatterbox-ONNX, and it speaks like the voice
in the sample (up to 10 seconds). Needs onnxruntime, tokenizers, faster-whisper,
soundfile and numpy. No two takes are the same, so a line that Whisper does not
recognize is spoken again, and the best take is kept.
"""
import difflib, json, os, re, sys
import numpy as np
import onnxruntime
import soundfile as sf
from faster_whisper import WhisperModel
from tokenizers import Tokenizer
from join import join, trim

RATE = 24000
START, STOP = 6561, 6562
EMOTION, GUIDANCE, TEMPERATURE = 0.7, 0.45, 0.8
TAKES, GOOD = 6, 0.96
THREADS = 2
# Samples in one sound, and how many sounds are drawn in one go
SIZE, GROUP = RATE // 25, 400


class Voice:
    def __init__(self, sample, folder):
        options = onnxruntime.SessionOptions()
        options.log_severity_level = 3
        # Leaves room for a second recording at the same time, and does not keep the processor busy with waiting.
        options.intra_op_num_threads = THREADS
        options.add_session_config_entry('session.intra_op.allow_spinning', '0')
        load = lambda name: onnxruntime.InferenceSession(f'{folder}/onnx/{name}.onnx', options, providers=['CPUExecutionProvider'])
        self.embed, self.model, self.decoder = load('embed_tokens'), load('language_model_q4'), load('conditional_decoder')
        self.words = Tokenizer.from_file(f'{folder}/tokenizer.json')
        self.memory = [entry.name for entry in self.model.get_inputs() if entry.name.startswith('past')]
        self.speaker, self.prompt, self.identity, self.features = load('speech_encoder').run(None, {'audio_values': sample[None]})

    def embedding(self, ids, places):
        return self.embed.run(None, {'input_ids': ids, 'position_ids': places, 'exaggeration': np.array([EMOTION], 'float32')})[0]

    def sounds(self, text, seed):
        """The text as a row of numbers, 25 for each second."""
        random = np.random.default_rng(seed)
        ids = np.array([self.words.encode(text).ids], 'int64')
        places = np.where(ids >= START, 0, np.arange(ids.shape[1])[None] - 1)
        full = np.concatenate((self.speaker, self.embedding(ids, places)), 1)
        # The same without a clear text. Moving away from it keeps the voice close to the text.
        vague, first = full.copy(), self.speaker.shape[1]
        vague[:, first:-1] = vague[:, first:-1].mean(1, keepdims=True)
        now = np.concatenate((full, vague))
        mask = np.ones(now.shape[:2], 'int64')
        past = {name: np.zeros((2, 16, 0, 64), 'float32') for name in self.memory}
        sounds = [START]
        for step in range(1, 100 + 8 * len(text)):
            scores, *memory = self.model.run(None, {'inputs_embeds': now, 'attention_mask': mask, **past})
            score = scores[:, -1].astype('float64')
            score = score[0] + GUIDANCE * (score[0] - score[1])
            used = np.unique(sounds)
            score[used] = np.where(score[used] < 0, score[used] * 1.2, score[used] / 1.2)
            chance = np.exp((score - score.max()) / TEMPERATURE)
            chance[chance < 0.05] = 0
            sound = int(random.choice(len(chance), p=chance / chance.sum()))
            if sound == STOP:
                break
            sounds.append(sound)
            past = dict(zip(self.memory, memory))
            now = np.repeat(self.embedding(np.array([[sound]]), np.array([[step]])), 2, 0)
            mask = np.concatenate((mask, np.ones((2, 1), 'int64')), 1)
        return [sound for sound in sounds if sound < START]

    def speak(self, rows):
        """The samples of several rows of sounds. Together they are made much faster than one by one."""
        spoken = self.decoder.run(None, {'speech_tokens': np.concatenate((self.prompt, np.array([sum(rows, [])], 'int64')), 1), 'speaker_embeddings': self.identity, 'speaker_features': self.features})[0].squeeze().astype('float32')
        ends = np.cumsum([len(row) for row in rows]) * SIZE
        return [spoken[end - len(row) * SIZE:end] for row, end in zip(rows, ends)]


SMALL = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()


def in_words(number):
    if number < 20:
        return SMALL[number]
    if number < 100:
        return TENS[number // 10 - 2] + (SMALL[number % 10] if number % 10 else '')
    if number < 1000:
        return SMALL[number // 100] + 'hundred' + ('and' + in_words(number % 100) if number % 100 else '')
    return in_words(number // 1000) + 'thousand' + (in_words(number % 1000) if number % 1000 else '')


def letters(text):
    """Only what can be heard, with every number in words."""
    text = re.sub(r'(?<=\w)\.(?=\w)', 'dot', text.lower().replace('jpeg', 'jaypeg'))
    text = re.sub(r'\d+', lambda number: in_words(int(number[0])), text)
    return re.sub(r'[\W_]', '', text)


def sample_of(path):
    samples, rate = sf.read(path, dtype='float32', always_2d=True)
    return at_rate(samples.mean(1), rate, RATE)[: 10 * RATE]


def at_rate(samples, old, new):
    length = int(len(samples) * new / old)
    return np.interp(np.arange(length) * old / new, np.arange(len(samples)), samples).astype('float32')


if __name__ == '__main__':
    video, sample, chatterbox, whisper, out = sys.argv[1:6]
    script = json.load(open(f'{os.path.dirname(os.path.abspath(__file__))}/{video}/script.json', encoding='utf8'))
    os.makedirs(out, exist_ok=True)
    voice = Voice(sample_of(sample), chatterbox)
    ears = WhisperModel(whisper, device='cpu', compute_type='int8')
    texts = [cue.get('sayEn', cue['en']).replace('’', "'") for cue in script['cues']]
    best = [(-1, None, '')] * len(texts)
    for take in range(TAKES):
        groups, size = [[]], 0
        for i, text in enumerate(texts):
            if best[i][0] > GOOD:
                continue
            row = voice.sounds(text, 100 * i + take)
            if size + len(row) > GROUP and groups[-1]:
                groups.append([])
                size = 0
            groups[-1].append((i, row))
            size += len(row)
        for group in filter(None, groups):
            for (i, _), samples in zip(group, voice.speak([row for _, row in group])):
                samples = trim(samples, RATE)
                # With silence around it, Whisper does not lose the first and last word.
                quiet = np.zeros(8000, 'float32')
                parts, _ = ears.transcribe(np.concatenate((quiet, at_rate(samples, RATE, 16000), quiet)), language='en', condition_on_previous_text=False)
                heard = ' '.join(part.text for part in parts)
                same = difflib.SequenceMatcher(None, letters(texts[i]), letters(heard), False).ratio()
                # Far too long means that it went on after the text.
                if len(samples) / RATE > 1.5 + len(texts[i]) / 9:
                    same -= 0.2
                best[i] = max(best[i], (same, samples, heard), key=lambda one: one[0])
    for cue, (same, _, heard) in zip(script['cues'], best):
        if same <= GOOD:
            print(f'Listen to "{cue["id"]}", {same:.0%} was recognized: {heard.strip()}')
    join(script, 'en', [samples * 0.09 / np.sqrt((samples ** 2).mean()) for _, samples, _ in best], RATE, out)
