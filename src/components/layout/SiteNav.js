import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import UwLogoPeek from '../effects/UwLogoPeek';
import Xeyes from '../effects/Xeyes';
import './SiteNav.css';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
];

// Rivets along the underside of the bar, and one in each corner of the
// three fixtures.
const BAR_RIVETS = Array.from({ length: 15 }, (_, i) => [272 + i * 84.5, 71.5]);
const FIXTURE_RIVETS = [
  [458, 76],
  [652, 76],
  [1046, 76],
  [1240, 76],
  [753, 76],
  [975, 76],
  [494, 121],
  [616, 121],
  [1082, 121],
  [1204, 121],
  [796, 135],
  [932, 135],
];

const Rivet = ({ x, y }) => (
  <g className="site-nav__rivet">
    <circle cx={x} cy={y} r="2.3" />
    <circle className="site-nav__rivet-glint" cx={x - 0.7} cy={y - 0.7} r="0.8" />
  </g>
);

// The ceiling of the ship the nav sits in: a slanted metal bar with a
// light in each top corner and three fixtures bolted underneath (two
// lamps and a vent). Drawn once at 1728x150 and stretched to the header.
const CeilingPanel = () => (
  <svg className="site-nav__panel" viewBox="0 0 1728 150" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      {/* brushed metal: lit from above, falling off toward the underside */}
      <linearGradient id="navMetal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a252b" />
        <stop offset="0.38" stopColor="#17141a" />
        <stop offset="1" stopColor="#09080a" />
      </linearGradient>
      <linearGradient id="navSheen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.3" stopColor="#fff" stopOpacity="0.07" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0.02" />
        <stop offset="0.72" stopColor="#fff" stopOpacity="0.08" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="navHousing" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0b090c" />
        <stop offset="0.55" stopColor="#19161b" />
        <stop offset="1" stopColor="#262128" />
      </linearGradient>
      <linearGradient id="navRim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#7d7078" stopOpacity="0.35" />
        <stop offset="0.5" stopColor="#b3a5ac" stopOpacity="0.9" />
        <stop offset="1" stopColor="#7d7078" stopOpacity="0.35" />
      </linearGradient>
      <linearGradient id="navLens" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#ffe3ee" />
      </linearGradient>
      <linearGradient id="navBeam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9f1" stopOpacity="0.2" />
        <stop offset="1" stopColor="#ffe9f1" stopOpacity="0" />
      </linearGradient>
      <filter id="navGlow" x="-40%" y="-150%" width="180%" height="400%">
        <feGaussianBlur stdDeviation="8" />
      </filter>
      <filter id="navSoft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
    </defs>

    {/* light thrown down into the sky by the two lamps */}
    <g className="site-nav__beams" filter="url(#navSoft)">
      <path d="M497,122 H613 L690,250 H420 Z" />
      <path d="M1085,122 H1201 L1278,250 H1008 Z" />
    </g>

    {/* fixtures under the bar, drawn first so the bar overlaps their tops */}
    <g className="site-nav__fixtures">
      <path d="M446,70 H664 L644,98 L622,127 H488 L466,98 Z" />
      <path d="M740,70 H988 L968,100 L940,141 H788 L760,100 Z" />
      <path d="M1034,70 H1252 L1232,98 L1210,127 H1076 L1054,98 Z" />
    </g>
    {/* a lit lower lip on each, catching the lamp light */}
    <g className="site-nav__lips">
      <path d="M488,127 H622 M788,141 H940 M1076,127 H1210" />
    </g>
    {/* recesses: two lamp wells and the vent */}
    <g className="site-nav__wells">
      <rect x="489" y="100" width="132" height="23" rx="6" />
      <rect x="1077" y="100" width="132" height="23" rx="6" />
      <rect x="800" y="102" width="128" height="29" rx="9" />
    </g>
    <path className="site-nav__slats" d="M812,110 H916 M812,116.5 H916 M812,123 H916" />

    {/* main bar */}
    <path className="site-nav__bar-shape" d="M120,0 H1608 L1488,77 H240 Z" />
    <path className="site-nav__bar-sheen" d="M120,0 H1608 L1488,77 H240 Z" />
    {/* plate seams: a dark groove with a thin catch-light beside it */}
    <path className="site-nav__seam" d="M616,0 V76 M1112,0 V76" />
    <path className="site-nav__seam-light" d="M618,0 V76 M1114,0 V76" />
    <path className="site-nav__rim site-nav__rim--inner" d="M146,0 L252,68 H1476 L1582,0" />
    <path className="site-nav__rim" d="M120,0 L240,77 H1488 L1608,0" />

    {BAR_RIVETS.map(([x, y]) => (
      <Rivet key={`b${x}`} x={x} y={y} />
    ))}
    {FIXTURE_RIVETS.map(([x, y]) => (
      <Rivet key={`f${x}-${y}`} x={x} y={y} />
    ))}

    {/* corner light housings */}
    <g className="site-nav__fixtures">
      <path d="M60,23 L137,24 L174,52 L99,61 Z" />
      <path d="M1668,23 L1591,24 L1554,52 L1629,61 Z" />
    </g>

    {/* lenses: soft glow underneath, crisp shape on top */}
    <g className="site-nav__lights">
      <g filter="url(#navGlow)" opacity="0.8">
        <path d="M72,30 L132,31 L162,50 L106,56 Z" />
        <path d="M1656,30 L1596,31 L1566,50 L1622,56 Z" />
        <rect x="495" y="104" width="120" height="15" rx="4" />
        <rect x="1083" y="104" width="120" height="15" rx="4" />
      </g>
      <path d="M72,30 L132,31 L162,50 L106,56 Z" />
      <path d="M1656,30 L1596,31 L1566,50 L1622,56 Z" />
      <rect x="495" y="104" width="120" height="15" rx="4" />
      <rect x="1083" y="104" width="120" height="15" rx="4" />
    </g>
  </svg>
);

