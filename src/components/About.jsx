/*
  About.jsx — Bio, education, certificates
  Concepts: named imports, .map(), conditional rendering
*/
import React from 'react';
import { personal, education, certificates } from '../data';
import './About.css';

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="divider" />
      <div className="container" style={{ paddingTop: '100px' }}>

        <div className="section-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-text">About Me</span>
        </div>
        <h2 className="section-heading">The person<br /><em>behind the code</em></h2>

        <div className="about-grid">

          {/* BIO */}
          <div className="about-bio">
            <p>
              I'm a final-year Information Technology student at Meenakshi College of
              Engineering (CGPA 8.4), passionate about building clean, efficient backend
              systems that solve real problems.
            </p>
            <p>
              My primary stack is <strong>Python + FastAPI</strong> for APIs and backends,
              with growing experience in <strong>React</strong> for frontends and SQL
              databases for data storage. I've shipped everything from stock analysis
              dashboards to AI-powered resume tools.
            </p>
            <p>
              I thrive on understanding systems deeply — from database schema design to
              REST API architecture — and writing code that's readable by humans, not
              just machines.
            </p>

            <div className="about-contact-row">
              <a href={`mailto:${personal.email}`} className="contact-chip">
                <span>✉</span> {personal.email}
              </a>
              <a href={personal.github} target="_blank" rel="noreferrer" className="contact-chip">
                <span>⌥</span> GitHub
              </a>
            </div>
          </div>

          {/* RIGHT CARDS */}
          <div className="about-aside">

            {/* EDU CARD */}
            <div className="card about-edu-card">
              <div className="edu-icon">🎓</div>
              <div>
                <h3>{education.degree}</h3>
                <p className="edu-school">{education.school}</p>
                <div className="edu-meta">
                  <span className="tag tag-slate">{education.period}</span>
                  <span className="tag tag-rose">CGPA {education.cgpa}</span>
                </div>
              </div>
            </div>

            {/* CERTS */}
            <div className="card about-certs-card">
              <div className="certs-header">
                <span className="edu-icon">🏅</span>
                <h3>Certificates</h3>
              </div>
              <ul className="certs-list">
                {certificates.map((c) => (
                  <li key={c.name}>
                    <span className="cert-arrow">→</span>
                    <div>
                      <span className="cert-name">{c.name}</span>
                      {c.issuer !== 'Certification Body' && (
                        <span className="cert-issuer">{c.issuer}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <a href={personal.driveCerts} target="_blank" rel="noreferrer" className="certs-link">
                View all certificates ↗
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
