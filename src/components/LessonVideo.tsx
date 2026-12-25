import { useState } from 'react';
import { videos } from '../data/videos';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

// The preview build runs where players from other sites are blocked, so there
// the picture opens the video on YouTube.
const canPlay = import.meta.env.MODE !== 'preview';

// The play button that had the focus is gone, so move it to the player. This is
// outside the component so that it runs once, and not on every render.
const focus = (frame: HTMLIFrameElement | null) => frame?.focus();

/** The lesson's YouTube video. YouTube's player loads only after the student presses play. */
export function LessonVideo({ lessonId, second }: { lessonId: string; /** It follows a Code-X video. */ second: boolean }) {
  const { t, lang, count } = useI18n();
  const [swapped, setSwapped] = useState(false);
  const [playing, setPlaying] = useState('');
  const [noPicture, setNoPicture] = useState('');
  const choices = videos[lessonId];
  if (!choices) return null;

  const other = lang === 'en' ? 'ar' : 'en';
  const video = choices[swapped ? other : lang];
  const address = `https://www.youtube.com/watch?v=${video.id}`;

  const cover = (
    <>
      {noPicture !== video.id && (
        <img
          key={video.id}
          src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
          alt=""
          width={1280}
          height={720}
          onError={() => setNoPicture(video.id)}
        />
      )}
      <span className="video-play">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2Z" />
        </svg>
      </span>
    </>
  );

  return (
    <section className="video" aria-labelledby="video-title">
      <h2 id="video-title">{t(second ? 'videoSecondTitle' : 'videoTitle')}</h2>
      <div className="video-screen">
        {playing === video.id ? (
          <iframe
            ref={focus}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&hl=${lang}`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : canPlay ? (
          <button type="button" aria-label={t('videoPlay', { title: video.title })} onClick={() => setPlaying(video.id)}>
            {cover}
          </button>
        ) : (
          <a href={address} target="_blank" rel="noreferrer" aria-label={t('videoPlay', { title: video.title })}>
            {cover}
          </a>
        )}
      </div>
      <p className="video-name"><bdi>{video.title}</bdi></p>
      <p className="video-from">
        <span>{t('videoBy')} <bdi>{video.channel}</bdi></span>
        <span className="with-icon"><Icon name="clock" size={18} /> {count(video.minutes, 'minute')}</span>
        <a href={address} target="_blank" rel="noreferrer">
          {t('videoOnYouTube')} <Icon name="external" size={16} />
        </a>
        <button
          type="button"
          onClick={() => {
            setSwapped(!swapped);
            setPlaying('');
          }}
        >
          {t(swapped ? 'videoThisLanguage' : 'videoOtherLanguage')}
        </button>
      </p>
    </section>
  );
}
