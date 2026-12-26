import React, { useEffect, useRef, useState } from 'react';
import './Terminal.css';

// Baseten's mark (the stepped shape from their logo, without the word),
// traced from the logo file as five blocks on a 4 x 5 grid and drawn in
// white beside the line it belongs to.
const BasetenMark = () => (
  <svg className="terminal__mark" viewBox="0 0 4 5" role="img" aria-label="Baseten logo">
    <rect x="0" y="0" width="3" height="1" rx="0.05" />
    <rect x="3" y="1" width="1" height="1" rx="0.05" />
    <rect x="1" y="2" width="2" height="1" rx="0.05" />
    <rect x="3" y="3" width="1" height="1" rx="0.05" />
    <rect x="2" y="4" width="1" height="1" rx="0.05" />
  </svg>
);

const CURRENTLY = [{ name: 'baseten', what: 'training', mark: <BasetenMark />, href: 'https://www.baseten.co/' }];

const PREVIOUSLY = [
  { name: 'notion', what: 'infra' },
  { name: 'rundoo', what: 'payment systems' },
  { name: 'faire', what: 'recommendation systems' },
  { name: 'j&j', what: 'data/ml pipelines' },
];

const TAGLINE = 'currently building ml systems, infra, and learning from the best :)';

// A link out of the terminal. Clicking anywhere else on the screen starts
// typing, so the click is kept from reaching it.
const Out = ({ href, label, className, children }) => (
  <a
    className={`terminal__link${className ? ` ${className}` : ''}`}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    onClick={(e) => e.stopPropagation()}
  >
    {children}
  </a>
);

const WorkList = ({ items, startAt }) => (
  <ul className="terminal__list">
    {items.map(({ name, what, mark, href }, i) => (
      <li key={name} className="terminal__line" style={{ '--i': startAt + i }}>
        <span className="terminal__dash">–</span>
        <b>{href ? <Out href={href}>{name}</Out> : name}</b>
        <span className="terminal__pipe">|</span>
        <span>
          {what}
          {mark && href ? (
            <Out href={href} label={`${name} (opens in a new tab)`} className="terminal__link--mark">
              {mark}
            </Out>
          ) : (
            mark
          )}
        </span>
      </li>
    ))}
  </ul>
);

// The laptop screen. It isn't a real shell: click it and whatever you
// type just lands after the last line, where the cursor is. The typing
// goes through an invisible <input>, so phones bring up a keyboard and
// backspace, paste and so on behave normally.
const Terminal = () => {
  const [typed, setTyped] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const screenRef = useRef(null);

  // once the typing runs past the bottom of the screen, follow it
  useEffect(() => {
    if (typed && screenRef.current) {
      screenRef.current.scrollTop = screenRef.current.scrollHeight;
    }
  }, [typed]);

  // click anywhere on the screen to type, unless text is being selected
  const focusInput = () => {
    if (window.getSelection && String(window.getSelection())) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className={`terminal${focused ? ' is-focused' : ''}`} onClick={focusInput}>
      <div className="terminal__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="terminal__screen" ref={screenRef}>
        <div className="terminal__body">
          <span className="terminal__prompt" aria-hidden="true">
            &gt;_
          </span>
          <div className="terminal__content">
            <p className="terminal__head terminal__line" style={{ '--i': 0 }}>
              Currently @:
            </p>
            <WorkList items={CURRENTLY} startAt={1} />
            <p className="terminal__head terminal__line" style={{ '--i': 2 }}>
              Previously @:
            </p>
            <WorkList items={PREVIOUSLY} startAt={3} />
          </div>
        </div>

        <p className="terminal__tagline terminal__line" style={{ '--i': 8 }}>
          {TAGLINE} <span className="terminal__typed">{typed}</span>
          <span className="terminal__cursor" aria-hidden="true" />
        </p>
      </div>

      <input
        ref={inputRef}
        className="terminal__input"
        type="text"
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label="Type onto the end of the terminal"
        maxLength={240}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
};

export default Terminal;
