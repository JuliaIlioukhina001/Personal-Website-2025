import React, { useEffect, useRef, useState } from 'react';
import SiteNav from '../components/layout/SiteNav';
import { HangingStrings } from '../components/effects/HangingDecorations';
import SwingBadge from '../components/effects/SwingBadge';
import SleepingBear from '../components/effects/SleepingBear';
import Particles from '../components/effects/Particles';
import Terminal from '../components/home/Terminal';
import NoteJar from '../components/home/NoteJar';
import BrainJar from '../components/home/BrainJar';
import WallPhotos from '../components/home/WallPhotos';
import WishJar from '../components/home/WishJar';
import HamsterWheel from '../components/home/HamsterWheel';
import JellyPoster from '../components/home/JellyPoster';
import './Home.css';

// the address the mail icon opens
const EMAIL = 'jilioukh@uwaterloo.ca';

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/julia-ilioukhina/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
        />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/juliailioukhina001',
    icon: (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path
          fill="currentColor"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
        />
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com/JuliaIlio',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
        />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: `mailto:${EMAIL}`,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          d="M3.5 7l8.5 6.5L20.5 7M3.5 17.5l6-5M20.5 17.5l-6-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'SE Webring',
    href: 'https://se-webring.xyz/',
    // the ring's logo only exists as a picture, so it is used as a
    // stencil over the link's own colour and follows it on hover
    icon: <span className="home-hero__stencil" style={{ '--stencil': 'url(/images/home/webring-mask.png)' }} aria-hidden="true" />,
  },
  {
    // Curius is where saved links live, so: a bookmark (a plain glyph,
    // not Curius's own logo)
    label: 'Curius',
    href: 'https://curius.app/julia-ilioukhina',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
          d="M6.5 3.5h11a1 1 0 0 1 1 1v16.2L12 16.4l-6.5 4.3V4.5a1 1 0 0 1 1-1z"
        />
      </svg>
    ),
  },
];

// The horizon between the sky and the room, in the room art's own
// coordinates (1728 wide). Traced from the artwork so the line sits
// exactly on its top edge.
const WAVE =
  'M0,48 L24,41.4 L48,33.4 L72,26.5 L96,20.9 L120,16.6 L144,13.6 L168,11.7 L192,10.7 L216,10.8 L240,11.7 L264,13 L288,14.8 L312,16.8 L336,18.3 L360,20.3 L384,23 L408,24.5 L432,27 L456,28.6 L480,27.6 L504,26.6 L528,27 L552,29.3 L576,32.4 L600,34.9 L624,36.5 L648,36.5 L672,35.7 L696,33.4 L720,30.4 L744,26.8 L768,23.1 L792,19.9 L816,17.3 L840,15.4 L864,14.3 L888,13.9 L912,14.7 L936,16.2 L960,18.5 L984,21.4 L1008,25.2 L1032,29.6 L1056,34.3 L1080,38.6 L1104,42.1 L1128,44 L1152,44.5 L1176,43.7 L1200,41.8 L1224,38.8 L1248,35.1 L1272,31.1 L1296,27.5 L1320,24.6 L1344,22.4 L1368,21.1 L1392,20.6 L1416,20.8 L1440,21.8 L1464,23.1 L1488,24.4 L1512,25.7 L1536,26.7 L1560,27.5 L1584,27.6 L1608,28.2 L1632,28.5 L1656,28.5 L1680,28.9 L1704,29.7 L1728,30.5';

const ROOM_ART = '/images/home/room-placeholder.webp';

// Stable identity so the particle field isn't re-seeded on re-render
const HELMET_STAR_COLORS = ['#ffffff'];

