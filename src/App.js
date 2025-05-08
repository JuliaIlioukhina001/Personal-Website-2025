import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GooeyNav from './components/GooeyNav';
import Professional from './pages/Professional';
import Personal from './pages/Personal';
import TechStack from './components/TechStack';
import CircleParticles from './components/CircleParticles';
import HangingDecorations from './components/HangingDecorations';
import ClickSpark from './components/ClickSpark';
import BlackBackground from './components/BlackBackground';
import Footer from './components/Footer';
import MinWidthWarning from './components/MinWidthWarning';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

// Import your logos - make sure to add these files to your assets folder
import juliaLogo from './assets/julia-logo.png';
import uwLogo from './assets/uw-logo.png';
import linkedinIcon from './assets/linkedin.png';
import githubIcon from './assets/github.png';
import seWebringLogo from './assets/logo_bg_b.png';

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <MinWidthWarning />
        <BlackBackground />
        <ClickSpark
          sparkColor='#fff'
          sparkSize={10}
          sparkRadius={15}
          sparkCount={8}
          duration={400}
        >
          <div className="App">
            <header className="header">
              <div className="header-left">
                <div className="logo-container">
                  <img src={juliaLogo} alt="Julia Logo" className="julia-logo" />
                  <img src={uwLogo} alt="UWaterloo Logo" className="uw-logo" />
                  <span className="subtitle">Software Engineering @ UWaterloo</span>
                </div>
              </div>

              <GooeyNav />

              <div className="header-right">
                <div className="motto">Dream it? → Build it.</div>
                <div className="social-links">
                  <a href="https://www.linkedin.com/in/julia-ilioukhina/" target="_blank" rel="noopener noreferrer">
                    <img src={linkedinIcon} alt="LinkedIn" />
                  </a>
                  <a href="https://github.com/juliailioukhina001" target="_blank" rel="noopener noreferrer">
                    <img src={githubIcon} alt="GitHub" />
                  </a>
                  <a href="https://se-webring.xyz/" target="_blank" rel="noopener noreferrer">
                    <img src={seWebringLogo} alt="SE Webring" />
                  </a>
                </div>
              </div>
            </header>
            
            <TechStack />
            
            <CircleParticles />
            <HangingDecorations />
            
            <div className="route-container">
              <Routes>
                <Route path="/" element={<Professional />} />
                <Route path="/personal" element={<Personal />} />
                
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            
            <Footer />
          </div>
        </ClickSpark>
      </Router>
    </>
  );
}

export default App;
