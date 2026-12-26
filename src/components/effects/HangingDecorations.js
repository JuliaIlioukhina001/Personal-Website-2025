import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './HangingDecorations.css';
import SwingBadge from './SwingBadge';

const DECORATIONS = [
  { type: 'star', length: '200px', delay: '0s' },
  { type: 'circle', length: '180px', delay: '0.1s' },
  { type: 'star', length: '185px', delay: '0.2s' },
  { type: 'circle', length: '200px', delay: '0.15s' },
  { type: 'star', length: '150px', delay: '0.25s' },
  { type: 'circle', length: '160px', delay: '0.3s' },
  { type: 'star', length: '130px', delay: '0.35s' },
  { type: 'circle', length: '180px', delay: '0.4s' },
  { type: 'star', length: '190px', delay: '0.45s' },
  { type: 'circle', length: '200px', delay: '0.5s' },
  { type: 'star', length: '160px', delay: '0.55s' },
  { type: 'circle', length: '170px', delay: '0.6s' },
];

// The strings of stars and circles on their own. They sway while the
// mouse is over them, and a click or tap anywhere on the cluster gives
// them a harder push that swings out and settles. `count` trims how
// many hang; `className` lets a page place the cluster itself.
const KICK_MS = 3400; // one push: 2.6s of swing plus the longest string's delay

export const HangingStrings = ({ count = DECORATIONS.length, className = '' }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  // 0 = not pushed; otherwise it counts pushes, so a second tap during
  // a swing restarts it (the two halves use differently named keyframes)
  const [kick, setKick] = useState(0);
  const kickTimeout = useRef(null);
  const lastTouch = useRef(0);

  // Cleanup timeout on unmount
  useEffect(() => () => clearTimeout(kickTimeout.current), []);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch') lastTouch.current = Date.now();
    clearTimeout(kickTimeout.current);
    setKick((n) => n + 1);
    kickTimeout.current = setTimeout(() => setKick(0), KICK_MS);
  };

  // A tap on a touch screen is followed by a made-up mouseenter that is
  // never matched by a mouseleave; ignore it, or they would sway forever.
  const handleMouseEnter = () => {
    if (Date.now() - lastTouch.current > 1200) setIsAnimating(true);
  };

  const motion = kick ? (kick % 2 ? 'kick-a' : 'kick-b') : isAnimating ? 'swing' : '';

  return (
    <div
      className={`hanging-decorations${className ? ` ${className}` : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsAnimating(false)}
      onPointerDown={handlePointerDown}
    >
      {DECORATIONS.slice(0, count).map((dec, index) => (
        <div
          key={index}
          className={`string ${motion}`}
          style={{
            '--string-length': dec.length,
            // the same length as a bare number, for pages that scale the cluster
            '--len': parseInt(dec.length, 10),
            '--animation-delay': dec.delay
          }}
        >
          <div className="string-line" />
          <div className={`decoration ${dec.type}`} />
        </div>
      ))}
    </div>
  );
};

// The original fixed-position set (moon, badge and strings) used by
// the pages that still have the old header.
const HangingDecorations = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [scrollVisible, setScrollVisible] = useState(true);
  const location = useLocation();

  // Hide decorations on personal and blogs pages
  useEffect(() => {
    setIsVisible(location.pathname !== '/personal' && location.pathname !== '/blogs');
  }, [location.pathname]);

  // Hide decorations when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      // Hide when scrolled down more than 50px
      setScrollVisible(window.scrollY < 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // If not visible, don't render
  if (!isVisible || !scrollVisible) return null;

  return (
    <>
      <div className="crescent-moon" />
      <SwingBadge />
      <HangingStrings />
    </>
  );
};

export default HangingDecorations;
