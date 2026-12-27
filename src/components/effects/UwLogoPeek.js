import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// how long the photo stays up after a tap, if nothing else closes it
const TOUCH_PEEK_MS = 1500;

// Hovering the spinning UW sign stops it and peeks the campus photo.
// The photo is portaled to <body> so it can layer above everything
// without lifting the header (and its nav) with it. Kept as its own
// component so hover state doesn't re-render the rest of the app.
//
// A finger has no "leave": a phone only reports the mouse leaving once
// something else is tapped, so the photo used to stay up for good. On
// touch a tap opens it instead, and it closes on a second tap, a tap
// anywhere else, a scroll, or by itself after a few seconds.
//
// `anchored` positions the photo just under wherever the sign sits
// (used by the new nav). Without it the photo uses the fixed spot
// from App.css that the original header was designed around.
const UwLogoPeek = ({ anchored = false }) => {
  const [active, setActive] = useState(false);
  const [byTouch, setByTouch] = useState(false);
  const [pos, setPos] = useState(null);
  const wrapperRef = useRef(null);

  const show = (touch) => {
    if (anchored && wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      setPos({ left: rect.left + rect.width / 2 - 55, top: rect.bottom + 14 });
    }
    setByTouch(touch);
    setActive(true);
  };

  const hide = () => setActive(false);

  useEffect(() => {
    if (!active || !byTouch) return undefined;
    const tappedAway = (event) => {
      if (!wrapperRef.current || !wrapperRef.current.contains(event.target)) hide();
    };
    const timer = setTimeout(hide, TOUCH_PEEK_MS);
    document.addEventListener('pointerdown', tappedAway);
    window.addEventListener('scroll', hide, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener('pointerdown', tappedAway);
      window.removeEventListener('scroll', hide);
    };
  }, [active, byTouch]);

  return (
    <>
      <span
        ref={wrapperRef}
        className={`uw-logo-wrapper${active ? ' is-peeking' : ''}`}
        onPointerEnter={(event) => event.pointerType === 'mouse' && show(false)}
        onPointerLeave={(event) => event.pointerType === 'mouse' && hide()}
        onPointerDown={(event) => {
          if (event.pointerType === 'mouse') return;
          if (active) hide();
          else show(true);
        }}
      >
        <img src="/images/uw-logo.png" alt="UWaterloo Logo" className="uw-logo" />
      </span>
      {createPortal(
        <img
          src="/images/uw.jpg"
          alt="University of Waterloo"
          className={`uw-peek${active ? ' active' : ''}`}
          style={anchored && pos ? pos : undefined}
        />,
        document.body
      )}
    </>
  );
};

export default UwLogoPeek;