// Spores that drift up off a sprout in bloom:
// [start x, size, sideways drift, seconds to rise, delay]
const SPORES = [
  [24, 1.7, -9, 2.6, 0],
  [31, 1.2, 8, 3.1, 0.5],
  [27, 2.1, 3, 2.3, 1.1],
  [34, 1.3, 13, 2.9, 1.5],
  [21, 1.1, -15, 3.3, 0.9],
  [28, 1.5, -5, 2.5, 1.9],
  [32, 1, 10, 3.6, 2.3],
  [25, 1.3, -11, 2.8, 2.7],
];
// The flower spike, lavender fashion: whorls of small florets up a thin
// stalk, each whorl smaller than the one below, ending in a bud.
const FLORET_COLOURS = ['#ff2f9a', '#ff74c4', '#cf6bff'];
const WHORLS = Array.from({ length: 8 }, (_, i) => {
  const t = i / 7;
  return { i, x: 27.2 + 3.2 * t, y: 16 - 28 * t, k: 1 - 0.5 * t };
});

// A sprout on the hill. Pass the mouse over it, or tap it, and it
// flowers: a spike of glowing hot-pink florets opens up the stalk, the
// whole plant turns pink, and pink spores float up off it. Once open it
// stays in bloom, also after a visit to another page (the list of which
// ones have opened is kept outside the page).
const sproutsInBloom = new Set();
const Sprout = ({ className }) => {
  const [blooming, setBloomingNow] = useState(() => sproutsInBloom.has(className));
  const setBlooming = () => {
    sproutsInBloom.add(className);
    setBloomingNow(true);
  };

  return (
    <svg
      className={`sprout ${className}${blooming ? ' is-blooming' : ''}`}
      viewBox="0 0 48 60"
      aria-hidden="true"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setBlooming(true)}
      onClick={() => setBlooming(true)}
    >
      {/* a roomier target than the thin lines */}
      <rect className="sprout__hit" x="-8" y="-20" width="64" height="84" />
      <g className="sprout__spores">
        {SPORES.map(([x, r, dx, t, d]) => (
          <circle key={x} className="sprout__spore" cx={x} cy="-2" r={r} style={{ '--dx': `${dx}px`, '--t': `${t}s`, '--d': `${d}s` }} />
        ))}
      </g>
      <path d="M24,60 C24,44 25,30 27,18" />
      <path className="sprout__leaf sprout__bud" d="M27,20 C22,12 24,4 31,0 C34,8 33,15 27,20 Z" />
      <path d="M24,56 C20,46 14,40 5,37" />
      <path className="sprout__leaf" d="M5,37 C9,31 16,32 20,40 C14,43 9,42 5,37 Z" />
      <path d="M24,54 C28,46 34,42 43,41" />
      <path className="sprout__leaf" d="M43,41 C39,35 32,36 29,43 C34,46 39,46 43,41 Z" />
      {/* the flower spike, closed until it blooms */}
      <g className="sprout__spike">
        <path className="sprout__stalk" d="M27,18 C27.6,8 29,-3 30.4,-13" />
        {WHORLS.map(({ i, x, y, k }) => (
          <g key={i} className="sprout__whorl" style={{ transitionDelay: `${i * 60}ms` }} fill={FLORET_COLOURS[i % 3]}>
            <ellipse cx={x - 2.7 * k} cy={y - 1.6} rx={2.1 * k} ry={3.6 * k} transform={`rotate(-34 ${x} ${y + 1.5})`} />
            <ellipse cx={x + 2.7 * k} cy={y - 1.6} rx={2.1 * k} ry={3.6 * k} transform={`rotate(34 ${x} ${y + 1.5})`} />
            <ellipse cx={x} cy={y - 2.6} rx={1.7 * k} ry={3.1 * k} fill={FLORET_COLOURS[(i + 1) % 3]} />
          </g>
        ))}
        <ellipse className="sprout__whorl" cx="30.6" cy="-15.6" rx="1.2" ry="2.5" fill="#ff74c4" style={{ transitionDelay: '480ms' }} />
      </g>
    </svg>
  );
};

// Line-art astronaut, drawn chubby: a big round helmet with a little
// antenna, round ear caps, a small soft body, and one stubby arm up in a
// wave. The visor is a live star field: the same WebGL particles as
// before, so they still drift toward the cursor.
// The helmet is about a fifth of the area on a phone, so it gets fewer
// stars there: the same crowded sky, not a white blur.
const HELMET_STARS = typeof window !== 'undefined' && window.innerWidth <= 820 ? 300 : 800;

