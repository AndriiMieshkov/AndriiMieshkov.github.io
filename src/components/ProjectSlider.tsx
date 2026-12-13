import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Project } from '../data/content';
import { useI18n } from '../i18n';
import { useSwipe } from '../hooks/useSwipe';
import { Icon } from './Icon';
import { ShotViewer } from './ShotViewer';
import { Stack } from './Tags';

function Slide({ project, inert = false }: { project: Project; inert?: boolean }) {
  const { t } = useI18n();
  const p = project;
  return (
    <article className={`slide slide--${p.shotKind}`} aria-labelledby={inert ? undefined : `slide-${p.id}`}>
      <div className="slide__media">
        <ShotViewer project={p} inert={inert} />
      </div>
      <div className="slide__text">
        <header>
          <span className="case__tag">{p.tag}</span>
          <h3 id={inert ? undefined : `slide-${p.id}`}>{p.title}</h3>
          <p className="case__meta mono">{p.meta}</p>
        </header>
        <p className="case__summary">{p.summary}</p>
        <ul className="slide__highlights">
          {p.highlights.map((h) => (
            <li key={h.title}>
              <strong>{h.title}.</strong> {h.text}
            </li>
          ))}
        </ul>
        <Stack label={t.projects.stackLabel} items={p.stack} />
        {p.links && (
          <div className="slide__links">
            {p.links.map((l) => (
              <a
                key={l.href}
                className="btn btn--small btn--ghost"
                href={l.href}
                target="_blank"
                rel="noreferrer"
                title={l.note}
                tabIndex={inert ? -1 : undefined}
              >
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
        {p.links?.some((l) => l.note) && <p className="slide__note">{p.links.find((l) => l.note)?.note}</p>}
      </div>
    </article>
  );
}

/**
 * Full-width carousel that loops forever in both directions.
 * The track is [last, ...items, first]; after sliding onto a clone we jump, without animation,
 * to the real slide it copies, so the loop has no visible seam.
 */
export function ProjectSlider({ items }: { items: Project[] }) {
  const { t } = useI18n();
  const n = items.length;
  const [pos, setPos] = useState(1); // index in the extended track
  const [animate, setAnimate] = useState(true);
  const busy = useRef(false);
  const current = (pos - 1 + n) % n;

  const go = useCallback(
    (delta: 1 | -1) => {
      if (busy.current) return;
      busy.current = true;
      setAnimate(true);
      setPos((p) => p + delta);
    },
    [],
  );

  const goTo = (i: number) => {
    if (i === current || busy.current) return;
    busy.current = true;
    setAnimate(true);
    setPos(i + 1);
  };

  // Finish a move: unlock, and if we landed on a clone, jump (without animation) to the real slide.
  const posRef = useRef(pos);
  posRef.current = pos;
  const settle = useCallback(() => {
    busy.current = false;
    const p = posRef.current;
    if (p === 0 || p === n + 1) {
      setAnimate(false);
      setPos(p === 0 ? n : 1);
    }
  }, [n]);

  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target === e.currentTarget) settle();
  };

  // transitionend can be skipped (reduced motion, a hidden tab, an interrupted transition), so a
  // timer settles the move anyway; the slide animation takes 600 ms. Settling twice is harmless.
  useEffect(() => {
    if (!busy.current) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(settle, reduced ? 0 : 700);
    return () => clearTimeout(id);
  }, [pos, settle]);

  // Stop videos in slides that just went out of view.
  const viewportRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    viewportRef.current?.querySelectorAll<HTMLVideoElement>('.slider__slide[aria-hidden="true"] video').forEach((v) => v.pause());
  }, [pos]);

  // The viewport takes the active slide's height (and follows it as images load or the screen
  // resizes), so a short slide never sits above the empty space of a tall one.
  const trackRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  useLayoutEffect(() => {
    const slide = trackRef.current?.children[pos] as HTMLElement | undefined;
    if (!slide) return;
    const measure = () => setHeight(slide.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(slide);
    return () => ro.disconnect();
  }, [pos]);

  // Re-enable the transition one frame after a seamless jump.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const swipe = useSwipe(go, 50);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.target as Element).closest('dialog')) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  const track = n > 1 ? [items[n - 1], ...items, items[0]] : items;

  return (
    <div className="slider" role="region" aria-roledescription={t.a11y.carousel} aria-label={t.projects.title} onKeyDown={onKeyDown}>
      <div className="slider__bar">
        <div className="segmented" role="tablist" aria-label={t.projects.title}>
          {items.map((p, i) => (
            <button key={p.id} type="button" role="tab" aria-selected={i === current} onClick={() => goTo(i)}>
              {p.tab}
            </button>
          ))}
        </div>
        <div className="slider__nav">
          <span className="slider__count mono" aria-live="polite">
            {String(current + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label={t.projects.prev}>
            <Icon name="chevL" />
          </button>
          <button type="button" className="icon-btn" onClick={() => go(1)} aria-label={t.projects.next}>
            <Icon name="chevR" />
          </button>
        </div>
      </div>

      <div className="slider__viewport" ref={viewportRef} style={{ height }} {...swipe}>
        <div
          ref={trackRef}
          className={`slider__track ${animate ? 'is-animated' : ''}`}
          style={{ transform: `translateX(${-pos * 100}%)` }}
          onTransitionEnd={onTransitionEnd}
        >
          {track.map((p, i) => {
            const clone = n > 1 && (i === 0 || i === n + 1);
            const visible = i === pos;
            return (
              <div
                key={`${p.id}-${i}`}
                className="slider__slide"
                role={clone ? undefined : 'group'}
                aria-roledescription={clone ? undefined : t.a11y.slide}
                aria-label={clone ? undefined : `${((i - 1 + n) % n) + 1} / ${n}`}
                aria-hidden={!visible}
                inert={!visible}
              >
                <Slide project={p} inert={clone} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
