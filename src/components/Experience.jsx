/*
  Experience.jsx — Internship timeline with accordion
  Concepts: useState (activeIndex), conditional rendering, index-based toggle
*/
import React, { useState } from 'react';
import { experience } from '../data';
import './Experience.css';

function Experience() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="experience" className="section exp-section">
      <div className="divider" />
      <div className="container" style={{ paddingTop: '100px' }}>

        <div className="exp-layout">

          {/* LEFT — HEADING */}
          <div className="exp-heading-col">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">Career</span>
            </div>
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              Internship<br /><em>Experience</em>
            </h2>
            <p className="exp-note">
              3 internships across software development, cloud computing, and IoT systems.
            </p>
          </div>

          {/* RIGHT — ACCORDION */}
          <div className="exp-accordion">
            {experience.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.company}
                  className={`exp-item ${isOpen ? 'open' : ''}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <div className="exp-item-header">
                    <div className="exp-item-meta">
                      {item.tags.map((t) => (
                        <span key={t} className="tag tag-rose exp-tag">{t}</span>
                      ))}
                      <span className="exp-period">{item.period}</span>
                    </div>
                    <div className="exp-item-title-row">
                      <div>
                        <h3 className="exp-company">{item.company}</h3>
                        <p className="exp-role">{item.role}</p>
                      </div>
                      <button className="exp-toggle-btn" aria-label="expand">
                        {isOpen ? '−' : '+'}
                      </button>
                    </div>
                  </div>

                  {/* Only render description when open */}
                  {isOpen && (
                    <p className="exp-description">{item.description}</p>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Experience;
