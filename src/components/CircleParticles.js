import React from 'react';
import './CircleParticles.css';
import circleImg from '../assets/circle.png';
import Particles from './Particles';

const CircleParticles = () => {
  return (
    <div className="circle-container">
      <img src={circleImg} alt="Metallic Circle" className="metallic-circle" />
      <div className="particles-wrapper">
        <Particles
          particleColors={['#ffffff']}
          particleCount={600}
          particleSpread={0.35}
          speed={0.01}
          particleBaseSize={6}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
          cameraDistance={1.5}
          particleHoverFactor={0.1}
          sizeRandomness={0.1}
          className="centered-particles"
        />
      </div>
    </div>
  );
};

export default CircleParticles; 