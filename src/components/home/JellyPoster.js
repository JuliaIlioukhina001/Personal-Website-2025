import React, { useCallback, useEffect, useRef, useState } from 'react';
import './JellyPoster.css';

// The jellyfish on the poster is painted into the room picture, so to
// move it there are two cut-outs of that picture: the poster with the
// jellyfish taken out (POSTER), and the jellyfish on its own (JELLY).
// Laid over each other they give back the painting exactly, so at rest
// nothing here is shown at all. On hover (or a tap) the poster's glass
// cracks where it was touched, and the startled jellyfish turns once,
// its tentacles drifting behind the turn and swaying on after it stops.
// Then the cracks fade and the painting is as it was.
const POSTER = '/images/home/jelly-poster.webp';
const JELLY = '/images/home/jelly.png';

// Everything below is in pixels of the cut-out poster (236 x 264).
const REGION = { w: 236, h: 264 };
const SPRITE = { x: 51, y: 26, w: 143, h: 217 }; // where the jellyfish sits in it
const AXIS_X = 117; // the line down its middle
const ATTACH_Y = 98; // where the tentacles leave the bell
const TIP_Y = 240; // their ends
const PIVOT = [116, 138]; // the point it turns about

const START_MS = 220; // the glass cracks first; then it turns
const TURN_MS = 3100; // one full turn
const LAG_MS = 640; // how far behind the bell the tentacle tips run
const TWIST = 0.8; // how much the trailing tentacles twist about their own line
const SHRINK = 0.12; // it pulls in a little mid-turn, to stay inside the frame
const DRIFT_MS = 1700; // the tentacles go on swaying this long after the turn
const END_MS = TURN_MS + DRIFT_MS;
const HEAL_MS = 900; // the cracks fading out afterwards

// the jellyfish is drawn as a sheet of small quads that gets bent
const COLS = 16;
const ROWS = 62;

const clamp01 = (v) => Math.min(1, Math.max(0, v));
// slow start, slow finish
const ease = (p) => {
  const q = clamp01(p);
  return q * q * q * (q * (q * 6 - 15) + 10);
};
const angleAt = (ms) => 2 * Math.PI * ease(ms / TURN_MS);

// How much the tentacles are afloat: it comes on as the turn starts,
// dies away slowly once the bell has stopped, and is nothing by the end.
const afloat = (ms) => {
  const rise = ease(ms / 600);
  const fall = ms < TURN_MS ? 1 : Math.exp(-(ms - TURN_MS) / 560);
  return rise * fall * clamp01((END_MS - ms) / 450);
};

// Where every corner of the sheet is, `ms` into the turn. Each row of
// the tentacles points the way the bell pointed a moment earlier (the
// further down, the longer ago), which is what makes them trail and
// curl; rows that are far behind are also squeezed toward the middle
// line, which reads as the bundle twisting. On top of that, while they
// are afloat, a slow wave runs down them, the bundle opens and closes a
// little, and each strand sways slightly out of step with its
// neighbours, all of it stronger toward the tips.
const bend = (ms, out) => {
  const a = angleAt(ms);
  const float = afloat(ms);
  const size = 1 - SHRINK * Math.sin(Math.PI * clamp01(ms / TURN_MS));
  const ox = AXIS_X - PIVOT[0];
  const oy = ATTACH_Y - PIVOT[1];
  // where the tentacles leave the bell, after the bell has turned
  const startX = PIVOT[0] + ox * Math.cos(a) - oy * Math.sin(a);
  const startY = PIVOT[1] + ox * Math.sin(a) + oy * Math.cos(a);

  let px = startX;
  let py = startY;
  let prevS = 0;
  let i = 0;
  for (let r = 0; r <= ROWS; r += 1) {
    const s = SPRITE.y + (SPRITE.h * r) / ROWS - ATTACH_Y;
    let phi = a;
    let squeeze = 1;
    let depth = 0;
    let cx;
    let cy;
    if (s <= 0) {
      // the bell: turns as one piece
      cx = startX - s * Math.sin(a);
      cy = startY + s * Math.cos(a);
    } else {
      depth = clamp01(s / (TIP_Y - ATTACH_Y));
      const behind = a - angleAt(ms - LAG_MS * Math.pow(depth, 1.2));
      const wave = 0.3 * depth * Math.sin(2 * Math.PI * (depth * 1.15 - ms / 1150));
      const breath = 1 + 0.2 * depth * Math.sin(2 * Math.PI * (ms / 1500 - depth * 0.5));
      phi = a - behind + float * wave;
      squeeze = Math.cos(behind * TWIST) * (1 + float * (breath - 1));
      px -= (s - prevS) * Math.sin(phi);
      py += (s - prevS) * Math.cos(phi);
      prevS = s;
      cx = px;
      cy = py;
    }
    const nx = Math.cos(phi) * squeeze;
    const ny = Math.sin(phi) * squeeze;
    for (let c = 0; c <= COLS; c += 1) {
      const d = SPRITE.x + (SPRITE.w * c) / COLS - AXIS_X;
      // each strand's own sway, out of step across the bundle
      const sway = float * 9 * depth * depth * Math.sin(2 * Math.PI * (depth * 1.5 - ms / 880) + d * 0.075);
      const x = PIVOT[0] + (cx + d * nx + sway * Math.cos(phi) - PIVOT[0]) * size;
      const y = PIVOT[1] + (cy + d * ny + sway * Math.sin(phi) - PIVOT[1]) * size;
      out[i] = (x / REGION.w) * 2 - 1;
      out[i + 1] = 1 - (y / REGION.h) * 2;
      i += 2;
    }
  }
};

