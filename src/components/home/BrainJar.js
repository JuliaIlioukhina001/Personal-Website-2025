import React from 'react';
import './BrainJar.css';

// Clusters of bubbles clinging in the liquid, comic-book fashion:
// [x, y, size]. `front` ones sit over the brain's edge.
const BUBBLES_BACK = [
  [17, 47, 2.6], [22, 46, 2], [25, 49, 3], [20, 54, 1.8], [29, 48, 1.6], [15, 59, 1.5],
  [72, 49, 2.8], [76, 55, 1.8], [68, 47, 1.6],
  [16, 104, 2.6], [22, 109, 3], [13, 111, 1.8], [27, 104, 1.6], [19, 98, 1.5],
];
const BUBBLES_FRONT = [
  [62, 98, 3.2], [69, 103, 2.6], [57, 104, 2.2], [66, 110, 3], [74, 96, 2], [60, 111, 1.8], [73, 109, 1.7], [54, 97, 1.5],
];
// a few that work loose and float up the sides: [x, size, seconds, delay]
const RISERS = [
  [13, 1.3, 5.2, 0],
  [78, 1.1, 6.1, 2.2],
  [33, 1, 5.6, 3.6],
];

// The brain, seen from its left side (forehead to the left). BRAIN is
// the outline of the cerebrum, going round from the forehead: up over
// the top, down the back, in underneath to where the cerebellum sits,
// along the bottom of the lobe that hangs below, up into the notch
// where the long deep groove starts, and back along the underside of
// the front.
const BRAIN =
  'M12,74 C11,62 20,51 33,47 C44,43.5 58,44 68,50 C76,55 81,64 79.5,72 C78.5,77 73,80.5 66,81 ' +
  'C62,81.5 59,84 57.5,88 C55,94 47,98 39,97 C32,96 26.5,93 26,88 C25.8,86 26.5,84.5 27.5,83.5 ' +
  'C22,85 15,82 12,74 Z';
const STEM = 'M51.5,92 C52,100 54,105 57.5,110 L63,107.5 C60,103.5 59,98.5 59.5,92 Z';
// The brain's surface is not drawn fold by fold: the lighting filter
// below grows the wrinkles itself, from noise, the way real ones look
// (a maze of plump ridges with thin creases between them, no two the
// same). What is given here are only the few big grooves every brain
// has in the same place ([rough line, width]): the long deep one
// slanting up from the front, the one under it, the one over the top,
// and the gap above the cerebellum. `meander` makes each wander a
// little along its way, by a fixed recipe so it is the same every time.
const COURSES = [
  [[[27.5, 83.5], [34, 82], [42, 79.5], [50, 76.5], [58, 73]], 2],
  [[[30.5, 90.5], [38, 89.5], [46, 87], [53, 83.5]], 1.2],
  [[[50, 45.6], [49, 52], [50.5, 58], [48.5, 64], [49, 71]], 1.5],
  [[[68.5, 51], [66.8, 57], [67.6, 62.5]], 1.2],
];
// thin blood vessels lying over the surface
const VESSEL_COURSES = [
  [[20, 60], [30, 62], [40, 58], [49, 60]],
  [[16, 76], [26, 74], [35, 70], [45, 68]],
  [[58, 52], [62, 60], [60, 68], [64, 74]],
  [[70, 58], [72, 66], [69, 74], [71, 80]],
  [[26, 88], [36, 86], [46, 83]],
  [[38, 50], [40, 56], [37, 62]],
];

// a repeatable stand-in for a random number between -1 and 1
const jitter = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

const meander = (course, seed) => {
  // step along the course, pushing each step out to one side then the other
  const steps = [];
  let k = 0;
  for (let i = 0; i < course.length - 1; i += 1) {
    const [ax, ay] = course[i];
    const [bx, by] = course[i + 1];
    const length = Math.hypot(bx - ax, by - ay);
    const count = Math.max(1, Math.round(length / 2.6));
    for (let j = i === 0 ? 0 : 1; j <= count; j += 1) {
      const t = j / count;
      const last = i === course.length - 2 && j === count;
      const sway = k === 0 || last ? 0 : (k % 2 ? 1 : -1) * (0.75 + 0.55 * jitter(seed * 17 + k)) + 0.35 * jitter(seed * 29 + k);
      steps.push([ax + (bx - ax) * t + (-(by - ay) / length) * sway, ay + (by - ay) * t + ((bx - ax) / length) * sway]);
      k += 1;
    }
  }
  // and round the corners off
  const at = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
  let d = `M${at(steps[0])}`;
  for (let i = 1; i < steps.length - 1; i += 1) {
    const mid = [(steps[i][0] + steps[i + 1][0]) / 2, (steps[i][1] + steps[i + 1][1]) / 2];
    d += ` Q${at(steps[i])} ${at(mid)}`;
  }
  return `${d} L${at(steps[steps.length - 1])}`;
};

