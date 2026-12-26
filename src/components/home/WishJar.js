import React, { useEffect, useRef, useState } from 'react';
import './WishJar.css';

// a five-pointed star round 0,0
const STAR = 'M0,-11 L3.1,-3.6 L11,-3.2 L4.9,1.8 L6.9,9.6 L0,5.3 L-6.9,9.6 L-4.9,1.8 L-11,-3.2 L-3.1,-3.6 Z';
const WISH_MS = 3600;

// A corked jar on the hill with a star caught in it, in the same white
// line as the bear and the astronaut. Click it: the cork pops, "make a
// wish" floats up, and the star shoots out and away across the sky
// toward the moon. One star, one wish: the jar stays empty after that,
// its cork lying beside it, until the page is loaded again.
const WishJar = () => {
  // 'full' -> 'wishing' (the few seconds the star is in flight) -> 'empty'
  const [state, setState] = useState('full');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const wish = () => {
    if (state !== 'full') return;
    setState('wishing');
    timer.current = setTimeout(() => setState('empty'), WISH_MS);
  };
  const wishing = state === 'wishing';

  return (
    <button
      type="button"
      className={`wish-jar is-${state}`}
      aria-label={state === 'full' ? 'Make a wish' : 'An empty jar: its star has flown'}
      disabled={state === 'empty'}
      onClick={wish}
    >
      <svg className="wish-jar__art" viewBox="0 0 60 80" aria-hidden="true">
        <path className="wish-jar__cork" d="M19,15 L21,5 H39 L41,15 Z" />
        <path className="wish-jar__glass" d="M15,22 C15,27 8,29 8,37 V66 C8,71 12,74 18,74 H42 C48,74 52,71 52,66 V37 C52,29 45,27 45,22 Z" />
        <rect className="wish-jar__glass" x="12" y="15" width="36" height="8" rx="3" />
        <path className="wish-jar__glint" d="M14,42 V62" />
        <g className="wish-jar__star">
          <path d={STAR} transform="translate(30 52)" />
        </g>
        <circle className="wish-jar__dust" cx="20" cy="38" r="1.2" />
        <circle className="wish-jar__dust" cx="42" cy="64" r="1" />
        <circle className="wish-jar__dust" cx="41" cy="40" r="0.8" />
      </svg>
      {wishing && (
        <>
          <span className="wish-jar__words">make a wish</span>
          <span className="wish-jar__flyer" aria-hidden="true">
            <span className="wish-jar__trail" />
            <svg viewBox="-13 -13 26 26">
              <path d={STAR} />
            </svg>
          </span>
        </>
      )}
    </button>
  );
};

export default WishJar;
