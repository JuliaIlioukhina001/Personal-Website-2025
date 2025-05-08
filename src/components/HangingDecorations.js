import React, { useState } from 'react';
import './HangingDecorations.css';

const HangingDecorations = () => {
  const [isAnimating, setIsAnimating] = useState(false);

  const decorations = [
    { type: 'star', length: '200px', delay: '0s' },
    { type: 'circle', length: '180px', delay: '0.1s' },
    { type: 'star', length: '185px', delay: '0.2s' },
    { type: 'circle', length: '200px', delay: '0.15s' },
    { type: 'star', length: '150px', delay: '0.25s' },
    { type: 'circle', length: '160px', delay: '0.3s' },
    { type: 'star', length: '130px', delay: '0.35s' },
    { type: 'circle', length: '180px', delay: '0.4s' },
    { type: 'star', length: '190px', delay: '0.45s' },  
    { type: 'circle', length: '200px', delay: '0.5s' },   
    { type: 'star', length: '160px', delay: '0.55s' },                
    { type: 'circle', length: '170px', delay: '0.6s' },
  ];

  return (
    <div 
      className="hanging-decorations" 
      onMouseEnter={() => setIsAnimating(true)}
      onMouseLeave={() => setIsAnimating(false)}
      onTouchStart={() => setIsAnimating(true)}
      onTouchEnd={() => setIsAnimating(false)}
    >
      {decorations.map((dec, index) => (
        <div 
          key={index} 
          className={`string ${isAnimating ? 'swing' : ''}`}
          style={{ 
            '--string-length': dec.length,
            '--animation-delay': dec.delay 
          }}
        >
          <div className="string-line" />
          <div className={`decoration ${dec.type}`} />
        </div>
      ))}
    </div>
  );
};

export default HangingDecorations; 