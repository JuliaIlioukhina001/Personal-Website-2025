import React from 'react';
import './WallPhotos.css';

// Snapshots pinned to the wall around the sticky note. Each one is placed
// by its top-left corner in the 1728x510 room art: [file, x, y, width,
// tilt, tall?]. They are tiny, so pointing at one (or tapping it) brings
// it forward at three times the size.
const PHOTOS = [
  // left of the note
  ['friends-1', 1166, 130, 50, -7, false],
  ['friends-2', 1176, 186, 50, 5, false],
  // right of it
  ['friends-5', 1346, 124, 40, -5, true],
  ['friends-7', 1392, 164, 50, 6, false],
  // and four in a row under it
  ['friends-4', 1192, 248, 50, -4, false],
  ['friends-6', 1256, 240, 40, 4, true],
  ['friends-8', 1310, 248, 50, -5, false],
  ['friends-9', 1374, 240, 40, 5, true],
];

const pct = (n, of) => `${((n / of) * 100).toFixed(3)}%`;

const WallPhotos = () => (
  <div className="wall-photos" aria-hidden="true">
    {PHOTOS.map(([file, x, y, w, tilt, tall]) => (
      <div
        key={file}
        className={`wall-photo${tall ? ' wall-photo--tall' : ''}`}
        style={{ left: pct(x, 1728), top: pct(y, 510), width: pct(w, 1728), '--tilt': `${tilt}deg` }}
      >
        <div className="wall-photo__card">
          <img src={`/images/home/wall/${file}.webp`} alt="" draggable="false" loading="lazy" />
        </div>
        <span className="wall-photo__pin" />
      </div>
    ))}
  </div>
);

export default WallPhotos;
