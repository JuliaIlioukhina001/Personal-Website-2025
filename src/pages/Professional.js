import React from 'react';
import './Professional.css';

const Professional = () => {
  const sections = {
    internships: [
      {
        title: "Faire",
        subtitle: "Software Engineering Intern",
        description: "Recommendation System Feature, Latency Reductions, Impression/Context Providers, SDUI"
      },
      {
        title: "Johnson & Johnson - Data + Backend",
        description: "Backend for Snowflake data updating app, Recon frameworks for data ingestion, ML"
      }
    ],
    projects: [
      {
        title: "AWS Cloud Club Founder",
        description: "First one in North America, 400+ members"
      },
      {
        title: "CFR Poker Optimization",
        description: "Recursive optimization, Nash equilibrium"
      },
      {
        title: "RayTracer",
        description: "Simulating light rays for image rendering"
      },
      {
        title: "Compiler",
        description: "Scala - convert text to assembly"
      },
      {
        title: "Octoproject",
        description: "Bluetooth security for personal belongings"
      },
      {
        title: "Coming soon...",
        description: ""
      }
    ],
    hackathons: [
      {
        title: "Technova (WINNER)",
        description: "Gamified stock investments"
      },
      {
        title: "HackMIT",
        description: "Mood adaptive VR environment"
      },
      {
        title: "SheHacks (WINNER)",
        description: "Squid Games for studying"
      },
      {
        title: "Hack the North",
        description: "Home security discord bot"
      },
      {
        title: "Web3Apps (WINNER)",
        description: "Social media...redefined"
      },
      {
        title: "HawkHacks",
        description: "Computer vision water intake tracker"
      }
    ],
    conferences: [
      {
        title: "Susquehanna Discovery",
      },
      {
        title: "Citadel Boundless",
      },
      {
        title: "Jane Street WISE & WISE Reunion",
      },
      {
        title: "Grace Hopper",
      },
      {
        title: "Harvard WeCode",
      },
      {
        title: "OpenAI Leadership Exchange",
      }
    ]
  };

  return (
    <div className="professional">
      <div className="sections-container">
        {Object.entries(sections).map(([sectionName, items], index) => (
          <section 
            key={sectionName} 
            className={`section ${sectionName === 'hackathons' || sectionName === 'conferences' ? 'compact-section' : ''}`}
          >
            <h2>{sectionName.charAt(0).toUpperCase() + sectionName.slice(1)}</h2>
            <div className="items-grid">
              {items.map((item, index) => (
                <div key={index} className="item">
                  {item.title === "Faire" ? (
                    <div className="logo-wrapper">
                      <img src={require('../assets/faire.png')} alt="Faire" className="placeholder-image" />
                    </div>
                  ) : item.title === "Johnson & Johnson - Data + Backend" ? (
                    <div className="logo-wrapper">
                      <img src={require('../assets/j&j.png')} alt="Johnson & Johnson" className="placeholder-image" />
                    </div>
                  ) : (
                    <div className="placeholder-image"></div>
                  )}
                  <div className="item-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Professional; 