const SULCI = COURSES.map(([course, width], i) => [meander(course, i + 1), width]);
const VESSELS = VESSEL_COURSES.map((course, i) => meander(course, i + 40));
// the cerebellum, tucked under the back of it, and its fine layering
const CEREBELLUM = 'M58,88 C58.5,83.5 64,82 69,82.5 C75,83 79,86 78,90 C77,94.5 70,96.5 64.5,95.5 C60,94.5 57.5,92 58,88 Z';
const LEAVES = 'M59.6,88.6 Q68,85.4 77.4,88.6 M59.2,90.8 Q68,88 77.6,91 M60.4,93 Q68,90.8 76,93.2 M63,95 Q68,93.6 72.6,95.2';

// The liquid, as you see it in a round jar from slightly above: its
// surface is a disc (an ellipse from here), and the body of it hangs
// below the near edge of that disc. Both are drawn wider than the jar
// so that tipping them never uncovers a corner.
const SURFACE = { cx: 45, cy: 40, rx: 41, ry: 5.6 };
const NEAR_EDGE = `M4,40 A${SURFACE.rx},${SURFACE.ry} 0 0 0 86,40`;
const BODY = `${NEAR_EDGE} H110 V150 H-20 V40 Z`;

// The grip of the screw cap: ridges pressed into the metal all the way
// round, so they crowd together toward the edges where the cap turns
// away. Each is [x, how far the cap's rim has dropped there].
const RIDGES = Array.from({ length: 27 }, (_, i) => {
  const turn = ((-84 + i * (168 / 26)) * Math.PI) / 180;
  return [45 + 40 * Math.sin(turn), 6.5 * Math.cos(turn)];
});

// an air bubble: nearly invisible but for its rim and one glint
const bubble = ([x, y, size]) => {
  const r = size * 0.72;
  return (
    <g key={`${x}-${y}`}>
      <circle className="brain-jar__bubble" cx={x} cy={y} r={r} />
      <circle className="brain-jar__glint" cx={x - r * 0.32} cy={y - r * 0.36} r={r * 0.24} />
    </g>
  );
};