// Broken glass, from where it was touched. A few cracks shoot outward
// in straight runs with sharp kinks, some long and some short, each
// thinning to nothing; some fork. Close to the hit, short cracks run
// across between neighbours and cut the glass into splinters: some of
// those catch the light, some are knocked out (leaving a dark gap), and
// the knocked-out pieces, with a few smaller chips, fly off and fall.
const makeCracks = (x, y) => {
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);
  const either = () => (Math.random() < 0.5 ? -1 : 1);
  const points = (list) => list.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');

  // the middle line of one crack
  const run = (fromX, fromY, heading, length, kinks) => {
    const line = [[fromX, fromY]];
    let dir = heading;
    let left = length;
    for (let k = 0; k < kinks; k += 1) {
      const step = k === kinks - 1 ? left : left * rand(0.3, 0.6);
      left -= step;
      const [lx, ly] = line[line.length - 1];
      line.push([lx + Math.cos(dir) * step, ly + Math.sin(dir) * step]);
      dir += rand(0.14, 0.38) * either();
    }
    return line;
  };
  // ...and the crack itself: a sliver along that line, widest where it starts
  const sliver = (line, width) => {
    const last = line.length - 1;
    const near = [];
    const far = [];
    line.forEach(([px, py], i) => {
      const [ax, ay] = line[Math.max(0, i - 1)];
      const [bx, by] = line[Math.min(last, i + 1)];
      const len = Math.hypot(bx - ax, by - ay) || 1;
      const half = (width * (1 - i / last)) / 2;
      const nx = (-(by - ay) / len) * half;
      const ny = ((bx - ax) / len) * half;
      near.push([px + nx, py + ny]);
      far.unshift([px - nx, py - ny]);
    });
    return points([...near, ...far]);
  };
  const flight = () => ({
    dx: rand(-58, 58),
    up: rand(-30, -8),
    fall: rand(80, 165),
    spin: rand(260, 620) * either(),
    ms: rand(850, 1400),
    delay: rand(0, 90),
  });

  const count = 5 + Math.floor(Math.random() * 3);
  const first = rand(0, Math.PI * 2);
  const rays = [];
  for (let i = 0; i < count; i += 1) {
    const heading = first + ((i + rand(-0.36, 0.36)) * Math.PI * 2) / count;
    const long = i % 3 === 0 || Math.random() < 0.25;
    const length = long ? rand(105, 200) : rand(28, 80);
    const line = run(x, y, heading, length, long ? 3 : 2);
    rays.push({ heading, length, line, reach: Math.hypot(line[1][0] - x, line[1][1] - y) });
  }

  const slivers = rays.map((ray) => sliver(ray.line, rand(1.2, 1.9)));
  rays.forEach((ray) => {
    if (ray.length < 55 || Math.random() > 0.75) return;
    const [bx, by] = ray.line[1];
    slivers.push(sliver(run(bx, by, ray.heading + either() * rand(0.4, 0.85), rand(16, 48), 2), 1));
  });

  const chords = [];
  const facets = [];
  const holes = [];
  const bits = [];
  rays.forEach((ray, i) => {
    const next = rays[(i + 1) % count];
    if (Math.random() > 0.62) return;
    const along = (r, dist) => [x + Math.cos(r.heading) * Math.min(dist, r.reach), y + Math.sin(r.heading) * Math.min(dist, r.reach)];
    const a = along(ray, rand(7, 30));
    const b = along(next, rand(7, 30));
    chords.push(`M${points([a])} L${points([b])}`);
    const piece = [[x, y], a, b];
    const fate = Math.random();
    if (fate < 0.4) {
      holes.push(points(piece));
      bits.push({ points: points(piece), ...flight() });
    } else if (fate < 0.75) {
      facets.push(points(piece));
    }
  });
  // small chips thrown off as well
  for (let i = 0; i < 6; i += 1) {
    const cx = x + rand(-7, 7);
    const cy = y + rand(-7, 7);
    const size = rand(2, 5.5);
    const turn = rand(0, Math.PI * 2);
    const chip = [0, 1, 2].map((k) => {
      const ang = turn + (k * Math.PI * 2) / 3 + rand(-0.5, 0.5);
      const far = size * rand(0.55, 1);
      return [cx + Math.cos(ang) * far, cy + Math.sin(ang) * far];
    });
    bits.push({ points: points(chip), ...flight() });
  }

  return { id: Date.now(), x, y, slivers, chords, facets, holes, bits };
};

