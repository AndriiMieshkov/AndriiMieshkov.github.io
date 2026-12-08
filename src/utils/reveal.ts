import type { CSSProperties } from 'react';

/** Staggers a `[data-reveal]` element: step `n` starts n × 90 ms later (see styles.css). */
export const revealDelay = (n: number) => ({ '--d': n }) as CSSProperties;
