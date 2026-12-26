import React from 'react';

// The cursor-following eyes with eyebrows. Markup only: the styles live
// in App.css and the mouse tracking in App.js, which moves every
// `.pupil` on the page.
const Xeyes = () => (
  <div className="xeyes-container" aria-hidden="true">
    <div className="eye">
      <div className="eyebrow"></div>
      <div className="pupil"></div>
    </div>
    <div className="eye">
      <div className="eyebrow"></div>
      <div className="pupil"></div>
    </div>
  </div>
);

export default Xeyes;
