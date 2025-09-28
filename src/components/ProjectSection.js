import React from 'react';
import './ProjectSection.css';

// Import images directly
import faireImg from '../assets/faire.png';
const rundooImg = '/images/rundoo.png';
import jjImg from '../assets/j&j.png';
import cloudClubImg from '../assets/CloudClub.png';
import pokerImg from '../assets/mijiji.png';
import rayTracerImg from '../assets/rayTracer.png';
import compilerImg from '../assets/compiler.png';
import octoprotectImg from '../assets/octoprotect.png';
import soonImg from '../assets/soon.png';

const ProjectSection = () => {
  const sections = {
    internships: [
      {
        title: "Rundoo",
        subtitle: "Fullstack Engineering Intern",
        description: "Push Notifications, Report Builderxx",
        image: rundooImg
      },
      {
        title: "Faire",
        subtitle: "Software Engineering Intern",
        description: "Recommendation System Feature, Latency Reductions, Impression/Context Providers, SDUI",
        image: faireImg
      },
      {
        title: "Johnson & Johnson - Data + Backenddd",
        description: "Backend for Snowflake data updating app, Batch frameworks for data ingestion, ML",
        image: jjImg
      }
    ],
    projects: [
      {
        title: "AWSw Cloud Club Founder",
        description: "First one in North America, 400+ members",
        image: cloudClubImg
      },
      {
        title: "MIJIJI",
        description: "MCP Marketplace Integration",
        image: pokerImg
      },
      {
        title: "RayTracer",
        description: "Simulating light rays for image rendering",
        image: rayTracerImg
      },
      {
        title: "Compiler",
        description: "Scala text to assembly",
        image: compilerImg
      },
      {
        title: "Octoproject",
        description: "Bluetooth security for personal belongings",
        image: octoprotectImg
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
                {sectionName === 'projects' ? (
                  <div className="project-image-container">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="project-image"
                    />
                  </div>
                ) : (
                  <div className="company-image-container">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="company-image"
                    />
                  </div>
                )}
                <div className="item-content">
                  <h3>{item.title}{item.subtitle && ` - ${item.subtitle}`}</h3>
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