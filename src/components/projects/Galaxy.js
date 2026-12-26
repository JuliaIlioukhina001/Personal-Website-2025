import React, { useEffect, useRef } from 'react';

// A spiral galaxy, seen at a tilt and slowly turning: a few thousand
// stars, each one placed on the disc and drawn afresh every frame.
//
// It can be handled. Drag it sideways and it spins the way it is
// dragged; drag it up or down and it tips, right over if you keep going.
// Let go and it carries on for a moment, then coasts back down to its
// slow turn and settles whichever way up is nearer. A click gives it a
// push and sets off a burst where the click landed: a soft bloom of light
// that spreads through the stars around it, and sparks thrown out across
// the disc. Left alone,
// the disc also leans a little towards the pointer.
//
// Everything is worked out in "disc" units: the galaxy lies flat on the
// x/y plane with its edge one unit from the centre, z is height above
// it.

const TAU = Math.PI * 2;
const SPIN = TAU / 170; // one turn in just under three minutes
const WIND = 3; // how tightly the arms wind
const ARM_START = 0.07; // where the arms leave the core
const REST = Math.acos(0.46); // how far back the disc is tipped at rest (0 would be face on)
const ROLL = -0.42; // and it is turned a little on the page
const PUSH = 2.3; // the extra turning speed a click gives, in radians a second
const TOP_SPEED = 7; // however it is thrown, it turns no faster than this
const COAST = 1.1; // how many seconds extra speed takes to die down
const GRIP = 1.2; // how far it turns for a drag as long as its own radius, in radians
const BURST = { life: 1.7, sparks: 28 };
const COLOURS = ['#ffffff', '#ffd9e8', '#ff8fbd', '#ff5c9d', '#c9a8ff'];
const HAZE = ['#ff4f9a', '#a55cff', '#ff9cc6'];

// the same galaxy on every visit
const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const build = () => {
  const rand = seeded(20261226);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(TAU * rand());
  const pick = (odds) => {
    const u = rand();
    return odds.findIndex((most) => u < most);
  };
  const onArm = (r, i) => (i % 2) * Math.PI + WIND * Math.log(r / ARM_START);
  const stars = [];
  const star = (r, a, z, size, alpha, colour) =>
    stars.push({ r, a, z, size, alpha, colour, quick: 0.6 + rand() * 2.2, phase: rand() * TAU, keep: rand() });

  // the bulge: a crowded, slightly puffed-up ball of pale stars
  for (let i = 0; i < 560; i++) {
    const r = Math.abs(gauss()) * 0.085;
    star(r, rand() * TAU, gauss() * 0.045 * Math.exp(-r / 0.12), 0.8 + rand(), 0.5 + rand() * 0.5, rand() < 0.6 ? 0 : 1);
  }
  // the two arms: most stars near an arm's centre line, some strays between
  for (let i = 0; i < 2100; i++) {
    const t = Math.pow(rand(), 0.75);
    const r = ARM_START + 0.93 * t;
    const stray = rand() < 0.22 ? gauss() * 0.7 : 0;
    star(
      r + gauss() * 0.018,
      onArm(r, i) + gauss() * (0.16 + 0.1 * t) + stray,
      gauss() * 0.012,
      0.7 + Math.pow(rand(), 3) * 1.9,
      (0.35 + rand() * 0.65) * (1 - 0.55 * t),
      pick([0.34, 0.62, 0.84, 0.94, 1]),
    );
  }
  // and a thin scatter over the whole disc
  for (let i = 0; i < 480; i++) {
    star(Math.sqrt(rand()) * 1.08, rand() * TAU, gauss() * 0.015, 0.6 + rand() * 0.6, 0.15 + rand() * 0.3, [0, 1, 4][pick([0.5, 0.8, 1])]);
  }
  stars.sort((a, b) => a.colour - b.colour);

  // glowing gas along the arms, and a few bright knots in it
  const haze = [];
  for (let i = 0; i < 130; i++) {
    const r = 0.1 + 0.85 * Math.pow(rand(), 0.8);
    haze.push({ r, a: onArm(r, i) + gauss() * 0.12, size: 0.09 + rand() * 0.13, alpha: 0.035 + rand() * 0.05, colour: pick([0.55, 0.8, 1]) });
  }
  for (let i = 0; i < 30; i++) {
    const r = 0.16 + 0.7 * rand();
    haze.push({ r, a: onArm(r, i) + gauss() * 0.07, size: 0.018 + rand() * 0.03, alpha: 0.22 + rand() * 0.3, colour: 0 });
  }

  // far-off stars behind it all, which do not turn
  const field = Array.from({ length: 150 }, () => ({
    x: rand(),
    y: rand(),
    size: 0.6 + rand() * 0.9,
    alpha: 0.2 + rand() * 0.55,
    quick: 0.5 + rand() * 1.8,
    phase: rand() * TAU,
  }));

  return { stars, haze, field };
};

