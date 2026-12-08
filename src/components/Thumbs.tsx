import type { Shot } from '../data/content';
import { Icon } from './Icon';
import { Img } from './Img';

interface Props {
  shots: Shot[];
  index: number;
  onSelect: (i: number) => void;
  className: string;
  sizes: string;
  inert?: boolean;
}

/** Thumbnail strip that selects a screenshot. */
export function Thumbs({ shots, index, onSelect, className, sizes, inert = false }: Props) {
  return (
    <div className={className} role="list">
      {shots.map((s, i) => (
        <button
          key={s.id}
          type="button"
          role="listitem"
          className={i === index ? 'is-active' : ''}
          aria-current={i === index}
          aria-label={s.caption}
          tabIndex={inert ? -1 : undefined}
          onClick={() => onSelect(i)}
        >
          <Img id={s.id} alt="" sizes={sizes} />
          {s.video && (
            <span className="thumbs__play" aria-hidden="true">
              <Icon name="play" size={14} />
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
