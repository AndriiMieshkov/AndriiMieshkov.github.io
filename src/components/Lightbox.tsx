import { useEffect, useRef } from 'react';
import type { Shot } from '../data/content';
import { useI18n } from '../i18n';
import { useSwipe } from '../hooks/useSwipe';
import { Icon } from './Icon';
import { largestSrc } from './Img';

interface Props {
  shot: Shot | null; // null = closed
  rounded?: boolean;
  onClose: () => void;
  onStep: (delta: 1 | -1) => void;
}

/** Full-size screenshot viewer on a native modal <dialog> (focus trap, Esc to close). */
export function Lightbox({ shot, rounded = false, onClose, onStep }: Props) {
  const { t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const swipe = useSwipe(onStep);
  const open = shot !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onStep]);

  return (
    <dialog ref={ref} className="lightbox" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      {shot && (
        <figure className={`lightbox__figure ${rounded ? 'lightbox__figure--mobile' : ''}`} {...swipe}>
          {shot.video ? (
            <video src={shot.video} poster={largestSrc(shot.id)} controls autoPlay muted playsInline aria-label={shot.caption} />
          ) : (
            <img src={largestSrc(shot.id)} alt={shot.caption} />
          )}
          <figcaption>{shot.caption}</figcaption>
        </figure>
      )}
      <button type="button" className="icon-btn lightbox__close" onClick={onClose} aria-label={t.a11y.close}>
        <Icon name="close" />
      </button>
      <button type="button" className="icon-btn lightbox__nav lightbox__nav--prev" onClick={() => onStep(-1)} aria-label={t.a11y.prev}>
        <Icon name="chevL" />
      </button>
      <button type="button" className="icon-btn lightbox__nav lightbox__nav--next" onClick={() => onStep(1)} aria-label={t.a11y.next}>
        <Icon name="chevR" />
      </button>
    </dialog>
  );
}
