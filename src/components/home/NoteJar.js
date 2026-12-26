import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './NoteJar.css';

// Notes go to the site's own function, api/note.js (GET gives the total
// so far as { count }, POST { note } saves one and gives the new total).
// It needs a database connected in Vercel before it answers.
//   - On the live site the jar first asks for the total. Until that
//     works it is decoration only (it cannot be opened, so nobody writes
//     a note that goes nowhere); once it does, the jar opens and shows
//     the total on its tag.
//   - In local development there is no function, so the jar opens and
//     "sends" without sending anything, and counts only the try-out
//     notes dropped in this browser tab.
const NOTES_ENDPOINT = process.env.REACT_APP_NOTES_ENDPOINT || '/api/note';
const IS_DEV = process.env.NODE_ENV !== 'production';
// the dev server has no /api, so don't ask it unless an endpoint was given
const ASK_FUNCTION = !IS_DEV || Boolean(process.env.REACT_APP_NOTES_ENDPOINT);
const MAX_LENGTH = 200;
const DEV_COUNT_KEY = 'note-jar-tryout-count';

const readCount = async (res) => {
  if (!res.ok) throw new Error(`notes function answered ${res.status}`);
  const { count } = await res.json();
  if (!Number.isInteger(count) || count < 0) throw new Error('notes function gave no count');
  return count;
};

const devCount = () => Number(window.sessionStorage.getItem(DEV_COUNT_KEY)) || 0;

// Sends one note; resolves to the new total.
const deliverNote = async (note, live) => {
  if (!live) {
    // local try-out only: wait a moment, send nothing
    await new Promise((resolve) => setTimeout(resolve, 450));
    const count = devCount() + 1;
    window.sessionStorage.setItem(DEV_COUNT_KEY, String(count));
    return count;
  }
  return readCount(
    await fetch(NOTES_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ note }),
    })
  );
};

// Folded paper slips piled in the jar: [x, y, turn, paper colour]
const JAR_SLIPS = [
  [47, 140, -10, '#ffd6e4'], [73, 143, 7, '#fff4f8'], [96, 139, -22, '#f7bcd0'],
  [58, 127, 24, '#fff4f8'], [85, 126, -8, '#ffe1ec'], [43, 116, -34, '#ffe9f1'],
  [70, 112, 4, '#ffd0e0'], [97, 114, 30, '#fff4f8'], [58, 99, -16, '#ffe1ec'],
  [84, 98, 18, '#ffd6e4'],
];
// where the notes a visitor drops in come to rest, on top of the pile
const DROPPED_SLIPS = [
  [70, 86, -9, '#fff4f8'], [50, 84, 20, '#ffe1ec'], [91, 82, -24, '#fff4f8'], [66, 72, 12, '#ffd6e4'],
];

// The fairy lights' wire: three turns across the front of the glass
// (each a curve: start, control point, end), and the loose end that
// trails along the desk toward the laptop.
const JAR_TURNS = [
  [[27, 126], [70, 141], [113, 112]],
  [[27, 98], [70, 113], [113, 84]],
  [[27, 70], [70, 85], [113, 58]],
];
const JAR_TAIL_BULBS = [[16, 145], [42, 162], [78, 164], [114, 161], [149, 166]];
const onCurve = ([a, c, b], t) => [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * c[k] + t * t * b[k]);
const JAR_BULBS = [
  ...JAR_TURNS.flatMap((turn) => [0.14, 0.4, 0.64, 0.88].map((t) => onCurve(turn, t))),
  ...JAR_TAIL_BULBS,
];
const JAR_BODY = 'M38,24 V36 C38,43 28,45 28,56 V138 C28,148 36,152 46,152 H94 C104,152 112,148 112,138 V56 C112,45 102,43 102,36 V24 Z';

