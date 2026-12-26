import React, { useEffect, useRef, useState } from 'react';
import './HamsterWheel.css';

// Everything here is drawn in the room art's own coordinates (1728x510).

// The wheel is drawn in its own small frame: x is measured from the
// middle of its stand and y from the surface it stands on (up is
// negative). HUB_Y is the wheel's centre, R its rim.
const HUB_Y = -46;
const R = 38;
// Where that frame goes in the room: the middle of the top book of the
// stack beside the laptop, and how much bigger to draw it.
const SPOT = { x: 922, y: 362, scale: 1.6 };
const inRoom = (x, y) => [SPOT.x + x * SPOT.scale, SPOT.y + y * SPOT.scale];
// The dynamo's lead: off the back of the dynamo, over the front edge of
// the books, down their spines and across the desk to the LED string.
const [LEAD_X, LEAD_Y] = inRoom(46, -4);
// The wheel is the only thing here that is redrawn every frame, so it
// gets a small drawing of its own, just big enough to hold it: the
// browser then has this patch to repaint and not the whole room.
const BOX = { x: 838, y: 208, w: 172, h: 168 };
const pct = (n, of) => `${((n / of) * 100).toFixed(3)}%`;
const BOX_STYLE = {
  left: pct(BOX.x, 1728),
  top: pct(BOX.y, 510),
  width: pct(BOX.w, 1728),
  height: pct(BOX.h, 510),
};

// The string of LEDs taped along the desk's front edge. It hangs in
// twelve shallow loops; four bulbs to a loop.
const STRING_X0 = 16;
const STRING_X1 = 1712;
const LOOPS = 12;
const LOOP_W = (STRING_X1 - STRING_X0) / LOOPS;
const stringY = (x) => 491 + 4 * Math.sin((Math.PI * ((x - STRING_X0) % LOOP_W)) / LOOP_W) ** 2;
const STRING_PATH = Array.from({ length: 213 }, (_, i) => {
  const x = STRING_X0 + (i * (STRING_X1 - STRING_X0)) / 212;
  return `${i ? 'L' : 'M'}${x.toFixed(1)},${stringY(x).toFixed(1)}`;
}).join(' ');
const LED_COLOURS = ['pink', 'white', 'lilac'];
const LEDS = Array.from({ length: LOOPS * 4 }, (_, i) => {
  const x = STRING_X0 + LOOP_W * (Math.floor(i / 4) + [0.14, 0.38, 0.62, 0.86][i % 4]);
  return { x, y: stringY(x), colour: LED_COLOURS[i % 3], delay: ((i * 7) % 13) * -0.11, beat: 0.34 + ((i * 5) % 7) * 0.05 };
});
const TAPES = Array.from({ length: LOOPS + 1 }, (_, i) => STRING_X0 + i * LOOP_W);

const RUNGS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * 2 * Math.PI;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  return `M${(c * (R - 5)).toFixed(1)},${(HUB_Y + s * (R - 5)).toFixed(1)} L${(c * R).toFixed(1)},${(HUB_Y + s * R).toFixed(1)}`;
}).join(' ');

// Each paw is a stub whose top is buried well inside the body and whose
// sole rests on the rim. It pivots about that buried top and only shifts
// a little, so through the whole stride its top stays covered by (or on
// top of) the body: a paw never comes loose from him.
// The far pair, drawn behind him, start higher still, since any extra
// length is out of sight.
const PAW_TOP = -21;
const FAR_PAW_TOP = -24.5;
const PAW_SOLE = -13.8;
const pawTop = (i) => (i < 2 ? FAR_PAW_TOP : PAW_TOP);

// His silhouette, side on and facing right: a hamster has no neck, so
// head and body are one pear shape, blunt muzzle at the front, round
// rump behind, flat underneath.
const HAMSTER_BODY =
  'M23,-27.5 C22.5,-32 18.5,-37.5 12,-39 C5,-41.5 -6,-42 -13,-38.5 C-19.5,-35 -22.5,-28.5 -20.5,-23 C-19,-18.5 -13,-16.5 -5,-16.5 L6,-16.5 C12,-16.5 17,-18 20,-21 C22,-23 23.3,-25 23,-27.5 Z';
