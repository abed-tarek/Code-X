import { useState } from 'react';
import { originals } from '../data/videos';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

/** The video made for this lesson by Code-X. It loads only when the student presses play. */
export function CodexVideo({ lessonId, title }: { lessonId: string; title: string }) {
  const { t, lang, count } = useI18n();
  const [swapped, setSwapped] = useState(false);
  const minutes = originals[lessonId];
  if (!minutes) return null;

  const spoken = swapped ? (lang === 'en' ? 'ar' : 'en') : lang;
  const file = `${import.meta.env.BASE_URL}videos/${lessonId}-${spoken}`;
  return (
    <section className="video" aria-labelledby="codex-video-title">
      <h2 id="codex-video-title">{t('codexTitle')}</h2>
      <div className="video-screen">
        <video key={file} src={`${file}.mp4`} poster={`${file}.jpg`} controls playsInline preload="none" aria-label={title} />
      </div>
      <p className="video-from">
        <span>{t('codexBy')}</span>
        <span className="with-icon"><Icon name="clock" size={18} /> {count(minutes[spoken], 'minute')}</span>
        <button type="button" onClick={() => setSwapped(!swapped)}>{t(swapped ? 'videoThisLanguage' : 'videoOtherLanguage')}</button>
      </p>
    </section>
  );
}