const Slip = ({ x, y, turn, paper, falling }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <g className={falling ? 'note-jar__slip--falling' : undefined}>
      <rect x="-13" y="-8" width="26" height="16" rx="1.4" fill={paper} />
      <path d="M-13,8 L-13,-8 L13,-8" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M-13,0.5 H13" stroke="#c9799a" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M-8,-4 h11 M-8,4.5 h15" stroke="#7a2f4c" strokeOpacity="0.5" strokeWidth="0.9" strokeLinecap="round" />
    </g>
  </g>
);

// A band that runs right round the glass, following its curve: the
// top edge, then back along the bottom edge. `y` is where the top edge
// meets the sides of the jar; it sags 6 lower in the middle, the way a
// level line round a jar looks from a little above.
const band = (y, height) => `M27,${y} Q70,${y + 12} 113,${y} V${y + height} Q70,${y + height + 12} 27,${y + height} Z`;
const arc = (y) => `M30,${y} Q70,${y + 10.4} 110,${y}`;
// the largest lettering that keeps `text` clear of the label's ends
const fit = (text, most) => Math.min(most, 68 / (text.length * 0.4)).toFixed(1);

// The label stuck on the jar: grey paper wrapped round the glass, darker
// where it turns away at the sides, with the count lettered along its
// curve. It is drawn twice: one line for the desk-sized jar, and two
// bigger lines for the small jar on a phone, where one line could not
// be read. CSS shows whichever fits.
const JarLabel = ({ count }) => {
  const notes = `${count.toLocaleString('en-US')} ${count === 1 ? 'note' : 'notes'}`;
  const whole = `${notes} total`;
  return (
    <g className="note-jar__label" clipPath="url(#jarInside)">
      <g className="note-jar__label-wide">
        <path d={band(100, 18)} fill="url(#jarLabel)" />
        <path className="note-jar__label-edge" d="M27,100 Q70,112 113,100" />
        <path className="note-jar__label-shade" d="M27,118.6 Q70,130.6 113,118.6" />
        <path id="jarLabelLine" d={arc(114.3)} fill="none" />
        <text className="note-jar__label-text" textAnchor="middle" fontSize={fit(whole, 12.5)}>
          <textPath href="#jarLabelLine" startOffset="50%">{whole}</textPath>
        </text>
      </g>
      <g className="note-jar__label-tall">
        <path d={band(89, 37)} fill="url(#jarLabel)" />
        <path className="note-jar__label-edge" d="M27,89 Q70,101 113,89" />
        <path className="note-jar__label-shade" d="M27,126.6 Q70,138.6 113,126.6" />
        <path id="jarLabelTop" d={arc(106)} fill="none" />
        <path id="jarLabelBottom" d={arc(122)} fill="none" />
        <text className="note-jar__label-text" textAnchor="middle" fontSize={fit(notes, 20)}>
          <textPath href="#jarLabelTop" startOffset="50%">{notes}</textPath>
        </text>
        <text className="note-jar__label-text" textAnchor="middle" fontSize="20">
          <textPath href="#jarLabelBottom" startOffset="50%">total</textPath>
        </text>
      </g>
    </g>
  );
};

