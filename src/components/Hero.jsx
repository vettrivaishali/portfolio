/*
  Hero.jsx — Full-screen landing with editorial serif typography
  Concepts: JSX, .map(), template literals, inline styles
*/
import React from 'react';
import { personal } from '../data';
import './Hero.css';

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-container">

        {/* LEFT — MAIN CONTENT */}
        <div className="hero-content">

          {/* STATUS PILL */}
          <div className="hero-status fade-up d1">
            <span className="status-dot" />
            Open to opportunities · Chennai, India
          </div>

          {/* HEADLINE — Playfair Display with italic accent */}
          <h1 className="hero-headline fade-up d2">
            Crafting clean,<br />
            <em>scalable</em> software<br />
            that matters.
          </h1>

          {/* NAME & ROLE */}
          <div className="hero-identity fade-up d3">
            <span className="hero-name">{personal.name}</span>
            <span className="identity-sep">—</span>
            <span className="hero-role">{personal.role}</span>
          </div>

          {/* TAGLINE */}
          <p className="hero-tagline fade-up d4">
            {personal.tagline}
          </p>

          {/* ACTIONS */}
          <div className="hero-actions fade-up d5">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href={`mailto:${personal.email}`} className="btn btn-outline">Send Email</a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="hero-gh-link">
              GitHub ↗
            </a>
          </div>
        </div>

        {/* RIGHT — STAT PANEL */}
        <div className="hero-panel fade-up d3">
          <div className="panel-inner">

            {/* DECORATIVE LABEL */}
            <p className="panel-label">At a glance</p>

            {[
              { number: '8.4',  unit: 'CGPA',         sub: 'B.Tech IT · 2026' },
              { number: '4+',   unit: 'Projects',      sub: 'Built & shipped' },
              { number: '3',    unit: 'Internships',   sub: 'IBM, IoT & more' },
              { number: '4+',   unit: 'Certificates',  sub: 'Java, AWS, ML' },
            ].map((s) => (
              <div key={s.unit} className="panel-stat">
                <div className="panel-stat-top">
                  <span className="panel-number">{s.number}</span>
                  <span className="panel-unit">{s.unit}</span>
                </div>
                <p className="panel-sub">{s.sub}</p>
              </div>
            ))}

            {/* DECORATIVE ELEMENT */}
            <div className="panel-deco" aria-hidden="true">
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="39" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4"/>
                <circle cx="40" cy="40" r="5" fill="currentColor"/>
              </svg>
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM SCROLL HINT */}
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

export default Hero;
