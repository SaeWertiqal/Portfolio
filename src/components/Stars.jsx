import { useMemo } from 'react';

const STAR_COUNT = 90;

// A field of softly twinkling stars plus the occasional shooting star.
export default function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        '--size': `${1 + Math.random() * 2}px`,
        animationDelay: `${-Math.random() * 6}s`,
        animationDuration: `${3 + Math.random() * 4}s`,
      })),
    []
  );

  return (
    <div className="stars" aria-hidden="true">
      {stars.map((style, i) => <i key={i} style={style} />)}
      <b className="shooting-star" />
      <b className="shooting-star" />
    </div>
  );
}
