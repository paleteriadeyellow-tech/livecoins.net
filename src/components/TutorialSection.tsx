import { useState } from 'react';
import { tutorialEmbedUrl, tutorialThumbnailUrl, TUTORIAL_VIDEO_URL } from '../data/content';
import { Icon } from './Icon';

/** Video tutorial: carga YouTube solo cuando la persona da play. */
export function TutorialVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div>
      <div className="video-frame">
        {playing ? (
          <iframe
            src={tutorialEmbedUrl(true)}
            title="Tutorial de Livecoins"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <>
            <img src={tutorialThumbnailUrl} alt="" loading="lazy" />
            <button type="button" className="play" onClick={() => setPlaying(true)} aria-label="Reproducir el tutorial de Livecoins">
              <span>
                <Icon name="play" size={30} />
              </span>
            </button>
          </>
        )}
      </div>
      <div className="video-meta">
        <span>Tutorial completo: de la instalación a tu primer LIVE.</span>
        <a href={TUTORIAL_VIDEO_URL} target="_blank" rel="noopener noreferrer">
          Ver en YouTube
        </a>
      </div>
    </div>
  );
}