// Vines that have taken hold of the ship, in the same white line as the
// plants on the hill. They grow on the bar itself, all the way round its
// lower edge, and nothing hangs off it: one climbs each slanted end, and
// between them a run of repeating lengths follows the bottom rim (their
// stem is a wave that ends where it began, so they join up). Each length
// is its own drawing, lying flat along x, and the stylesheet lays it on
// the bar. A length the pointer passes over (or a finger taps) blooms
// pink, and stays in bloom.
// Leaves and flowers are [x, y, turn, size].
const LEAF = 'M0,0 C3,-4.6 9,-4.6 12.5,0 C9,4.6 3,4.6 0,0 Z';
const RIM_STEM = 'M0,0 C12.5,-8 25,-8 37.5,0 S62.5,8 75,0 S100,-8 112.5,0 S137.5,8 150,0';
const SLANT_VINE = {
  kind: 'slant',
  box: '0 -16 142 32',
  stem: 'M-6,3 C6,-6 18,2 30,-3 S52,-8 66,-2 S92,4 106,-3 S130,-7 142,0',
  curl: 'M-6,3 c-6,3 -9,-3 -5,-6 c3,-2 6,1 4,4',
  leaves: [
    [10, -3, -60, 0.8],
    [22, 0, 70, 0.75],
    [38, -5, -50, 0.85],
    [50, -6, 60, 0.7],
    [72, -1, -65, 0.8],
    [84, 2, 65, 0.75],
    [100, -1, -55, 0.85],
    [118, -5, 60, 0.75],
    [132, -4, -60, 0.7],
  ],
  flowers: [
    [30, -4, 0, 0.95],
    [64, -3, 20, 0.85],
    [108, -4, -15, 1],
  ],
  buds: [
    [48, -9],
    [92, 5],
    [126, -9],
  ],
};
const RIM_VINES = [
  {
    kind: 'rim',
    box: '0 -14 150 28',
    stem: RIM_STEM,
    leaves: [
      [10, -4, -65, 0.7],
      [28, -4, 60, 0.7],
      [46, 3, 70, 0.7],
      [66, 4, -60, 0.7],
      [84, -4, -70, 0.72],
      [104, -3, 65, 0.7],
      [122, 4, 75, 0.7],
      [142, 3, -60, 0.68],
    ],
    flowers: [
      [19, -6, 0, 0.85],
      [75, 0, 20, 0.75],
      [131, 6, -10, 0.85],
    ],
    buds: [
      [56, 7],
      [94, -7],
      [112, 0],
    ],
  },
  {
    kind: 'rim',
    box: '0 -14 150 28',
    stem: RIM_STEM,
    leaves: [
      [6, -2, 60, 0.7],
      [24, -6, -60, 0.7],
      [40, 1, -110, 0.68],
      [62, 6, 65, 0.7],
      [78, -1, -60, 0.7],
      [100, -6, 60, 0.7],
      [116, 1, -65, 0.7],
      [138, 6, 70, 0.7],
    ],
    flowers: [
      [37, 0, 10, 0.8],
      [94, -6, -15, 0.9],
      [56, 6, 0, 0.8],
    ],
    buds: [
      [19, -7],
      [131, 7],
      [75, 0],
    ],
  },
];
const RIM_LENGTHS = 8; // fewer are shown on narrower screens

