import React from 'react';
import { personal } from '../data';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="divider" />
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-logo">VV<span>.</span></span>
          <p>© {new Date().getFullYear()} Vettri Vaishali S</p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${personal.email}`}>Email</a>
          <a href={personal.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={personal.driveCerts} target="_blank" rel="noreferrer">Certificates</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
