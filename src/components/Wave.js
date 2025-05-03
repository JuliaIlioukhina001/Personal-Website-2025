import React from 'react';
import './Wave.css';

const Wave = ({ position }) => {
  return <div className={`wave ${position}`} />;
};

export default Wave; 