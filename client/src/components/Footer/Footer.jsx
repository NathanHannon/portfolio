import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faDev, faThreads } from '@fortawesome/free-brands-svg-icons';
import './Footer.scss';

const socialLinks = [
  { icon: faGithub, href: 'https://github.com/NathanHannon', label: 'GitHub' },
  { icon: faLinkedin, href: 'https://www.linkedin.com/in/nathan-hannon', label: 'LinkedIn' },
  { icon: faDev, href: 'https://dev.to/nathanhannon', label: 'Dev.to' },
  { icon: faThreads, href: 'https://www.threads.com/@nate.hannon', label: 'Threads' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-name">Nathan Hannon</span>
          <span className="footer-copy mono">&copy; {year}</span>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/" className="footer-link">About</Link>
          <Link to="/projects" className="footer-link">Projects</Link>
          <Link to="/contact" className="footer-link">Contact</Link>
        </nav>

        <div className="footer-socials">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={item.label}
              title={item.label}
              className="footer-social-link"
            >
              <FontAwesomeIcon icon={item.icon} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