// The grey of his back. Its lower edge runs under the eye and then rises
// and falls in three arches along the flank, the marking a winter white
// (Djungarian) dwarf hamster has where the grey meets the white belly.
const HAMSTER_COAT =
  'M25,-28.5 C20,-26.5 16,-25.5 12,-27 C9,-30.5 5,-30.5 2,-26 C0,-23.5 -2,-24 -4,-27 C-7,-30.5 -10,-29 -12,-25 C-14,-21.5 -18,-20.5 -24,-21 L-26,-46 L26,-46 Z';

const REST_MS = 2600; // how long he stops to catch his breath
// Wheel speed at full run, degrees a second: an easy trot. The rungs are
// 30 degrees apart, so even on a slow device each frame moves them only
// a small part of that gap. (When a frame moves them near half a gap the
// eye can't tell which way they went, and the wheel seems to stutter.)
const SPIN = 90;

// A hamster running in a wheel on top of the books, driving a little dynamo that
// lights the string of LEDs along the bottom of the room. Tap him and he
// stops to pant: the wheel coasts down, the LEDs dim and flicker (and,
// through `onTired`, so do the jar's fairy lights and the room's lamp), and
// then he gets going again.
const HamsterWheel = ({ onTired }) => {
  const [tired, setTired] = useState(false);
  const rootRef = useRef(null);
  const wheelRef = useRef(null);
  const bodyRef = useRef(null);
  const legRefs = useRef([]);
  const tiredRef = useRef(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // let the page know, so whatever else he powers can fail with the LEDs
  useEffect(() => {
    if (onTired) onTired(tired);
  }, [tired, onTired]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    let last = performance.now();
    let speed = 1; // 0 = stopped, 1 = full run
    let angle = 0;
    let stride = 0;
    let shownPower = '';

    const tick = (now) => {
      // real elapsed time, so a slow frame moves things further, not slower
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      // coast down quickly when he stops, wind back up a little slower
      const target = tiredRef.current ? 0 : 1;
      speed += (target - speed) * Math.min(1, dt * (target ? 2.4 : 3.2));
      angle = (angle + SPIN * speed * dt) % 360;
      stride += 13 * speed * dt;

      wheelRef.current?.setAttribute('transform', `rotate(${angle.toFixed(1)} 0 ${HUB_Y})`);
      const bob = Math.abs(Math.sin(stride)) * 0.9 * speed;
      bodyRef.current?.setAttribute('transform', `translate(0 ${(-bob).toFixed(2)})`);
      legRefs.current.forEach((leg, i) => {
        if (!leg) return;
        // a little paddle: each paw slides back along the wheel, then
        // lifts and comes forward; diagonal pairs move together
        const phase = stride + (i === 0 || i === 3 ? 0 : Math.PI);
        const reach = Math.sin(phase) * 1.6 * speed;
        const lift = Math.max(0, Math.cos(phase)) * 1.5 * speed;
        const tilt = -Math.sin(phase) * (i < 2 ? 11 : 16) * speed;
        leg.setAttribute(
          'transform',
          `translate(${reach.toFixed(2)} ${(-lift).toFixed(2)}) rotate(${tilt.toFixed(1)} ${leg.dataset.hx} ${pawTop(i)})`
        );
      });
      // the dynamo: the lights are only as bright as the wheel is fast
      // (written only when it changes: every write restyles all the bulbs)
      const power = (0.22 + 0.78 * speed).toFixed(2);
      if (power !== shownPower) {
        shownPower = power;
        rootRef.current?.style.setProperty('--power', power);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const rest = () => {
    tiredRef.current = true;
    setTired(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      tiredRef.current = false;
      setTired(false);
    }, REST_MS);
  };

  // One short leg: a furry stub with a bare pink foot pointing forward.
  const leg = (i, hx) => {
    const far = i < 2 ? ' is-far' : '';
    return (
      <g
        key={i}
        ref={(el) => {
          legRefs.current[i] = el;
        }}
        data-hx={hx}
      >
        <rect className={`hamster__paw${far}`} x={hx - 2.3} y={pawTop(i)} width="4.6" height={PAW_SOLE - 1 - pawTop(i)} rx="2.3" />
        <ellipse className={`hamster__foot${far}`} cx={hx + 1.1} cy={PAW_SOLE - 1.2} rx="3" ry="1.4" />
      </g>
    );
  };

  return (
    <div ref={rootRef} className={`hamster-rig${tired ? ' is-tired' : ''}`}>
      <svg className="hamster-rig__leds" viewBox="0 0 1728 510" aria-hidden="true">
      <defs>
        {LED_COLOURS.map((colour) => (
          <radialGradient key={colour} id={`ledGlow-${colour}`}>
            <stop offset="0" className={`led-stop led-stop--${colour}`} stopOpacity="0.85" />
            <stop offset="0.4" className={`led-stop led-stop--${colour}`} stopOpacity="0.35" />
            <stop offset="1" className={`led-stop led-stop--${colour}`} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      {/* the LED string along the desk's front edge */}
      <g aria-hidden="true">
        <path className="led-string__wire" d={STRING_PATH} />
        {TAPES.map((x) => (
          <rect key={x} className="led-string__tape" x={x - 4} y={487.5} width="8" height="5" rx="0.8" />
        ))}
        {LEDS.map(({ x, y, colour, delay, beat }) => (
          <g key={x} className="led" style={{ animationDelay: `${delay}s`, animationDuration: `${beat}s` }}>
            <circle className="led__glow" cx={x} cy={y + 5.5} r="9.5" fill={`url(#ledGlow-${colour})`} />
            <rect className="led__cap" x={x - 1.5} y={y - 0.5} width="3" height="3.4" rx="0.6" />
            <circle className={`led__bulb led__bulb--${colour}`} cx={x} cy={y + 5.5} r="2.9" />
          </g>
        ))}
      </g>

      <path
        className="led-string__wire"
        aria-hidden="true"
        d={`M${LEAD_X},${LEAD_Y} C${LEAD_X + 12},${LEAD_Y} ${LEAD_X + 9},${LEAD_Y + 18} ${LEAD_X + 10},${LEAD_Y + 40} S${LEAD_X + 4},${LEAD_Y + 92} ${LEAD_X + 12},${LEAD_Y + 118} L${LEAD_X + 14},${stringY(LEAD_X + 14)}`}
      />

      </svg>

      <svg className="hamster-rig__wheel" viewBox={`${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}`} style={BOX_STYLE}>
      <g
        className="hamster"
        transform={`translate(${SPOT.x} ${SPOT.y}) scale(${SPOT.scale})`}
        role="button"
        tabIndex={0}
        aria-label="Hamster running on a wheel that powers the lights. Tap to give him a breather."
        onClick={rest}
        onPointerEnter={(e) => {
          // a mouse only has to pass over him; a finger taps
          if (e.pointerType === 'mouse' && !tiredRef.current) rest();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            rest();
          }
        }}
      >
        <defs>
          <clipPath id="hamsterBody">
            <path d={HAMSTER_BODY} />
          </clipPath>
          <linearGradient id="hamsterCoat" gradientUnits="userSpaceOnUse" x1="0" y1="-41" x2="0" y2="-21">
            <stop offset="0" stopColor="#77727d" />
            <stop offset="1" stopColor="#b0acb5" />
          </linearGradient>
        </defs>
        <ellipse className="hamster__shadow" cx="2" cy="1" rx="40" ry="4" />

        {/* No axle and no spokes, so nothing crosses the hamster: the
            wheel rests in a cradle on two rollers, and the right-hand
            roller drives the dynamo. */}
        <path className="hamster__stand" d="M-22,-7.5 V0 M22,-7.5 V0 M-33,0 H33" />
        <circle className="hamster__roller" cx="-22" cy="-10.8" r="3.5" />
        <circle className="hamster__roller" cx="22" cy="-10.8" r="3.5" />
        <path className="hamster__belt" d="M24.5,-9 L33,-6.5" />
        <rect className="hamster__dynamo" x="31" y="-11" width="15" height="11" rx="2" />
        <path className="hamster__bolt" d="M39.5,-9.5 l-3,4.4 h2.6 l-1.4,3.6 l3.6,-5 h-2.6 z" />

        {/* speed lines coming off the rim */}
        <path className="hamster__whoosh" d={`M-41,${HUB_Y - 22} q-5,9 -5,19 M-33,${HUB_Y - 33} q-4,4 -6,8 M40,${HUB_Y + 24} q5,-8 6,-17 M33,${HUB_Y + 34} q4,-3 6,-7`} />

        {/* the wheel: only this part turns */}
        <g ref={wheelRef}>
          <path className="hamster__rungs" d={RUNGS} />
          <circle className="hamster__rim" cx="0" cy={HUB_Y} r={R} />
          <circle className="hamster__rim hamster__rim--inner" cx="0" cy={HUB_Y} r={R - 5} />
        </g>

        {/* The hamster, drawn from life: a winter white dwarf hamster seen
            side on, running to the right. Grey back with a dark stripe
            down the spine, white underneath, small round ears, a bead
            of an eye, long whiskers, bare pink feet and a stub of tail. */}
        <g ref={bodyRef}>
          {leg(0, -14)}
          {leg(1, 12)}
          <g className="hamster__breath">
            <ellipse className="hamster__tail" cx="-21.6" cy="-25" rx="2.1" ry="1.4" />
            <ellipse className="hamster__ear is-far" cx="11.8" cy="-40.4" rx="2.6" ry="3.3" />
            <path className="hamster__belly" d={HAMSTER_BODY} />
            <g clipPath="url(#hamsterBody)">
              <path className="hamster__coat" d={HAMSTER_COAT} />
              {/* the stripe down his spine, seen edge on along the back */}
              <path className="hamster__dorsal" d="M15,-37.5 C6,-40.8 -6,-41.2 -13,-37.6 C-18.4,-34.6 -20.6,-29.6 -19.8,-25" />
              {/* shadow under the belly, and a few strokes of fur */}
              <ellipse className="hamster__under" cx="-2" cy="-15.6" rx="17" ry="3.4" />
              <path
                className="hamster__ticks"
                d="M-12,-34 l-2.2,1.3 M-6,-36 l-2.3,1 M0,-36.4 l-2.3,0.9 M-9,-30.5 l-2.2,1.3 M-15.5,-30 l-1.7,1.7 M-3,-31.5 l-2.2,1 M5,-34.5 l-2.3,0.9 M9,-36 l-2.2,0.7 M-16,-25 l-1.4,1.8"
              />
              <path className="hamster__ticks is-pale" d="M-2,-21.5 l-2,0.8 M-9,-20.5 l-2,0.9 M6,-21 l-2,0.7 M12,-23 l-1.8,0.8" />
            </g>
            <path className="hamster__line" d={HAMSTER_BODY} />

            <g transform="rotate(-18 7.6 -39.6)">
              <ellipse className="hamster__ear" cx="7.6" cy="-39.6" rx="3.2" ry="3.9" />
              <ellipse className="hamster__ear-in" cx="7.9" cy="-39.2" rx="1.8" ry="2.5" />
            </g>

            <path className="hamster__whiskers" d="M21,-25.6 L27.6,-27.8 M21.2,-25 L28.2,-24.4 M20.8,-24.4 L26.6,-21.2 M20,-24.2 L23.6,-19.8" />
            <ellipse className="hamster__nose" cx="22.7" cy="-27.2" rx="1.15" ry="1" />
            {/* running: a dark bead of an eye and a shut mouth */}
            <g className="hamster__eyes">
              <circle className="hamster__eye" cx="15.6" cy="-31.2" r="1.9" />
              <circle className="hamster__glint" cx="16.2" cy="-31.9" r="0.6" />
            </g>
            <path className="hamster__smile" d="M22.3,-25.5 Q21,-23.9 19.3,-24.3" />
            {/* out of breath: eye shut, mouth open */}
            <path className="hamster__squint" d="M13.8,-31 q1.8,1.3 3.6,0" />
            <ellipse className="hamster__mouth" cx="21" cy="-23.9" rx="1.3" ry="1.6" />
            <ellipse className="hamster__tongue" cx="21.2" cy="-23.2" rx="0.85" ry="0.7" />
          </g>
          {leg(2, -11)}
          {leg(3, 9)}
        </g>

        {/* out of breath: little puffs, and a bead of sweat */}
        <g className="hamster__puffs" aria-hidden="true">
          <circle cx="27" cy="-24" r="2" />
          <circle cx="32" cy="-28" r="2.7" />
          <circle cx="38" cy="-33" r="3.3" />
        </g>
        <path className="hamster__sweat" d="M17,-47 q-2.4,3.8 0,5.1 q2.4,-1.3 0,-5.1 z" />

        {/* a comfortable target for a fingertip */}
        <circle className="hamster__hit" cx="0" cy={HUB_Y + 2} r={R + 8} />
      </g>
      </svg>
    </div>
  );
};

export default HamsterWheel;
