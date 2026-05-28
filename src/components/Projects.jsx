/*
  Projects.jsx — Numbered editorial project list + featured highlight
  Concepts: useState (filter), .filter(), conditional className, child component with props
*/
import React, { useState } from 'react';
import { projects } from '../data';
import './Projects.css';

const FILTERS = ['All', 'Featured'];

function Projects() {
  const [active, setActive] = useState('All');

  const visible = active === 'All'
    ? projects
    : projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section projects-section">
      <div className="divider" />
      <div className="container" style={{ paddingTop: '100px' }}>

        <div className="projects-top">
          <div>
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">Selected Work</span>
            </div>
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              Projects I've<br /><em>built & shipped</em>
            </h2>
          </div>

          {/* FILTER TABS */}
          <div className="proj-filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`filter-tab ${active === f ? 'active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f}
                <span className="filter-count">
                  {f === 'All' ? projects.length : projects.filter(p => p.featured).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* PROJECT LIST */}
        <div className="proj-list">
          {visible.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index + 1} />
          ))}
        </div>

      </div>
    </section>
  );
}

/*
  ProjectRow — receives project object + index number as props
  Styled as an editorial "numbered list" row — unique, not a card grid
*/
function ProjectRow({ project, index }) {
  const { title, subtitle, description, tech, link, featured, year } = project;
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`proj-row ${featured ? 'proj-featured' : ''} ${hovered ? 'hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* INDEX NUMBER */}
      <span className="proj-index">
        {String(index).padStart(2, '0')}
      </span>

      {/* MAIN INFO */}
      <div className="proj-main">
        <div className="proj-title-row">
          <h3 className="proj-title">{title}</h3>
          {featured && <span className="tag tag-rose proj-badge">Featured</span>}
        </div>
        <p className="proj-subtitle">{subtitle}</p>
        <p className="proj-desc">{description}</p>
        <div className="proj-tech">
          {tech.map((t) => (
            <span key={t} className="tag tag-slate">{t}</span>
          ))}
        </div>
      </div>

      {/* YEAR + LINK */}
      <div className="proj-aside">
        <span className="proj-year">{year}</span>
        <a href={link} className="proj-link" target="_blank" rel="noreferrer">
          View ↗
        </a>
      </div>
    </div>
  );
}

export default Projects;