// Which lengths have bloomed. Kept outside the header itself, because
// each page puts up its own copy of the header: this way a length that
// has bloomed is still in bloom after going to another page and back.
const inBloom = new Set();

const Vine = ({ id, kind, side, box, stem, curl, leaves, flowers, buds }) => {
  const [bloomed, setBloomed] = useState(() => inBloom.has(id));
  const bloom = () => {
    inBloom.add(id);
    setBloomed(true);
  };
  return (
    <svg className={`nav-vine nav-vine--${kind}${side ? ` is-${side}` : ''}${bloomed ? ' is-bloomed' : ''}`} viewBox={box}>
      {/* a wide, unseen band along the stem: what the pointer has to be over */}
      <path className="nav-vine__reach" d={stem} onPointerEnter={bloom} onClick={bloom} />
      <path className="nav-vine__stem" d={stem} />
      {curl && <path className="nav-vine__stem" d={curl} />}
      {leaves.map(([x, y, turn, size], i) => (
        <path key={`l${i}`} className="nav-vine__leaf" d={LEAF} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} />
      ))}
      {buds.map(([x, y], i) => (
        <circle key={`b${i}`} className="nav-vine__bud" cx={x} cy={y} r="1.9" style={{ '--n': i }} />
      ))}
      {flowers.map(([x, y, turn, size], i) => (
        <g key={`f${i}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
          <g className="nav-vine__bloom" style={{ '--n': i }}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-4.3" rx="2.7" ry="4.1" transform={`rotate(${a})`} />
            ))}
            <circle className="nav-vine__eye" r="1.5" />
          </g>
        </g>
      ))}
    </svg>
  );
};

const Vines = () => (
  <div className="nav-vines" aria-hidden="true">
    <Vine id="left" side="left" {...SLANT_VINE} />
    <div className="nav-vine-rim">
      {Array.from({ length: RIM_LENGTHS }, (_, i) => (
        <Vine key={i} id={`rim-${i}`} {...RIM_VINES[i % 2]} />
      ))}
    </div>
    <Vine id="right" side="right" {...SLANT_VINE} />
  </div>
);

// The home link: the three dots of the Julia language logo, in its
// colours. Every time the pointer comes onto the link they turn another
// third of the way round and stay there, so the colours trade places.
// (The link listens, not the dots: their own outline moves as they turn.)
const HomeLink = () => {
  const [turns, setTurns] = useState(0);
  return (
    <Link to="/" className="site-nav__home" aria-label="Julia Ilio, home" onMouseEnter={() => setTurns((n) => n + 1)}>
      <svg className="julia-dots" viewBox="0 0 100 88" aria-hidden="true" style={{ transform: `rotate(${turns * 120}deg)` }}>
        <circle cx="50" cy="24" r="20" fill="#389826" />
        <circle cx="27" cy="64" r="20" fill="#cb3c33" />
        <circle cx="73" cy="64" r="20" fill="#9558b2" />
      </svg>
    </Link>
  );
};

const SiteNav = () => (
  <header className="site-nav">
    <CeilingPanel />
    <div className="site-nav__bar">
      <div className="site-nav__brand">
        <HomeLink />
        <span className="site-nav__divider" aria-hidden="true" />
        <UwLogoPeek anchored />
      </div>

      {/* the page links, as buttons in the middle of the ship */}
      <nav className="site-nav__links" aria-label="Main">
        {LINKS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="site-nav__right">
        <Xeyes />
      </div>
    </div>
    <Vines />
  </header>
);

export default SiteNav;