const Astronaut = () => (
  <div className="astronaut" aria-hidden="true">
    <div className="astronaut__visor">
      <Particles
        particleColors={HELMET_STAR_COLORS}
        particleCount={HELMET_STARS}
        particleSpread={0.35}
        speed={0.01}
        particleBaseSize={2.4}
        moveParticlesOnHover={true}
        alphaParticles={false}
        disableRotation={false}
        cameraDistance={1.5}
        particleHoverFactor={0.1}
        sizeRandomness={1.4}
        spinOnTap={true}
        pointerTarget=".astronaut"
        className="astronaut__stars"
      />
    </div>
    <svg className="astronaut__lines" viewBox="0 0 200 250">
      {/* antenna with a little bulb */}
      <path d="M124,33 Q128,20 136,13" />
      <circle className="astronaut__bulb" cx="139" cy="9" r="6" />
      {/* ear caps */}
      <rect className="astronaut__solid" x="13" y="83" width="18" height="34" rx="9" />
      <rect className="astronaut__solid" x="169" y="83" width="18" height="34" rx="9" />
      {/* helmet, visor rim and a glint on the glass */}
      <circle cx="100" cy="100" r="72" />
      <circle className="astronaut__rim" cx="100" cy="100" r="60" />
      <path className="astronaut__glint" d="M58,84 Q63,62 82,53" />
      <path className="astronaut__glint" d="M54,97 L54,98" />
      {/* soft little body */}
      <path d="M61,161 C44,168 35,185 35,206 V250 M139,161 C156,168 165,185 165,206 V250" />
      <path d="M70,167 Q100,181 130,167" />
      {/* resting arm */}
      <rect className="astronaut__solid" x="19" y="194" width="22" height="42" rx="11" transform="rotate(9 30 196)" />
      {/* waving arm */}
      <g className="astronaut__wave">
        <rect className="astronaut__solid" x="160" y="150" width="22" height="46" rx="11" transform="rotate(30 171 194)" />
      </g>
      {/* chest panel: a heart and two status lines */}
      <rect className="astronaut__solid" x="77" y="196" width="46" height="27" rx="9" />
      <path className="astronaut__heart" d="M91.5,216 C83,209.5 85.5,202 91.5,205.6 C97.5,202 100,209.5 91.5,216 Z" />
      <path d="M104,206 H114 M104,213 H111" />
    </svg>
  </div>
);

// «навсегда» ("forever") tagged on the left wall. Each letter is a few
// straight marker strokes, deliberately crowded together and crossed
// with flourishes so it reads as a tag first and a word second.
const TAG_LETTERS = [
  'M3,60 L7,-2 M24,62 L27,2 M0,34 L31,26', // Н
  'M-1,60 L13,-3 L27,60 M4,41 L26,35', // А
  'M4,62 L6,-1 L23,9 L8,29 L27,42 L3,59', // В
  'M27,5 L8,12 L3,46 L26,60', // С
  'M25,2 L5,7 L4,57 L27,55 M4,31 L22,27', // Е
  'M5,62 L7,3 L30,-2', // Г
  'M3,50 L13,0 L23,50 M-4,51 L31,48 M-4,51 L-5,63 M31,48 L32,61', // Д
  'M-1,60 L13,-3 L27,60 L56,44 M4,41 L26,35', // А, with a tail
];

// how far along, how far up or down, and how tilted each letter sits
const TAG_PLACING = [
  [0, 0, -4],
  [20, 3, 5],
  [41, -4, -3],
  [61, 2, 6],
  [80, -3, -5],
  [100, 4, 3],
  [118, -2, -4],
  [141, 1, 4],
];

