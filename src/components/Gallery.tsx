import { useCallback, useState } from 'react';
import type { Shot } from '../data/content';
import { useI18n } from '../i18n';
import { useSwipe } from '../hooks/useSwipe';
import { Icon } from './Icon';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Thumbs } from './Thumbs';

interface Props {
  desktop: Shot[];
  mobile: Shot[];
}

type Mode = 'desktop' | 'mobile';

export function Gallery({ desktop, mobile }: Props) {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>('desktop');
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const shots = mode === 'desktop' ? desktop : mobile;
  const shot = shots[index];

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + shots.length) % shots.length), [shots.length]);

  const swipe = useSwipe(go);

  const switchMode = (m: Mode) => {
    setMode(m);
    setIndex(0);
  };

  return (
    <div className={`gallery gallery--${mode}`}>
      <div className="gallery__bar">
        <div className="segmented" role="tablist" aria-label={t.a11y.screenshots}>
          {(['desktop', 'mobile'] as Mode[]).map((m) => (
            <button key={m} role="tab" type="button" aria-selected={mode === m} onClick={() => switchMode(m)}>
              {m === 'desktop' ? t.vien.desktopTab : t.vien.mobileTab}
            </button>
          ))}
        </div>
        <p className="gallery__counter mono" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
        </p>
      </div>

      <div className="gallery__stage" {...swipe}>
        <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => go(-1)} aria-label={t.a11y.prev}>
          <Icon name="chevL" />
        </button>

        <button type="button" className="gallery__frame" onClick={() => setZoomed(true)} aria-label={`${shot.caption} — ${t.vien.open}`}>
          {mode === 'desktop' ? (
            <span className="browser">
              <span className="browser__bar" aria-hidden="true">
                <i /><i /><i />
                <span className="browser__url mono">cabinet.vien.health</span>
              </span>
              <Img key={shot.id} id={shot.id} alt={shot.caption} sizes="(max-width: 1100px) 92vw, 760px" />
            </span>
          ) : (
            <span className="phone">
              <Img key={shot.id} id={shot.id} alt={shot.caption} sizes="(max-width: 600px) 64vw, 300px" />
            </span>
          )}
          <span className="gallery__zoom" aria-hidden="true">
            <Icon name="expand" size={16} />
          </span>
        </button>

        <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => go(1)} aria-label={t.a11y.next}>
          <Icon name="chevR" />
        </button>
      </div>

      <p className="gallery__caption">{shot.caption}</p>

      <Thumbs shots={shots} index={index} onSelect={setIndex} className="gallery__thumbs" sizes="120px" />

      <Lightbox shot={zoomed ? shot : null} rounded={mode === 'mobile'} onClose={() => setZoomed(false)} onStep={go} />
    </div>
  );
}
