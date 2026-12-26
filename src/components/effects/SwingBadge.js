import React, { useEffect, useRef } from 'react';
import './SwingBadge.css';

// Lanyard badge with 2D spring physics (Vercel-badge style): the card
// hangs from an elastic string. Pull it anywhere - the string stretches
// and fights back the further it goes - and on release it snaps back,
// bounces and dangles until it settles.
const REST_LEN = 118; // natural string length (px), unless a page asks for another
const SPRING_K = 210; // string elasticity
const GRAVITY = 2200; // px/s^2
const DAMPING = 1.6; // air resistance
const MAX_STRETCH = 1100; // the most the string gives past its rest length (px)
const FIRM_STRETCH = 240; // past this much stretch the string pulls back more gently,
const SOFT_PULL = 0.3; // so letting go of a very long pull doesn't fling the card off the page
const TILT_K = 95; // how hard the card swings back in line with the string
const TILT_DAMPING = 8.5; // lower = more wobble on the way
const LEAN = 0.00042; // how far the card trails behind a moving hand (rad per px/s)

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// `stringLength` is how long the lanyard hangs before it starts to stretch.
const SwingBadge = ({ stringLength = REST_LEN }) => {
  const pivotRef = useRef(null);
  const stringRef = useRef(null);
  const cardRef = useRef(null);
  const sim = useRef({
    x: 30, // start nudged sideways so it sways on load
    y: stringLength,
    vx: 0,
    vy: 0,
    tilt: 0, // the card's own angle: it chases the string's, with some swing
    tiltV: 0,
    handVX: 0, // how fast the hand holding it is moving sideways
    dragging: false,
    grabDX: 0,
    grabDY: 0,
    zoom: 1, // CSS scale on the pivot, so pointer px map to badge px
    lastT: null,
    hist: []
  });

  // physics + render loop
  useEffect(() => {
    let raf;
    const tick = (t) => {
      const s = sim.current;
      if (s.lastT == null) s.lastT = t;
      const dt = Math.min((t - s.lastT) / 1000, 0.032);
      s.lastT = t;

      if (!s.dragging) {
        const d = Math.hypot(s.x, s.y) || 0.0001;
        let ax = 0;
        let ay = GRAVITY;
        if (d > stringLength) {
          // the string only pulls when taut
          const over = d - stringLength;
          const pull = over <= FIRM_STRETCH ? over : FIRM_STRETCH + (over - FIRM_STRETCH) * SOFT_PULL;
          const f = (SPRING_K * pull) / d;
          ax -= f * s.x;
          ay -= f * s.y;
        }
        ax -= DAMPING * s.vx;
        ay -= DAMPING * s.vy;
        s.vx += ax * dt;
        s.vy += ay * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }

      const dist = Math.hypot(s.x, s.y) || 0.0001;
      const phi = Math.atan2(-s.x, s.y); // rotation that points the string at the card

      // The card hangs from its top edge, so it doesn't turn rigidly with
      // the string: it swings towards the string's angle and overshoots a
      // little, and while it is being carried its bottom trails behind.
      s.handVX *= 0.86; // a hand that stops moving stops pulling
      const target = phi + (s.dragging ? clamp(s.handVX * LEAN, -0.5, 0.5) : 0);
      s.tiltV += (TILT_K * (target - s.tilt) - TILT_DAMPING * s.tiltV) * dt;
      s.tilt += s.tiltV * dt;

      if (stringRef.current) {
        // a stretched string gets thinner
        const thin = dist > stringLength ? clamp(Math.sqrt(stringLength / dist), 0.35, 1) : 1;
        stringRef.current.style.height = `${dist}px`;
        stringRef.current.style.transform = `rotate(${phi}rad) scaleX(${thin})`;
      }
      if (cardRef.current) {
        cardRef.current.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.tilt}rad)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stringLength]);

  // drag interaction: the card follows the pointer, against the string
  useEffect(() => {
    const s = sim.current;
    const card = cardRef.current;

    // where the pointer is, in the badge's own px, measured from the pivot
    const pointerAt = (e) => {
      const rect = pivotRef.current.getBoundingClientRect();
      return [(e.clientX - rect.left) / s.zoom, (e.clientY - rect.top) / s.zoom];
    };

    const onMove = (e) => {
      if (!s.dragging) return;
      const [px, py] = pointerAt(e);
      let x = px - s.grabDX;
      let y = py - s.grabDY;

      // Past its rest length the string resists: each extra px of pull
      // moves the card a little less, up to MAX_STRETCH.
      const d = Math.hypot(x, y) || 0.0001;
      if (d > stringLength) {
        const give = MAX_STRETCH * (1 - Math.exp(-(d - stringLength) / MAX_STRETCH));
        const k = (stringLength + give) / d;
        x *= k;
        y *= k;
      }

      const now = performance.now();
      const prev = s.hist[s.hist.length - 1];
      if (prev && now - prev.t > 1) {
        s.handVX = s.handVX * 0.5 + (((x - prev.x) / (now - prev.t)) * 1000) * 0.5;
      }
      s.x = x;
      s.y = y;
      s.hist.push({ t: now, x, y });
      if (s.hist.length > 5) s.hist.shift();
    };

    const onUp = (e) => {
      if (!s.dragging) return;
      s.dragging = false;
      card?.classList.remove('is-grabbed');
      if (e && card?.hasPointerCapture?.(e.pointerId)) card.releasePointerCapture(e.pointerId);
      // let go: it keeps the speed the hand was moving at
      const h = s.hist;
      if (h.length >= 2) {
        const a = h[0];
        const b = h[h.length - 1];
        const dt = (b.t - a.t) / 1000;
        if (dt > 0.001 && performance.now() - b.t < 120) {
          const cap = (v) => clamp(v, -2600, 2600);
          s.vx = cap((b.x - a.x) / dt);
          s.vy = cap((b.y - a.y) / dt);
        }
      }
      s.hist = [];
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    const onDown = (e) => {
      e.preventDefault();
      // a page may draw the badge smaller (CSS `scale` on the pivot)
      s.zoom = parseFloat(getComputedStyle(pivotRef.current).scale) || 1;
      const [px, py] = pointerAt(e);
      // keep the point you grabbed under the cursor
      s.grabDX = px - s.x;
      s.grabDY = py - s.y;
      s.dragging = true;
      s.vx = 0;
      s.vy = 0;
      s.handVX = 0;
      s.hist = [];
      card.classList.add('is-grabbed');
      // keep getting moves even if the pointer leaves the card or window
      try {
        card.setPointerCapture(e.pointerId);
      } catch (err) {
        /* not every pointer can be captured; the window listeners cover it */
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    };

    card?.addEventListener('pointerdown', onDown);
    return () => {
      card?.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [stringLength]);

  return (
    <div className="swing-badge-pivot" ref={pivotRef}>
      <div className="swing-badge-string" ref={stringRef} />
      <div className="swing-badge-card" ref={cardRef}>
        <div className="swing-badge-clip" />
        <div className="swing-badge-slot" />
        <img className="swing-badge-photo" src="/images/badge-photo.jpg" alt="Julia" draggable="false" />
      </div>
    </div>
  );
};

export default SwingBadge;
