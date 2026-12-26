import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Hovering the spinning UW sign stops it and peeks the campus photo.
// The photo is portaled to <body> so it can layer above everything
// without lifting the header (and its nav) with it. Kept as its own
// component so hover state doesn't re-render the rest of the app.
//
// `anchored` positions the photo just under wherever the sign sits
// (used by the new nav). Without it the photo uses the fixed spot
// from App.css that the original header was designed around.
const UwLogoPeek = ({ anchored = false }) => {
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState(null);
  const wrapperRef = useRef(null);

  const show = () => {
    if (anchored && wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      setPos({ left: rect.left + rect.width / 2 - 55, top: rect.bottom + 14 });
    }
    setActive(true);
  };

  return (
    <>
      <span
        ref={wrapperRef}
        className="uw-logo-wrapper"
        onMouseEnter={show}
        onMouseLeave={() => setActive(false)}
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