// a soft round glow in one colour, drawn once and stamped wherever needed
const glow = (colour) => {
  const size = 64;
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext('2d');
  const rgb = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16)).join(',');
  const fill = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  fill.addColorStop(0, `rgba(${rgb},1)`);
  fill.addColorStop(0.22, `rgba(${rgb},0.55)`);
  fill.addColorStop(0.55, `rgba(${rgb},0.14)`);
  fill.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, size, size);
  return sprite;
};

const Galaxy = () => {
  const box = useRef(null);
  const canvas = useRef(null);
  const bursts = useRef([]);
  const lean = useRef({ x: 0, y: 0, toX: 0, toY: 0 });
  // how it is turned: `angle` round its own axis and `tip` back from face
  // on, each with whatever speed it is still carrying
  const pose = useRef({ angle: 0, push: 0, tip: REST, tipSpeed: 0, last: 0 });
  const view = useRef({ w: 0, h: 0, radius: 1, flat: Math.cos(REST), side: 1, roll: ROLL });
  const drag = useRef(null);

  useEffect(() => {
    // Held on to here rather than read from the refs later: when the page
    // is left, the refs are emptied before this effect is cleaned up, and
    // the size watcher fires once more in between (for the picture being
    // taken away).
    const host = box.current;
    const el = canvas.current;
    const ctx = el.getContext('2d');
    const { stars, haze, field } = build();
    const starGlow = COLOURS.map(glow);
    const hazeGlow = HAZE.map(glow);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let inView = true;
    let dpr = 1;

    const measure = () => {
      if (!host.isConnected) return;
      const { width, height } = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      Object.assign(view.current, { w: width, h: height, radius: Math.min(width * 0.47, height * 0.62) });
    };

    const draw = (now) => {
      const t = now / 1000;
      const v = view.current;
      const { w, h, radius } = v;
      if (!w) return;
      const cx = w / 2;
      const cy = h / 2;

      // While it is held, the hand decides how it is turned. Let go, it
      // keeps the speed it had: the spin dies down to its own slow pace,
      // and the tip swings to rest the nearer way up.
      const p = pose.current;
      const dt = p.last ? Math.min(0.05, Math.max(0, t - p.last)) : 0;
      p.last = t;
      if (!drag.current) {
        p.push *= Math.exp(-dt / COAST);
        p.angle += (SPIN + p.push) * dt;
        const rest = REST + Math.round((p.tip - REST) / Math.PI) * Math.PI;
        p.tipSpeed = (p.tipSpeed + (rest - p.tip) * 14 * dt) * Math.exp(-dt * 4.2);
        p.tip += p.tipSpeed * dt;
      }
      const spin = p.angle;
      const stirred = 1 + Math.min(Math.abs(p.push), 3) * 0.12; // it glitters while it whirls

      // lean towards the pointer, easing rather than snapping
      const l = lean.current;
      l.x += (l.toX - l.x) * 0.05;
      l.y += (l.toY - l.y) * 0.05;
      const tip = p.tip - l.y * 0.08;
      const flat = (v.flat = Math.cos(tip)); // how squashed the disc looks: 1 is face on, 0 edge on
      const rise = Math.sin(tip);
      v.side = rise < 0 ? -1 : 1;
      const roll = (v.roll = ROLL + l.x * 0.09);
      const cos = Math.cos(roll);
      const sin = Math.sin(roll);
      const thick = Math.abs(flat); // glows keep a little depth even edge on

      // the bursts still going, each riding round with the disc
      const live = (bursts.current = bursts.current.filter((burst) => t - burst.at < BURST.life));
      for (const burst of live) {
        burst.age = t - burst.at;
        burst.x = burst.r * Math.cos(burst.a - spin);
        burst.y = burst.r * Math.sin(burst.a - spin);
        burst.light = Math.pow(1 - burst.age / BURST.life, 2) * Math.min(1, burst.age * 10);
        // the light starts close in and spreads
        burst.spread = 0.03 + 0.09 * Math.min(1, burst.age * 1.5);
      }
      const density = w < 420 ? 0.6 : 1;
      const big = Math.max(0.85, w / 600);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      // the far-off stars, fading out towards the edge of the picture
      ctx.fillStyle = '#fff';
      for (const s of field) {
        const edge = 1 - Math.min(1, Math.hypot(s.x - 0.5, s.y - 0.5) * 2);
        ctx.globalAlpha = s.alpha * Math.min(1, edge * 3) * (0.7 + 0.3 * Math.sin(t * s.quick + s.phase));
        ctx.fillRect(s.x * w, s.y * h, s.size, s.size);
      }

      // the glow of the core
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(roll);
      ctx.scale(1, thick * 0.84 + 0.16);
      const core = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.46);
      core.addColorStop(0, 'rgba(255,244,248,0.95)');
      core.addColorStop(0.12, 'rgba(255,190,215,0.5)');
      core.addColorStop(0.4, 'rgba(255,90,160,0.13)');
      core.addColorStop(1, 'rgba(255,90,160,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = core;
      ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
      ctx.restore();

      // the gas in the arms, each cloud flattened the way the disc is
      for (const cloud of haze) {
        const a = cloud.a - spin;
        const x = cloud.r * Math.cos(a) * radius;
        const y = cloud.r * Math.sin(a) * radius * flat;
        const size = cloud.size * radius;
        ctx.save();
        ctx.translate(cx + x * cos - y * sin, cy + x * sin + y * cos);
        ctx.rotate(roll);
        ctx.scale(1, thick * 0.8 + 0.2);
        ctx.globalAlpha = cloud.alpha;
        ctx.drawImage(hazeGlow[cloud.colour], -size, -size, size * 2, size * 2);
        ctx.restore();
      }

      // the stars
      let colour = -1;
      for (const s of stars) {
        if (s.keep > density) continue;
        const a = s.a - spin;
        const x = s.r * Math.cos(a);
        const y = s.r * Math.sin(a);
        // stars near a burst light up
        let flare = 0;
        for (const burst of live) {
          const dx = x - burst.x;
          const dy = y - burst.y;
          flare += burst.light * Math.exp(-(dx * dx + dy * dy) / burst.spread);
        }
        const px = x * radius;
        const py = (y * flat - s.z * rise) * radius;
        const sx = cx + px * cos - py * sin;
        const sy = cy + px * sin + py * cos;
        const size = s.size * big * (1 + flare * 1.3);
        ctx.globalAlpha = Math.min(1, s.alpha * stirred * (0.72 + 0.28 * Math.sin(t * s.quick + s.phase)) + flare * 0.9);
        if (size > 2.1) {
          ctx.drawImage(starGlow[s.colour], sx - size * 2.2, sy - size * 2.2, size * 4.4, size * 4.4);
        } else {
          if (s.colour !== colour) ctx.fillStyle = COLOURS[(colour = s.colour)];
          ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
        }
      }

      // the bursts themselves: a glow that swells and fades, lying on the
      // disc, and sparks flying off across it
      const place = (x, y, z) => {
        const px = x * radius;
        const py = (y * flat - z * rise) * radius;
        return [cx + px * cos - py * sin, cy + px * sin + py * cos];
      };
      for (const burst of live) {
        const { age, light } = burst;
        const [sx, sy] = place(burst.x, burst.y, 0);
        const size = radius * (0.1 + 0.3 * (1 - Math.exp(-age * 4)));
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(roll);
        ctx.scale(1, thick * 0.7 + 0.3);
        ctx.globalAlpha = light * 0.42;
        ctx.drawImage(starGlow[3], -size, -size, size * 2, size * 2);
        ctx.globalAlpha = light * 0.5;
        ctx.drawImage(starGlow[1], -size * 0.5, -size * 0.5, size, size);
        ctx.restore();
        for (const spark of burst.sparks) {
          if (age > spark.life) continue;
          const left = 1 - age / spark.life;
          // quick at first, slowing as it goes; a little arc up off the disc
          const gone = (spark.speed * (1 - Math.exp(-age * 2.4))) / 2.4;
          const [px, py] = place(
            burst.x + Math.cos(spark.dir) * gone,
            burst.y + Math.sin(spark.dir) * gone,
            spark.up * Math.sin(Math.PI * (1 - left)),
          );
          const dot = spark.size * big * (0.5 + 0.5 * left);
          ctx.globalAlpha = left * left;
          ctx.drawImage(starGlow[spark.colour], px - dot, py - dot, dot * 2, dot * 2);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now) => {
      draw(now);
      frame = inView ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (still) draw(0);
      else if (!frame && inView) frame = requestAnimationFrame(loop);
    };

    const sized = new ResizeObserver(() => {
      measure();
      if (still) draw(0);
    });
    sized.observe(host);
    // no drawing while it is scrolled out of sight
    const seen = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      start();
    });
    seen.observe(host);
    measure();
    start();

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
    };
  }, []);

  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // where on the disc a point of the picture is (taking it to lie flat)
  const onDisc = (e) => {
    const rect = canvas.current.getBoundingClientRect();
    const { w, h, radius, flat, roll } = view.current;
    const px = e.clientX - rect.left - w / 2;
    const py = e.clientY - rect.top - h / 2;
    // nearly edge on, a point of the picture could be almost anywhere
    // along the disc: do not let it run off to infinity
    const squash = (flat < 0 ? -1 : 1) * Math.max(0.2, Math.abs(flat));
    const x = (px * Math.cos(roll) + py * Math.sin(roll)) / radius;
    const y = (-px * Math.sin(roll) + py * Math.cos(roll)) / (radius * squash);
    const far = Math.hypot(x, y);
    return far > 1.3 ? { x: (x / far) * 1.3, y: (y / far) * 1.3 } : { x, y };
  };

  // a click: a push the way it is already going, and a burst at the spot
  const poke = (e) => {
    const { x, y } = onDisc(e);
    const p = pose.current;
    p.push = Math.max(-TOP_SPEED, Math.min(TOP_SPEED, p.push + (p.push < 0 ? -PUSH : PUSH)));
    const burst = {
      r: Math.hypot(x, y),
      a: Math.atan2(y, x) + p.angle,
      at: performance.now() / 1000,
      sparks: Array.from({ length: BURST.sparks }, () => ({
        dir: Math.random() * TAU,
        speed: 0.25 + Math.random() * 0.6,
        up: (Math.random() - 0.3) * 0.12,
        life: 0.8 + Math.random() * 0.9,
        size: 2.5 + Math.random() * 4,
        colour: Math.floor(Math.random() * 4),
      })),
    };
    bursts.current = [...bursts.current.slice(-5), burst];
  };

  const settle = () => {
    lean.current.toX = 0;
    lean.current.toY = 0;
  };

  const hold = (e) => {
    if (calm() || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now(), moved: 0 };
    // keep getting the moves even if the pointer leaves the picture
    try {
      box.current.setPointerCapture(e.pointerId);
    } catch {
      // not every pointer can be captured; the drag still works inside the picture
    }
    pose.current.tipSpeed = 0;
    settle();
  };

  const move = (e) => {
    const held = drag.current;
    if (!held || held.id !== e.pointerId) {
      // not being dragged: just lean towards the mouse
      if (e.pointerType !== 'mouse') return;
      const rect = box.current.getBoundingClientRect();
      lean.current.toX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      lean.current.toY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      return;
    }
    const now = performance.now();
    const dx = e.clientX - held.x;
    const dy = e.clientY - held.y;
    const dt = Math.max(4, now - held.at) / 1000;
    Object.assign(held, { x: e.clientX, y: e.clientY, at: now, moved: held.moved + Math.abs(dx) + Math.abs(dy) });
    // Sideways turns it about its own axis, so that the side nearer you
    // goes the way the hand does; up and down tips it, like rolling a
    // ball under your palm.
    const { radius, side } = view.current;
    const p = pose.current;
    const turned = (dx / radius) * GRIP * side;
    const tipped = (-dy / radius) * GRIP;
    p.angle += turned;
    p.tip += tipped;
    // and remember how fast, to carry on with after letting go
    p.push = Math.max(-TOP_SPEED, Math.min(TOP_SPEED, p.push * 0.6 + (turned / dt) * 0.4));
    p.tipSpeed = Math.max(-12, Math.min(12, p.tipSpeed * 0.6 + (tipped / dt) * 0.4));
  };

  const release = (e) => {
    const held = drag.current;
    if (!held || held.id !== e.pointerId) return;
    drag.current = null;
    const p = pose.current;
    // held still before letting go: it is put down, not thrown
    if (performance.now() - held.at > 120) {
      p.push = 0;
      p.tipSpeed = 0;
    }
    if (e.type === 'pointerup' && held.moved < 6) poke(e);
  };

  return (
    <div
      className="galaxy"
      ref={box}
      aria-hidden="true"
      onPointerDown={hold}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={settle}
    >
      <canvas ref={canvas} />
    </div>
  );
};

export default Galaxy;