const GraffitiTag = () => (
  <svg className="graffiti graffiti--left" viewBox="0 0 230 190" role="img" aria-label="Graffiti on the wall reading навсегда">
    <g transform="translate(22 128) rotate(-10) skewX(-9)">
      <g strokeWidth="6.5">
        {TAG_LETTERS.map((d, i) => {
          const [x, y, tilt] = TAG_PLACING[i];
          return <path key={i} d={d} transform={`translate(${x} ${y}) rotate(${tilt} 14 30)`} />;
        })}
        {/* underline, struck twice */}
        <path d="M-12,78 L128,70 L104,80 L196,66" />
      </g>
      <g className="graffiti__thin">
        {/* a slash through the lot, drips, and a little crown */}
        <path d="M-16,24 L206,10" />
        <path d="M24,62 V84 M64,46 V70 M150,61 V79" />
        <path d="M150,-26 L156,-10 L164,-24 L172,-10 L178,-26 M150,-10 H178" />
        <path d="M-14,-6 L-2,6 M-14,6 L-2,-6 M-8,-9 V9" />
      </g>
    </g>
  </svg>
);

// The original crescent moon. It rocks while hovered; a phone has no
// hover, so a tap rocks it twice instead.
const Moon = () => {
  const [rocking, setRocking] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const rock = () => {
    clearTimeout(timer.current);
    setRocking(true);
    timer.current = setTimeout(() => setRocking(false), 1800);
  };

  return <div className={`crescent-moon${rocking ? ' is-rocking' : ''}`} aria-hidden="true" onTouchStart={rock} onClick={rock} />;
};

// Julia's own outline drawing of a little creature under a leaf,
// standing on a branch that reaches in from the edge of the sky. The
// drawing is her file, with each pen stroke redrawn as an even white
// line (see the image itself: nothing of it is drawn here); the branch
// is drawn here in the same white line as the bear and the
// astronaut. It sleeps: its eyes are covered and two closed lids drawn
// over them, it breathes slowly and z's drift up. A tap, or the mouse
// passing over it, wakes it (the covers come off, so the eyes are hers
// again) and dips the branch, which springs back and bounces it into
// the air. A few seconds later it nods off again.
const NAP_AFTER_MS = 4200;

