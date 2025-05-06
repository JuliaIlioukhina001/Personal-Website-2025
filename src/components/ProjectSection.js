import React from 'react';
import './ProjectSection.css';

const ProjectSection = () => {
  const sections = {
    internships: [
      {
        title: "Faire",
        subtitle: "Software Engineering Intern",
        description: "Recommendation System Feature, Latency Reductions, Impression/Context Providers, SDUI"
      },
      {
        title: "Johnson & Johnson - Data + Backend",
        description: "Backend for Snowflake data updating app, Batch frameworks for data ingestion, ML"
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
        description: "Scala text to assembly"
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
        title: "Techyon (WINNER)",
        description: "Gamified stock investments"
      },
      {
        title: "Hack MIT",
        description: "Mood adaptive VR environment"
      },
      {
        title: "Sherlock's (WINNER)",
        description: "Squid Games for studying"
      },
      {
        title: "Hack the North",
        description: "Home security discord bot"
      },
      {
        title: "Web3Apps (WINNER)",
        description: "Social media...gamified"
      },
      {
        title: "HawkHacks",
        description: "Computer vision water intake tracker"
      }
    ],
    programs: [
      {
        title: "Susquehanna Discovery",
        description: "Trading"
      },
      {
        title: "Citadel Boundless",
        description: "Trading"
      },
      {
        title: "Jane Street WISE & WISE Reunion",
        description: "Trading"
      },
      {
        title: "Grace Hopper",
        description: "Conference"
      },
      {
        title: "Harvard WECode",
        description: "Conference"
      },
      {
        title: "OpenAI Leadership Exchange",
        description: "AI"
      }
    ]
  };

  return (
    <div className="sections-container">
      {Object.entries(sections).map(([sectionName, items]) => (
        <section key={sectionName} className="section">
          <h2>{sectionName.charAt(0).toUpperCase() + sectionName.slice(1)}</h2>
          <div className="items-grid">
            {items.map((item, index) => (
              <div key={index} className="item">
                <div className="placeholder-image"></div>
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
  );
};

export default ProjectSection;