// The jar itself: glass, a pile of slips, a label saying how many notes
// have been left (when `count` is known), and pink fairy lights wound
// round it. `dropped` is how many notes this visitor has added.
const JarArt = ({ dropped, count }) => (
  <svg className="note-jar__art" viewBox="0 0 170 176" aria-hidden="true">
    <defs>
      <radialGradient id="jarInner" cx="0.5" cy="0.62" r="0.62">
        <stop offset="0" stopColor="#ff6fa8" stopOpacity="0.5" />
        <stop offset="1" stopColor="#2a0714" stopOpacity="0.72" />
      </radialGradient>
      <linearGradient id="jarGlass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffb3d1" stopOpacity="0.34" />
        <stop offset="0.3" stopColor="#ff8fbb" stopOpacity="0.05" />
        <stop offset="0.75" stopColor="#ff8fbb" stopOpacity="0.04" />
        <stop offset="1" stopColor="#ffb3d1" stopOpacity="0.26" />
      </linearGradient>
      <radialGradient id="jarBulb">
        <stop offset="0" stopColor="#ffd3e5" stopOpacity="0.95" />
        <stop offset="0.35" stopColor="#ff5c9d" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ff5c9d" stopOpacity="0" />
      </radialGradient>
      <filter id="jarSoft" x="-30%" y="-80%" width="160%" height="260%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <linearGradient id="jarLabel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#5d5962" />
        <stop offset="0.14" stopColor="#a5a1aa" />
        <stop offset="0.45" stopColor="#d9d6dd" />
        <stop offset="0.8" stopColor="#b1adb6" />
        <stop offset="1" stopColor="#57535c" />
      </linearGradient>
      <clipPath id="jarInside">
        <path d={JAR_BODY} />
      </clipPath>
    </defs>

    {/* what the jar does to the desk: a shadow, and light spilling from the bulbs */}
    <ellipse cx="74" cy="157" rx="50" ry="8" fill="#0a0206" opacity="0.6" filter="url(#jarSoft)" />
    <ellipse className="note-jar__pool" cx="80" cy="160" rx="74" ry="11" fill="#ff5c9d" filter="url(#jarSoft)" />

    <path d={JAR_BODY} fill="url(#jarInner)" />
    {/* the wire where it passes behind the glass */}
    <path className="note-jar__wire note-jar__wire--back" d="M113,112 Q70,101 27,98 M113,84 Q70,73 27,70" />

    <g clipPath="url(#jarInside)">
      {JAR_SLIPS.map(([x, y, turn, paper]) => (
        <Slip key={`${x}-${y}`} x={x} y={y} turn={turn} paper={paper} />
      ))}
      {DROPPED_SLIPS.slice(0, dropped).map(([x, y, turn, paper], i) => (
        <Slip key={`dropped-${x}`} x={x} y={y} turn={turn} paper={paper} falling={i === dropped - 1} />
      ))}
    </g>

    {/* the glass itself: tinted edges, a rim, the neck's threads, and glints */}
    <path d={JAR_BODY} fill="url(#jarGlass)" stroke="#ff9fc4" strokeOpacity="0.85" strokeWidth="1.5" />
    <path d="M38,29 Q70,35 102,29 M38,34 Q70,40 102,34" fill="none" stroke="#ffb3d1" strokeOpacity="0.5" strokeWidth="1.1" />
    <ellipse cx="70" cy="23" rx="32" ry="5.5" fill="#1c060e" fillOpacity="0.85" stroke="#ffc2da" strokeWidth="1.5" />
    <path d="M35.5,62 V128" stroke="#fff" strokeOpacity="0.5" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M41,70 V92" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M105,72 V104" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.8" strokeLinecap="round" />

    {/* the label goes on the outside of the glass, under the lights */}
    {typeof count === 'number' && <JarLabel count={count} />}

    <path
      className="note-jar__wire"
      d={`${JAR_TURNS.map(([a, c, b]) => `M${a} Q${c} ${b}`).join(' ')} M27,126 Q10,140 20,154 Q40,167 80,164 Q120,159 150,166`}
    />
    {JAR_BULBS.map(([x, y], i) => (
      <g key={`${x}-${y}`} className="note-jar__bulb" style={{ animationDelay: `${((i * 7) % 11) * -0.31}s` }}>
        <circle cx={x} cy={y} r="10.5" fill="url(#jarBulb)" />
        <circle cx={x} cy={y} r="2.3" fill="#fff2f8" />
      </g>
    ))}
  </svg>
);