const BranchCreature = () => {
  const [hopping, setHopping] = useState(false);
  const [awake, setAwake] = useState(false);
  const timer = useRef(null);
  const nap = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      clearTimeout(nap.current);
    },
    [],
  );

  const hop = () => {
    clearTimeout(timer.current);
    clearTimeout(nap.current);
    setAwake(true);
    setHopping(true);
    timer.current = setTimeout(() => setHopping(false), 1150);
    nap.current = setTimeout(() => setAwake(false), NAP_AFTER_MS);
  };

  // a mouse only: on a touch screen the tap already does it
  const hover = (event) => {
    if (event.pointerType === 'mouse' && !hopping) hop();
  };

  return (
    <svg
      className={`branch-creature${hopping ? ' is-hopping' : ''}${awake ? '' : ' is-asleep'}`}
      viewBox="0 0 200 120"
      aria-hidden="true"
      onClick={hop}
      onPointerEnter={hover}
    >
      {/* everything swings from where the branch leaves the page */}
      <g className="branch-creature__bough">
        {/* the branch, with two twigs and their leaves */}
        <path d="M-4,97 C28,90 52,98 82,94 S140,85 168,89 Q184,91 197,82" />
        <path d="M150,88 Q159,76 171,71" />
        <path className="branch-creature__leaf" d="M171,71 q7,-11 17,-6 q-5,10 -17,6 z" />
        <path d="M36,95 Q42,105 53,108" />
        <path className="branch-creature__leaf" d="M53,108 q10,-3 14,6 q-10,4 -14,-6 z" />
        <g className="branch-creature__body">
          {/* something solid to tap: the drawing itself is mostly empty space */}
          <rect className="branch-creature__hit" x="56" y="-14" width="88" height="110" />
          <image className="branch-creature__art" href="/images/home/branch-friend.png" x="66" y="-8" width="67.8" height="100" />
          {/* asleep: her drawing's open eyes hidden, closed ones in their place */}
          <g className="branch-creature__sleep">
            <circle className="branch-creature__cover" cx="89.4" cy="40.4" r="5" />
            <circle className="branch-creature__cover" cx="111.3" cy="38.4" r="4.7" />
            <path className="branch-creature__lid" d="M85.6,40 Q89.4,44 93.2,39.4" />
            <path className="branch-creature__lid" d="M107.8,38.2 Q111.3,42 114.8,37.4" />
          </g>
        </g>
        <g className="branch-creature__sleep">
          {[
            [126, 30, 0.8, 0],
            [133, 22, 1, 1.1],
            [141, 12, 1.3, 2.2],
          ].map(([x, y, k, d]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
              <path className="branch-creature__z" d="M-3,-3.5 H3 L-3,3.5 H3" style={{ animationDelay: `${d}s` }} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
};

// Where the hill's line is on screen at a given x: the line is a path,
// so walk along it to that x.
const groundAt = (x) => {
  const line = document.querySelector('.home-room__wave-line');
  if (!line) return null;
  const toScreen = line.getScreenCTM();
  let lo = 0;
  let hi = line.getTotalLength();
  for (let i = 0; i < 24; i += 1) {
    const mid = (lo + hi) / 2;
    if (line.getPointAtLength(mid).matrixTransform(toScreen).x < x) lo = mid;
    else hi = mid;
  }
  return line.getPointAtLength(lo).matrixTransform(toScreen).y;
};

const UFO_FALL_MS = 1500;
const UFO_AWAY_MS = 2800;
// what the crash throws up from behind the hill: [x, y, size] of each
// puff of dust, and the angle of each spark
const DUST = [
  [-24, -5, 9],
  [-9, -12, 12],
  [9, -11, 11],
  [24, -5, 8],
  [0, -24, 9],
];
const SPARKS = [205, 235, 262, 290, 318, 340];

// A little flying saucer parked in the sky, wobbling as it hovers. Put
// the mouse on it, or tap it, and it loses power: it shudders, tumbles
// out of the sky and comes down behind the hill in a puff of dust.
// A few seconds later another one drops in to take its place.
const Ufo = () => {
  const [phase, setPhase] = useState('flying'); // flying -> crashing -> gone -> flying
  const [crash, setCrash] = useState(null);
  const [returned, setReturned] = useState(false);
  const rig = useRef(null);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const shoot = () => {
    if (phase !== 'flying') return;
    const box = rig.current.getBoundingClientRect();
    const sky = rig.current.parentElement.getBoundingClientRect();
    // it comes down in a clear stretch of hill: left of the bear on a
    // wide screen, behind the sprouts on a phone
    const wide = window.innerWidth;
    const x = wide * (wide <= 820 ? 0.573 : 0.12);
    const ground = groundAt(x) ?? sky.bottom;
    const drift = x - (box.left + box.width / 2);
    setCrash({
      drift,
      fall: ground - box.top + box.height * 0.15,
      spin: drift < 0 ? -250 : 250,
      x: x - sky.left,
      y: ground - sky.top,
    });
    setPhase('crashing');
    timers.current = [
      setTimeout(() => setPhase('gone'), UFO_FALL_MS),
      setTimeout(() => {
        setPhase('flying');
        setReturned(true);
      }, UFO_FALL_MS + UFO_AWAY_MS),
    ];
  };

  // a mouse only: on a touch screen the tap already does it
  const hover = (event) => {
    if (event.pointerType === 'mouse') shoot();
  };

  return (
    <>
      <div
        ref={rig}
        className={`ufo-rig is-${phase}${returned ? ' has-returned' : ''}`}
        style={crash ? { '--drift': `${crash.drift}px`, '--fall': `${crash.fall}px`, '--spin': `${crash.spin}deg` } : undefined}
        aria-hidden="true"
        onClick={shoot}
        onPointerEnter={hover}
      >
        <div className="ufo-rig__drop">
          <svg className="ufo" viewBox="0 0 120 84">
            <rect className="ufo__hit" x="0" y="0" width="120" height="84" />
            <path className="ufo__beam" d="M46,50 L74,50 L94,84 L26,84 Z" />
            <g className="ufo__ship">
              <path d="M60,14 V7" />
              <circle className="ufo__bulb" cx="60" cy="5" r="2.6" />
              <path className="ufo__solid" d="M38,36 C38,10 82,10 82,36 Z" />
              <path className="ufo__glint" d="M47,25 C49,19 53,16 58,15" />
              {/* somebody is home */}
              <ellipse className="ufo__eye" cx="55" cy="28" rx="2.1" ry="3" />
              <ellipse className="ufo__eye" cx="66" cy="28" rx="2.1" ry="3" />
              <ellipse className="ufo__solid" cx="60" cy="40" rx="48" ry="12" />
              <path d="M30,49 C44,58 76,58 90,49" />
              {[24, 42, 60, 78, 96].map((x, i) => (
                <circle
                  key={x}
                  className="ufo__light"
                  cx={x}
                  cy={x === 60 ? 43 : x === 24 || x === 96 ? 39.5 : 42}
                  r="2.4"
                  style={{ animationDelay: `${i * 0.28}s` }}
                />
              ))}
            </g>
          </svg>
        </div>
      </div>
      {phase === 'gone' && crash && (
        <svg className="ufo-puff" viewBox="-60 -70 120 80" style={{ left: crash.x, top: crash.y }} aria-hidden="true">
          {SPARKS.map((angle, i) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path className={`ufo-puff__spark${i % 2 ? ' is-pink' : ''}`} d="M12,0 H24" />
            </g>
          ))}
          {DUST.map(([x, y, r], i) => (
            <circle key={x} className="ufo-puff__dust" r={r} style={{ '--x': `${x}px`, '--y': `${y}px`, animationDelay: `${i * 0.05}s` }} />
          ))}
          <path className="ufo-puff__smoke" d="M-3,-14 q-7,-8 0,-16 q7,-8 0,-16 q-6,-7 0,-14" />
          <path className="ufo-puff__smoke is-late" d="M8,-12 q6,-7 0,-14 q-6,-7 0,-14" />
        </svg>
      )}
    </>
  );
};

// A sticky note taped to the front wall under the lamp. Drawn as one
// SVG so the paper, tape and handwriting all scale with the room.
const StickyNote = () => (
  <svg className="sticky-note" viewBox="0 0 100 104" role="img" aria-label="Sticky note that says: made with <3. Last updated Dec 26 2026.">
    <defs>
      <linearGradient id="notePaper" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor="#fff0f5" />
        <stop offset="1" stopColor="#ffc2d7" />
      </linearGradient>
    </defs>
    {/* the paper, with its bottom corner curling off the wall */}
    <path className="sticky-note__paper" d="M4,8 H96 V82 L80,100 H4 Z" />
    <path className="sticky-note__curl" d="M96,82 L80,100 L83,85 Z" />
    <rect className="sticky-note__tape" x="34" y="1" width="32" height="13" rx="1" transform="rotate(-4 50 7)" />
    <text className="sticky-note__text" x="50" y="37" textAnchor="middle">
      made with
    </text>
    <text className="sticky-note__text sticky-note__text--big" x="50" y="59" textAnchor="middle">
      {'<3'}
    </text>
    {/* kept left of the curled corner */}
    <text className="sticky-note__text sticky-note__text--small" x="45" y="76" textAnchor="middle">
      last updated
    </text>
    <text className="sticky-note__text sticky-note__text--small" x="45" y="90" textAnchor="middle">
      dec 26 2026
    </text>
  </svg>
);

// The record's centre label, drawn flat (a circle); CSS spins it and
// squashes it to the angle the record is seen at.
const RecordLabel = () => (
  <svg viewBox="-50 -50 100 100">
    <defs>
      <radialGradient id="recLabel" cx="0" cy="0" r="50" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#f9a3c2" />
        <stop offset="0.7" stopColor="#e9739d" />
        <stop offset="1" stopColor="#c9557f" />
      </radialGradient>
    </defs>
    <circle r="50" fill="url(#recLabel)" />
    <circle r="46" fill="none" stroke="#7d2748" strokeWidth="1.2" opacity="0.7" />
    {/* off-centre marks, so the turning is easy to see */}
    <g fill="#5a1733">
      <path d="M-34,-12 C-30,-26 -12,-30 -8,-20 C-6,-12 -18,-6 -28,-6 C-33,-6 -35,-8 -34,-12 Z" />
      <path d="M12,-34 C22,-38 34,-30 32,-22 C30,-16 18,-16 12,-22 C8,-26 8,-32 12,-34 Z" />
      <path d="M14,14 C24,8 38,14 36,24 C34,32 20,34 14,28 C10,24 10,18 14,14 Z" />
      <path d="M-30,16 C-22,10 -10,14 -10,22 C-10,30 -22,34 -30,28 C-34,24 -34,20 -30,16 Z" />
    </g>
    <g fill="none" stroke="#f9a3c2" strokeWidth="2" strokeLinecap="round">
      <path d="M-26,-17 Q-20,-22 -14,-18" />
      <path d="M17,-27 Q22,-30 27,-25" />
      <path d="M19,21 Q25,17 30,22" />
      <path d="M-25,21 Q-20,18 -15,22" />
    </g>
    <circle r="7" fill="#3a0f22" />
  </svg>
);

// The record on the turntable. It spins until it is clicked, stops where
// it is, and carries on from there when it is clicked again.
const Record = () => {
  const [playing, setPlaying] = useState(true);
  return (
    <>
      <div className={`record${playing ? '' : ' is-stopped'}`} aria-hidden="true">
        <div className="record__sheen">
          <i />
        </div>
        <div className="record__label">
          <RecordLabel />
        </div>
        <span className="record__spindle" />
      </div>
      {/* the tonearm again, so it stays on top of the spinning sheen */}
      <div className="scene-patch scene-patch--arm" aria-hidden="true" />
      {/* an invisible button the shape of the disc */}
      <button
        type="button"
        className="record__toggle"
        aria-label={playing ? 'Stop the record' : 'Start the record'}
        title={playing ? 'stop the record' : 'start the record'}
        onClick={() => setPlaying((on) => !on)}
      />
    </>
  );
};

const Home = () => {
  // the hamster has stopped to pant: everything he powers browns out
  const [brownout, setBrownout] = useState(false);

  return (
    <div className="home">
      <SiteNav />

      <svg className="home__filters" width="0" height="0" aria-hidden="true">
        {/* roughens the edges of the wall marks, like marker on tile */}
        <filter id="markerRough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="9" result="grit" />
          <feDisplacementMap in="SourceGraphic" in2="grit" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.35" />
        </filter>
      </svg>

      <main>
        <section className="home-sky">
          <Moon />
          <BranchCreature />

          <div className="home-hero">
            <h1 className="home-hero__name">julia ilio.</h1>
            <p className="home-hero__role">Software Eng @ Waterloo</p>
            <ul className="home-hero__socials">
              {SOCIALS.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* the original lanyard badge and hanging stars */}
          <Ufo />
          {/* a shorter string than usual: the card itself is drawn larger here */}
          <SwingBadge stringLength={78} />
          <HangingStrings />
        </section>

        <section className="home-room">
          <div className="home-room__stage">
            <Astronaut />

            {/* The room artwork, with the moving parts laid over it. Every
                overlay is placed in % of this box, which always has the
                art's 1728x510 shape. */}
            <div className="home-room__scene-crop">
              <div className={`home-room__scene${brownout ? ' is-brownout' : ''}`} style={{ '--art': `url(${ROOM_ART})` }}>
                <img
                  className="home-room__art"
                  src={ROOM_ART}
                  alt="A desk at night lit in pink: an open laptop, stacked books, a record spinning on a turntable and a jellyfish poster on a tiled wall."
                />
                <JellyPoster />
                <GraffitiTag />
                <StickyNote />
                <WallPhotos />
                <NoteJar />
                <BrainJar />
                <HamsterWheel onTired={setBrownout} />
                <Record />
                {/* the room's own light failing, when the hamster stops */}
                <div className="room-dip" aria-hidden="true" />
              </div>
            </div>

            <svg className="home-room__wave" viewBox="0 0 1728 60" preserveAspectRatio="none" aria-hidden="true">
              <path className="home-room__wave-fill" d={`${WAVE} V60 H0 Z`} />
              <path className="home-room__wave-line" d={WAVE} />
            </svg>

            <Sprout className="sprout--1" />
            <Sprout className="sprout--2" />
            <Sprout className="sprout--3" />
            <Sprout className="sprout--4" />
            <WishJar />
            <SleepingBear />

            <Terminal />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
