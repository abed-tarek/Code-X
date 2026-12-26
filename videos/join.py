"""Put the spoken lines of a video after each other, with the pauses of its script."""
import json
import numpy as np
import soundfile as sf


def trim(samples, rate):
    """Without the silence around a line. The pauses come from the script."""
    loud = np.flatnonzero(np.abs(samples) > 0.01)
    # Keep a breath on both sides.
    edge = int(rate * 0.05)
    return samples[max(0, loud[0] - edge): loud[-1] + 2 * edge]


def join(script, lang, lines, rate, out):
    """Writes voice-<lang>.wav and timeline-<lang>.json. `lines` has the sound of each cue."""
    parts, cues, now = [], [], 0.0
    for cue, samples in zip(script['cues'], lines, strict=True):
        before, after, length = cue.get('before', 0), cue.get('after', 0.35), len(samples) / rate
        parts += [np.zeros(int(before * rate), 'float32'), samples, np.zeros(int(after * rate), 'float32')]
        cues.append({'id': cue['id'], 'text': cue[lang], 'from': round(now + before, 3), 'to': round(now + before + length, 3)})
        now += before + length + after
    sf.write(f'{out}/voice-{lang}.wav', np.clip(np.concatenate(parts), -0.98, 0.98), rate)
    json.dump({'length': round(now, 3), 'cues': cues}, open(f'{out}/timeline-{lang}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(lang, round(now, 1), 'seconds')
