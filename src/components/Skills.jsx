/*
  Skills.jsx — Skill category grid with pastel tags
  Concepts: .map(), destructuring, dynamic className
*/
import React from 'react';
import { skills } from '../data';
import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="divider" />
      <div className="container skills-inner">

        {/* LEFT: HEADING */}
        <div className="skills-header">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">Toolkit</span>
          </div>
          <h2 className="section-heading" style={{ marginBottom: 0 }}>
            Skills &<br /><em>Technologies</em>
          </h2>
          <p className="skills-desc">
            Focused on Python backend development with growing full-stack capabilities.
          </p>
        </div>

        {/* RIGHT: GRID */}
        <div className="skills-grid">
          {skills.map(({ category, icon, items, color }) => (
            <div key={category} className="skill-block">
              <div className="skill-block-header">
                <span className="skill-icon">{icon}</span>
                <h3>{category}</h3>
              </div>
              <div className="skill-tags">
                {items.map((item) => (
                  // Dynamic class: tag-rose / tag-slate / tag-gold from data.js
                  <span key={item} className={`tag tag-${color}`}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
