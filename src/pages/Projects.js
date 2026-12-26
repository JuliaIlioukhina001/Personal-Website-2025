import React, { useEffect } from 'react';
import SiteNav from '../components/layout/SiteNav';
import Galaxy from '../components/projects/Galaxy';
import PROJECTS from '../data/projects';
import './Projects.css';

// Projects: the ship across the top, then one page to scroll. Down the
// left, every section one under another, each a title over a plain
// list; on the right a galaxy that keeps you company on the way down.
// What the page says lives in data/projects.js.

const Arrow = () => (
  <svg className="projects-entry__arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M9.5,2.5 H13.5 V6.5 M13.5,2.5 L7.5,8.5 M11.5,9.5 V12 a1.5,1.5 0 0 1 -1.5,1.5 H4 A1.5,1.5 0 0 1 2.5,12 V6 A1.5,1.5 0 0 1 4,4.5 H6.5" />
  </svg>
);

// `pictured` entries (those in a section with photos) get a small wide
// picture beside them, or an empty frame where there is none yet.
const Entry = ({ title, when, note, href, more, photo, logo, pictured }) => (
  <li className={`projects-entry${pictured ? ' is-pictured' : ''}`}>
    {pictured && (
      <span className={`projects-entry__photo${photo ? '' : ' is-empty'}${logo ? ' is-logo' : ''}`} aria-hidden="true">
        {photo && <img src={photo} alt="" loading="lazy" />}
      </span>
    )}
    <div className="projects-entry__words">
      <div className="projects-entry__top">
        <h2 className="projects-entry__title">
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {title}
              <Arrow />
            </a>
          ) : (
            title
          )}
        </h2>
        {when && <span className="projects-entry__when">{when}</span>}
      </div>
      {(note || more) && (
        <p className="projects-entry__note">
          {note}
          {more && (
            <>
              {note && ' '}
              <a className="projects-entry__more" href={more.href} target="_blank" rel="noopener noreferrer">
                {more.label}
                <Arrow />
              </a>
            </>
          )}
        </p>
      )}
    </div>
  </li>
);

const Projects = () => {
  // a link straight to a section (/projects#community) opens there
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (PROJECTS.some((section) => section.id === id)) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="projects">
      <SiteNav />

      <main className="projects__body">
        <div className="projects__main">
          {PROJECTS.map(({ id, label, entries, photos }) => (
            <section className="projects__part" id={id} key={id} aria-labelledby={`${id}-title`}>
              <h1 className="projects__title" id={`${id}-title`}>
                {label.toLowerCase()}.
              </h1>
              {entries.length ? (
                <ul className="projects__list">
                  {entries.map((entry) => (
                    <Entry key={entry.title} pictured={photos} {...entry} />
                  ))}
                </ul>
              ) : (
                <p className="projects__empty">nothing here yet.</p>
              )}
            </section>
          ))}
        </div>

        <div className="projects__sky">
          <Galaxy />
        </div>
      </main>
    </div>
  );
};

export default Projects;