const VERTEX = `
attribute vec2 place;
attribute vec2 from;
varying vec2 at;
void main() {
  at = from;
  gl_Position = vec4(place, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D jelly;
varying vec2 at;
void main() {
  gl_FragColor = texture2D(jelly, at);
}`;

// Sets the canvas up to draw the bent sheet; returns a function that
// draws it `ms` into the turn, or null where WebGL isn't there.
const makePainter = (canvas, image) => {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true });
  if (!gl) return null;

  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const count = (COLS + 1) * (ROWS + 1);
  const places = new Float32Array(count * 2);
  const froms = new Float32Array(count * 2);
  for (let r = 0, i = 0; r <= ROWS; r += 1) {
    for (let c = 0; c <= COLS; c += 1, i += 2) {
      froms[i] = c / COLS;
      froms[i + 1] = r / ROWS;
    }
  }
  const corners = new Uint16Array(COLS * ROWS * 6);
  for (let r = 0, i = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1, i += 6) {
      const tl = r * (COLS + 1) + c;
      const bl = tl + COLS + 1;
      corners.set([tl, bl, tl + 1, tl + 1, bl, bl + 1], i);
    }
  }

  const fromBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, fromBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, froms, gl.STATIC_DRAW);
  const fromAt = gl.getAttribLocation(program, 'from');
  gl.enableVertexAttribArray(fromAt);
  gl.vertexAttribPointer(fromAt, 2, gl.FLOAT, false, 0, 0);

  const placeBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, placeBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, places, gl.DYNAMIC_DRAW);
  const placeAt = gl.getAttribLocation(program, 'place');
  gl.enableVertexAttribArray(placeAt);
  gl.vertexAttribPointer(placeAt, 2, gl.FLOAT, false, 0, 0);

  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, corners, gl.STATIC_DRAW);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  gl.viewport(0, 0, canvas.width, canvas.height);

  return (ms) => {
    bend(ms, places);
    gl.bindBuffer(gl.ARRAY_BUFFER, placeBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, places);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, corners.length, gl.UNSIGNED_SHORT, 0);
  };
};