// A specimen jar standing on the scale beside the record, drawn like a
// specimen: a brain in glowing pink liquid under a steel screw cap,
// shaded so it reads as a solid, wet lump rather than a flat drawing. The liquid never sits still: its
// surface tips from side to side and climbs and drops, so the
// top of the brain keeps coming up for air. A band of light sweeps
// through it, the brain swells and settles, and bubbles drift.
// Decoration only.
const BrainJar = () => (
  <svg className="brain-jar" viewBox="0 0 90 130" aria-hidden="true">
    <defs>
      {/* thin and bright near the surface, deep and dark at the bottom */}
      <linearGradient id="brainLiquid" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="126">
        <stop offset="0" stopColor="#ff9fcd" />
        <stop offset="0.22" stopColor="#f25fa5" />
        <stop offset="0.68" stopColor="#c12a7a" />
        <stop offset="1" stopColor="#74114a" />
      </linearGradient>
      <linearGradient id="brainWash" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="126">
        <stop offset="0" stopColor="#f25fa5" stopOpacity="0.1" />
        <stop offset="1" stopColor="#74114a" stopOpacity="0.42" />
      </linearGradient>
      {/* the top of the liquid fades out toward its far edge, so the only
          line you read is the near one */}
      <linearGradient id="brainSurface" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffc4de" stopOpacity="0" />
        <stop offset="0.55" stopColor="#ffb3d5" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ff9ccb" stopOpacity="0.95" />
      </linearGradient>
      {/* a round jar is darkest down its two sides, where you look
          through the most glass and liquid */}
      <linearGradient id="brainEdge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#35051f" stopOpacity="0.75" />
        <stop offset="0.17" stopColor="#35051f" stopOpacity="0" />
        <stop offset="0.83" stopColor="#35051f" stopOpacity="0" />
        <stop offset="1" stopColor="#35051f" stopOpacity="0.75" />
      </linearGradient>
      {/* the flesh: the greyish pink of real tissue, pale where the
          room's light lands and deeper where the surface turns away */}
      <radialGradient id="brainFlesh" gradientUnits="userSpaceOnUse" cx="30" cy="54" r="60">
        <stop offset="0" stopColor="#fbeeee" />
        <stop offset="0.35" stopColor="#f3cdd3" />
        <stop offset="0.7" stopColor="#e2a3b5" />
        <stop offset="1" stopColor="#b56d8d" />
      </radialGradient>
      {/* The surface. Noise of the "turbulence" kind falls to zero along
          wandering lines, which is just what the creases between a
          brain's folds look like, so it is used as the height of the
          surface: zero in the creases, swelling up between them
          (`crease`). That is multiplied by the brain's own shape,
          softened, so the big grooves and the rim sink away too
          (`height`). The height is then lit from the upper left, once
          softly for shading and once sharply for the wet shine, and
          the creases are darkened in proportion to their depth. */}
      <filter id="brainLit" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
        <feTurbulence type="turbulence" baseFrequency="0.082 0.105" numOctaves="2" seed="11" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  5 0 0 0 0" result="rawCrease" />
        <feComponentTransfer in="rawCrease" result="crease">
          <feFuncA type="gamma" amplitude="1" exponent="0.55" offset="0" />
        </feComponentTransfer>
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="form" />
        <feComposite in="crease" in2="form" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="sharpHeight" />
        <feGaussianBlur in="sharpHeight" stdDeviation="0.4" result="height" />
        <feDiffuseLighting in="height" surfaceScale="5.5" diffuseConstant="1.35" lightingColor="#fff" result="shade">
          <feDistantLight azimuth="225" elevation="52" />
        </feDiffuseLighting>
        <feSpecularLighting in="height" surfaceScale="5.5" specularConstant="0.5" specularExponent="26" lightingColor="#fff" result="shine">
          <feDistantLight azimuth="225" elevation="56" />
        </feSpecularLighting>
        <feColorMatrix in="height" type="matrix" values="0 0 0 0.44 0.56  0 0 0 0.58 0.36  0 0 0 0.54 0.42  0 0 0 0 1" result="depth" />
        <feComposite in="SourceGraphic" in2="shade" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="shaded" />
        <feComposite in="shaded" in2="depth" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="lit" />
        <feComposite in="shine" in2="SourceAlpha" operator="in" result="shineOnBrain" />
        <feComposite in="lit" in2="shineOnBrain" operator="arithmetic" k1="0" k2="1" k3="0.7" k4="0" />
      </filter>
      <linearGradient id="brainCereb" gradientUnits="userSpaceOnUse" x1="62" y1="82" x2="74" y2="97">
        <stop offset="0" stopColor="#e9b0bf" />
        <stop offset="0.5" stopColor="#c97d9c" />
        <stop offset="1" stopColor="#8a4070" />
      </linearGradient>
      <linearGradient id="brainUnder" gradientUnits="userSpaceOnUse" x1="0" y1="66" x2="0" y2="100">
        <stop offset="0" stopColor="#5c0f3d" stopOpacity="0" />
        <stop offset="1" stopColor="#5c0f3d" stopOpacity="0.5" />
      </linearGradient>
      <linearGradient id="brainStem" gradientUnits="userSpaceOnUse" x1="50" y1="94" x2="62" y2="108">
        <stop offset="0" stopColor="#c9588f" />
        <stop offset="1" stopColor="#7d2458" />
      </linearGradient>
      <filter id="brainSoft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.1" />
      </filter>
      <filter id="brainHaze" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.6" />
      </filter>
      <linearGradient id="brainScan" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.5" stopColor="#ffe3f0" stopOpacity="0.7" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      {/* brushed steel seen side on: a hard highlight where the strip
          light hits it, a softer pink one off the room, dark where it
          turns away */}
      <linearGradient id="brainLidSide" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2c2429" />
        <stop offset="0.07" stopColor="#6f666c" />
        <stop offset="0.2" stopColor="#f6f1f4" />
        <stop offset="0.27" stopColor="#d2c9cf" />
        <stop offset="0.5" stopColor="#857c83" />
        <stop offset="0.68" stopColor="#a9a0a6" />
        <stop offset="0.79" stopColor="#ecc4d6" />
        <stop offset="0.92" stopColor="#5e555b" />
        <stop offset="1" stopColor="#241d21" />
      </linearGradient>
      <linearGradient id="brainLidShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
        <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.7" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id="brainLidTop" x1="0" y1="0" x2="1" y2="0.6">
        <stop offset="0" stopColor="#a9a0a6" />
        <stop offset="0.3" stopColor="#f3eef1" />
        <stop offset="0.55" stopColor="#bbb2b8" />
        <stop offset="0.8" stopColor="#e2cdd8" />
        <stop offset="1" stopColor="#8a8187" />
      </linearGradient>
      <linearGradient id="brainLidCast" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#14060c" stopOpacity="0.6" />
        <stop offset="1" stopColor="#14060c" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="brainGlow">
        <stop offset="0" stopColor="#ff4fa3" stopOpacity="0.85" />
        <stop offset="1" stopColor="#ff4fa3" stopOpacity="0" />
      </radialGradient>
      <clipPath id="brainInside">
        <path d="M8,26 V118 A37,7 0 0 0 82,118 V26 Z" />
      </clipPath>
      <mask id="brainGrooves" maskUnits="userSpaceOnUse" x="0" y="30" width="90" height="90">
        <rect x="0" y="30" width="90" height="90" fill="#fff" />
        <g fill="none" stroke="#000" strokeLinecap="round" strokeLinejoin="round">
          {SULCI.map(([d, width]) => (
            <path key={d} d={d} strokeWidth={width} />
          ))}
        </g>
      </mask>
      <clipPath id="brainShape">
        <path d={BRAIN} />
      </clipPath>
    </defs>

    {/* light spilling onto the scale, and the jar's shadow */}
    <ellipse className="brain-jar__glow" cx="45" cy="121" rx="50" ry="11" fill="url(#brainGlow)" />
    <ellipse cx="45" cy="123" rx="38" ry="5" fill="#0a0206" opacity="0.6" />

    {/* dark glass, then the liquid */}
    <path d="M8,26 V118 A37,7 0 0 0 82,118 V26 Z" fill="#2a0714" opacity="0.75" />
    <g clipPath="url(#brainInside)">
      {/* behind the brain: the top of the liquid, the body of it, and the
          bubbles riding in it */}
      <g className="brain-jar__level">
        <g className="brain-jar__slosh">
          <ellipse {...SURFACE} fill="url(#brainSurface)" />
          <path d={BODY} fill="url(#brainLiquid)" />
        </g>
        <g className="brain-jar__cluster">{BUBBLES_BACK.map(bubble)}</g>
      </g>
      {/* the brain's shadow on the bottom of the jar */}
      <ellipse cx="46" cy="115" rx="30" ry="6" fill="#2a0619" opacity="0.6" filter="url(#brainSoft)" />
      {RISERS.map(([x, r, t, d]) => (
        <circle key={x} className="brain-jar__bubble brain-jar__riser" cx={x} cy="110" r={r} style={{ animationDuration: `${t}s`, animationDelay: `-${d}s` }} />
      ))}

      <g className="brain-jar__brain">
        <path className="brain-jar__stem" d={STEM} />
        {/* the cerebellum goes in first: the back of the brain sits on it */}
        <path className="brain-jar__deep" d={CEREBELLUM} />
        <path d={CEREBELLUM} fill="url(#brainCereb)" />
        <path className="brain-jar__leaves" d={LEAVES} />
        <path className="brain-jar__leaves is-lit" d={LEAVES} transform="translate(0.2 0.55)" />
        <ellipse cx="65" cy="86" rx="5" ry="1.6" fill="#fff" opacity="0.28" filter="url(#brainSoft)" />
        {/* the dark down in the creases, then the lit surface over it */}
        <path className="brain-jar__deep" d={BRAIN} />
        <g filter="url(#brainLit)">
          <g mask="url(#brainGrooves)">
            <path d={BRAIN} fill="url(#brainFlesh)" />
          </g>
        </g>
        <g className="brain-jar__vessels" clipPath="url(#brainShape)">
          {VESSELS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {/* the shape of the whole thing: its underside and far side fall
            into shadow, and its rim darkens as it turns away */}
        <g clipPath="url(#brainShape)">
          <rect x="6" y="62" width="80" height="42" fill="url(#brainUnder)" />
          <ellipse cx="88" cy="72" rx="15" ry="32" fill="#5c0f3d" opacity="0.38" filter="url(#brainHaze)" />
          <path d={BRAIN} fill="none" stroke="#5c0f3d" strokeWidth="5" opacity="0.3" filter="url(#brainHaze)" />
          <ellipse cx="30" cy="58" rx="13" ry="5" fill="#fff" opacity="0.28" transform="rotate(-24 30 58)" filter="url(#brainHaze)" />
        </g>
      </g>

      {/* in front of it: more of the same liquid, thicker toward the
          bottom, so the brain sinks into the colour the deeper it goes
          and whatever pokes out is clear. Then the one bright line
          where the surface meets the near side of the glass. */}
      <g className="brain-jar__level">
        <g className="brain-jar__slosh">
          <path d={BODY} fill="url(#brainWash)" />
          <path className="brain-jar__surface" d={NEAR_EDGE} />
        </g>
      </g>
      <g className="brain-jar__cluster brain-jar__cluster--late">{BUBBLES_FRONT.map(bubble)}</g>
      {/* a band of light sweeping up and down through the liquid */}
      <rect className="brain-jar__scan" x="8" y="108" width="74" height="10" fill="url(#brainScan)" />
      {/* the dark sides of the jar, and light gathering round its base */}
      <rect x="8" y="26" width="74" height="100" fill="url(#brainEdge)" />
      <path d="M13,117.5 A32,5.6 0 0 0 77,117.5" fill="none" stroke="#ff9fd0" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" />
    </g>

    {/* the glass: a shine down each side and its edge */}
    <path d="M14,38 V108" stroke="#fff" strokeOpacity="0.5" strokeWidth="3.4" strokeLinecap="round" filter="url(#brainSoft)" />
    <path d="M12.6,42 V100" stroke="#fff" strokeOpacity="0.7" strokeWidth="0.7" strokeLinecap="round" />
    <path d="M74,42 V92" stroke="#fff" strokeOpacity="0.28" strokeWidth="2.4" strokeLinecap="round" filter="url(#brainSoft)" />
    <path className="brain-jar__line" d="M8,28 V118 A37,7 0 0 0 82,118 V28" />

    {/* A steel screw cap, drawn as metal rather than inked: no outline,
        just light and shade. First the shadow it throws down the glass. */}
    <path d="M8,30 A37,6.5 0 0 0 82,30 V40 A37,6.5 0 0 1 8,40 Z" fill="url(#brainLidCast)" />
    {/* its side, with the grip pressed into it */}
    <path d="M5,14 V30 A40,6.5 0 0 0 85,30 V14 Z" fill="url(#brainLidSide)" />
    {RIDGES.map(([x, drop]) => (
      <g key={x}>
        <path className="brain-jar__ridge" d={`M${x},${16.5 + drop} V${26 + drop}`} />
        <path className="brain-jar__ridge brain-jar__ridge--lit" d={`M${x + 0.55},${16.5 + drop} V${26 + drop}`} />
      </g>
    ))}
    <path d="M5,14 V30 A40,6.5 0 0 0 85,30 V14 Z" fill="url(#brainLidShade)" />
    {/* the rolled bead round its bottom edge */}
    <path d="M5,29.2 A40,6.5 0 0 0 85,29.2" fill="none" stroke="url(#brainLidSide)" strokeWidth="2.6" />
    <path d="M5,28 A40,6.5 0 0 0 85,28" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.5" />
    <path d="M5,30.6 A40,6.5 0 0 0 85,30.6" fill="none" stroke="#150d11" strokeOpacity="0.75" strokeWidth="0.7" />
    {/* its top: a flat disc with a ring stamped in it */}
    <ellipse cx="45" cy="14" rx="40" ry="6.5" fill="url(#brainLidTop)" />
    <ellipse cx="45" cy="14" rx="40" ry="6.5" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="0.55" />
    <ellipse cx="45" cy="14.1" rx="31" ry="4.7" fill="none" stroke="#2a2026" strokeOpacity="0.4" strokeWidth="0.7" />
    <ellipse cx="45" cy="14.7" rx="31" ry="4.7" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.5" />
    <ellipse cx="45" cy="14.2" rx="24" ry="3.4" fill="#000" opacity="0.06" />
    <ellipse cx="33" cy="12.4" rx="13" ry="1.7" fill="#fff" opacity="0.5" />
  </svg>
);

export default BrainJar;
