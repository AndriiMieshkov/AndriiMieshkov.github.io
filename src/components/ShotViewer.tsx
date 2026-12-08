import { useCallback, useState } from 'react';
import type { Project } from '../data/content';
import { useI18n } from '../i18n';
import { Icon } from './Icon';
import { Img, largestSrc } from './Img';
import { Lightbox } from './Lightbox';
import { Thumbs } from './Thumbs';

/** One project's screenshots: a framed stage, thumbnails and a full-size lightbox. */
export function ShotViewer({ project, inert = false }: { project: Project; inert?: boolean }) {
  const { t } = useI18n();
  const { shots, shotKind } = project;
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const shot = shots[index];
  const step = useCallback((d: 1 | -1) => setIndex((i) => (i + d + shots.length) % shots.length), [shots.length]);
  const phone = shotKind === 'phone';

  return (
    <div className={`viewer viewer--${shotKind}`}>
      {shot.video ? (
        // A video plays in place (native controls include fullscreen), so it is not a lightbox button.
        <div className="viewer__stage viewer__stage--video">
          <span className="phone phone--video">
            <video
              key={shot.video}
              src={shot.video}
              poster={largestSrc(shot.id)}
              controls
              muted
              playsInline
              preload="none"
              aria-label={`${t.a11y.video}: ${shot.caption}`}
              tabIndex={inert ? -1 : undefined}
            />
          </span>
        </div>
      ) : (
        <button
          type="button"
          className="viewer__stage"
          onClick={() => setZoomed(true)}
          aria-label={`${shot.caption} — ${t.vien.open}`}
          tabIndex={inert ? -1 : undefined}
        >
          {phone ? (
            <span className="phone">
              <Img key={shot.id} id={shot.id} alt={shot.caption} sizes="(max-width: 600px) 56vw, 260px" />
            </span>
          ) : (
            <span className="viewer__screen">
              <Img key={shot.id} id={shot.id} alt={shot.caption} sizes="(max-width: 1100px) 92vw, 620px" />
            </span>
          )}
          <span className="gallery__zoom" aria-hidden="true">
            <Icon name="expand" size={16} />
          </span>
        </button>
      )}
      <p className="viewer__caption">{shot.caption}</p>
      <Thumbs
        shots={shots}
        index={index}
        onSelect={setIndex}
        className="viewer__thumbs"
        sizes={phone ? '48px' : '120px'}
        inert={inert}
      />
      {!inert && <Lightbox shot={zoomed ? shot : null} rounded={phone} onClose={() => setZoomed(false)} onStep={step} />}
    </div>
  );
}