const JellyPoster = () => {
  const [turning, setTurning] = useState(false);
  const [cracks, setCracks] = useState(null);
  const [healing, setHealing] = useState(false);
  const healRef = useRef(0);
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const painterRef = useRef(undefined); // undefined: not tried yet; null: can't
  const frameRef = useRef(0);
  const busyRef = useRef(false);

  // have the cut-out ready before the first hover
  useEffect(() => {
    const image = new Image();
    image.src = JELLY;
    imageRef.current = image;
    return () => {
      cancelAnimationFrame(frameRef.current);
      clearTimeout(healRef.current);
    };
  }, []);

  const turn = useCallback((e) => {
    if (busyRef.current) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const image = imageRef.current;
    if (!image || !image.complete || !image.naturalWidth) return;
    if (painterRef.current === undefined) painterRef.current = makePainter(canvasRef.current, image);
    const paint = painterRef.current;
    if (!paint) return;

    // the glass cracks where the pointer (or finger) met it
    const glass = e.currentTarget.getBoundingClientRect();
    const known = glass.width > 0 && (e.clientX || e.clientY);
    const hitX = known ? ((e.clientX - glass.left) / glass.width) * REGION.w : PIVOT[0];
    const hitY = known ? ((e.clientY - glass.top) / glass.height) * REGION.h : PIVOT[1];
    clearTimeout(healRef.current);
    setHealing(false);
    setCracks(makeCracks(hitX, hitY));

    busyRef.current = true;
    paint(0); // the first frame is the painting as it stands
    setTurning(true);
    const began = performance.now() + START_MS;
    const step = (now) => {
      const ms = now - began;
      if (ms >= END_MS) {
        paint(END_MS);
        busyRef.current = false;
        setTurning(false);
        setHealing(true);
        healRef.current = setTimeout(() => {
          setCracks(null);
          setHealing(false);
        }, HEAL_MS);
        return;
      }
      paint(ms);
      frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
  }, []);

  // a mouse sets it off by passing over; a finger by tapping
  const hover = (e) => {
    if (e.pointerType === 'mouse') turn(e);
  };

  const box = `0 0 ${REGION.w} ${REGION.h}`;
  const poster = { '--poster': `url(${POSTER})` };

  return (
    <>
      <div className={`jelly-poster${turning ? ' is-turning' : ''}`} aria-hidden="true">
        <div className="jelly-poster__glass" onPointerEnter={hover} onClick={turn} />
        <div className="jelly-poster__live" style={poster}>
          <img className="jelly-poster__empty" src={POSTER} alt="" draggable="false" />
          <canvas className="jelly-poster__jelly" ref={canvasRef} width={REGION.w * 2} height={REGION.h * 2} />
        </div>
        {cracks && (
          <svg
            key={cracks.id}
            className={`jelly-poster__cracks${healing ? ' is-healing' : ''}`}
            style={poster}
            viewBox={box}
            preserveAspectRatio="none"
          >
            <g className="jelly-poster__burst" style={{ transformOrigin: `${cracks.x}px ${cracks.y}px` }}>
              {cracks.facets.map((points, i) => (
                <polygon key={`f${i}`} className="jelly-poster__facet" points={points} />
              ))}
              {cracks.holes.map((points, i) => (
                <polygon key={`h${i}`} className="jelly-poster__hole" points={points} />
              ))}
              {/* each crack twice: a dark edge just off a bright one, like a break catching the light */}
              {['shade', 'light'].map((layer) => (
                <g key={layer} className={`jelly-poster__crack-${layer}`}>
                  {cracks.slivers.map((points, i) => (
                    <polygon key={`s${i}`} className="jelly-poster__sliver" points={points} />
                  ))}
                  {cracks.chords.map((d, i) => (
                    <path key={`c${i}`} className="jelly-poster__chord" d={d} />
                  ))}
                </g>
              ))}
            </g>
            <circle className="jelly-poster__hit" cx={cracks.x} cy={cracks.y} r="5" />
          </svg>
        )}
      </div>

      {/* the pieces knocked out of the glass: they leave the poster, so
          they are drawn outside it, in front of the desk */}
      {cracks && !healing && (
        <svg key={`bits${cracks.id}`} className="jelly-shards" viewBox={box} preserveAspectRatio="none" aria-hidden="true">
          {cracks.bits.map(({ points, dx, up, fall, spin, ms, delay }, i) => (
            <polygon
              key={i}
              className="jelly-shards__bit"
              points={points}
              style={{
                '--dx': `${dx.toFixed(1)}px`,
                '--up': `${up.toFixed(1)}px`,
                '--fall': `${fall.toFixed(1)}px`,
                '--spin': `${spin.toFixed(0)}deg`,
                animationDuration: `${ms.toFixed(0)}ms`,
                animationDelay: `${delay.toFixed(0)}ms`,
              }}
            />
          ))}
        </svg>
      )}
    </>
  );
};

export default JellyPoster;