// The paper slip a visitor writes on. It opens over the whole page.
const NoteSlip = ({ onClose, onDropped, live }) => {
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('writing'); // writing | sending | dropping | failed
  const paperRef = useRef(null);
  const textRef = useRef(null);
  // a field no person sees or fills in; anything that fills it is a bot
  const trapRef = useRef(null);
  const busy = status === 'sending' || status === 'dropping';

  useEffect(() => {
    textRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !paperRef.current) return;
      // keep the Tab key inside the slip while it is open
      const stops = [...paperRef.current.querySelectorAll('textarea, button:not(:disabled)')];
      if (!stops.length) return;
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    const text = note.trim();
    if (!text || busy) return;
    setStatus('sending');
    try {
      // a filled trap is a bot: act as if it went in, send nothing
      const total = trapRef.current?.value ? null : await deliverNote(text, live);
      setStatus('dropping');
      setTimeout(() => onDropped(total), 650); // let the slip fold away first
    } catch {
      setStatus('failed');
    }
  };

  return createPortal(
    <div className="note-slip" onMouseDown={(e) => e.target === e.currentTarget && !busy && onClose()}>
      <form
        ref={paperRef}
        className={`note-slip__paper${status === 'dropping' ? ' is-dropping' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-slip-title"
        onSubmit={submit}
      >
        <button type="button" className="note-slip__close" aria-label="Close" onClick={onClose} disabled={busy}>
          ×
        </button>
        <h2 id="note-slip-title" className="note-slip__title">
          leave an anonymous note for me
        </h2>
        <textarea
          ref={textRef}
          className="note-slip__text"
          value={note}
          onChange={(e) => setNote(e.target.value.slice(0, MAX_LENGTH))}
          maxLength={MAX_LENGTH}
          rows={5}
          aria-label="Your note"
          disabled={busy}
        />
        <input ref={trapRef} className="note-slip__trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="note-slip__foot">
          <span className="note-slip__count" aria-hidden="true">
            {note.length}/{MAX_LENGTH}
          </span>
          <button type="submit" className="note-slip__send" disabled={!note.trim() || busy}>
            {status === 'sending' ? 'dropping...' : 'drop it in'}
          </button>
        </div>
        <p className="note-slip__status" role="status">
          {status === 'failed' && "that didn't go through. try again?"}
        </p>
      </form>
    </div>,
    document.body
  );
};

// A glass jar of notes on the desk beside the laptop. Clicking it opens a
// slip to write on; sending the slip drops a new note onto the pile. A
// paper label on the front of the glass says how many notes have been
// left in all.
const NoteJar = () => {
  const [open, setOpen] = useState(false);
  const [dropped, setDropped] = useState(0);
  // total notes ever left: undefined while asking, null if notes can't be taken
  const [count, setCount] = useState(undefined);
  const [live, setLive] = useState(false);
  const jarRef = useRef(null);

  useEffect(() => {
    if (!ASK_FUNCTION) {
      setCount(devCount());
      return undefined;
    }
    let current = true;
    fetch(NOTES_ENDPOINT, { headers: { Accept: 'application/json' } })
      .then(readCount)
      .then((n) => {
        if (!current) return;
        setLive(true);
        setCount(n);
      })
      .catch(() => current && setCount(IS_DEV ? devCount() : null));
    return () => {
      current = false;
    };
  }, []);

  const close = () => {
    setOpen(false);
    jarRef.current?.focus();
  };

  if (count === undefined || count === null) {
    return (
      <div className="note-jar">
        <JarArt dropped={0} />
      </div>
    );
  }

  const tally = `${count.toLocaleString('en-US')} ${count === 1 ? 'note' : 'notes'} total`;

  return (
    <>
      <button
        ref={jarRef}
        type="button"
        className="note-jar note-jar--open"
        aria-label={`Leave a note in the jar. ${tally}.`}
        title="leave a note"
        onClick={() => setOpen(true)}
      >
        <JarArt dropped={dropped} count={count} />
      </button>
      {open && (
        <NoteSlip
          live={live}
          onClose={close}
          onDropped={(total) => {
            setDropped((n) => Math.min(n + 1, DROPPED_SLIPS.length));
            if (Number.isInteger(total)) setCount(total);
            close();
          }}
        />
      )}
    </>
  );
};

export default NoteJar;
