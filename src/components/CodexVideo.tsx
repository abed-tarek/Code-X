import { useState } from 'react';
import { arabicVoice, originals } from '../data/videos';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

/** The video made for this lesson by Code-X. It loads only when the student presses play. */
export function CodexVideo({ lessonId, title }: { lessonId: string; title: string }) {
  const { t, lang, count } = useI18n();
  const [swapped, setSwapped] = useState(false);
  const minutes = originals[lessonId];
  if (!minutes) return null;

  const wanted = swapped ? (lang === 'en' ? 'ar' : 'en') : lang;
  const spoken = minutes[wanted] ? wanted : 'en';
  const name = spoken === 'ar' ? `${title} | ${arabicVoice}` : title;
  const file = `${import.meta.env.BASE_URL}videos/${lessonId}-${spoken}`;
  return (
    <section className="video" aria-labelledby="codex-video-title">
      <h2 id="codex-video-title">{t('codexTitle')}</h2>
      <div className="video-screen">
        <video key={file} src={`${file}.mp4`} poster={`${file}.jpg`} controls playsInline preload="none" aria-label={name} />
      </div>
      {spoken === 'ar' && <p className="video-name"><bdi>{name}</bdi></p>}
      <p className="video-from">
        <span>{t('codexBy')}</span>
        <span className="with-icon"><Icon name="clock" size={18} /> {count(minutes[spoken] ?? minutes.en, 'minute')}</span>
        {minutes.ar
          ? <button type="button" onClick={() => setSwapped(!swapped)}>{t(swapped ? 'videoThisLanguage' : 'videoOtherLanguage')}</button>
          : lang === 'ar' && <span>{t('codexEnglish')}</span>}
      </p>
    </section>
  );
}
