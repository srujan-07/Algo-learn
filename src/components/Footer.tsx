import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, BookOpen, Code, Lightbulb, Info } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { name: 'Learn', href: '/learn', icon: BookOpen },
    { name: 'Tutorials', href: '/tutorials', icon: Code },
    { name: 'Smart Contracts', href: '/smart-contracts', icon: Lightbulb },
    { name: 'About', href: '/about', icon: Info },
  ];

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/algorand', icon: Github },
    { name: 'Twitter', href: 'https://twitter.com/Algorand', icon: Twitter },
    { name: 'LinkedIn', href: 'https://linkedin.com/company/algorand', icon: Linkedin },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <Link to="/" className="footer-logo">
              <div className="logo-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="8" fill="url(#footerLogoGradient)"/>
                  <path d="M8 12h16v2H8v-2zm0 4h16v2H8v-2zm0 4h12v2H8v-2z" fill="white"/>
                  <defs>
                    <linearGradient id="footerLogoGradient" x1="0" y1="0" x2="32" y2="32">
                      <stop offset="0%" stopColor="#2563eb"/>
                      <stop offset="100%" stopColor="#7c3aed"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="logo-text">Algorand Learn</span>
            </Link>
            <p className="footer-description">
              Learn Algorand blockchain technology through interactive tutorials, 
              smart contract examples, and hands-on projects.
            </p>
            <div className="social-links">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={social.name}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Learn</h3>
            <ul className="footer-links">
              {navigation.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.name}>
                    <Link to={link.href} className="footer-link">
                      {Icon && <Icon size={16} />}
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Resources</h3>
            <ul className="footer-links">
              <li>
                <a href="https://developer.algorand.org/" className="footer-link" target="_blank" rel="noopener noreferrer">
                  Official Documentation
                </a>
              </li>
              <li>
                <a href="https://developer.algorand.org/docs/get-started/basic/" className="footer-link" target="_blank" rel="noopener noreferrer">
                  Getting Started
                </a>
              </li>
              <li>
                <a href="https://developer.algorand.org/docs/get-started/smart-contracts/" className="footer-link" target="_blank" rel="noopener noreferrer">
                  Smart Contracts
                </a>
              </li>
              <li>
                <a href="https://forum.algorand.org/" className="footer-link" target="_blank" rel="noopener noreferrer">
                  Community Forum
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Connect</h3>
            <ul className="footer-links">
              <li>
                <a href="https://algorand.org/" className="footer-link" target="_blank" rel="noopener noreferrer">
                  Algorand Foundation
                </a>
              </li>
              <li>
                <a href="https://www.algorand.com/" className="footer-link" target="_blank" rel="noopener noreferrer">
                  Algorand Inc.
                </a>
              </li>
              <li>
                <a href="https://developer.algorand.org/community/" className="footer-link" target="_blank" rel="noopener noreferrer">
                  Developer Community
                </a>
              </li>
              <li>
                <a href="https://developer.algorand.org/docs/get-started/basic/" className="footer-link" target="_blank" rel="noopener noreferrer">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} Algorand Learning Platform. Built for educational purposes.
            </p>
            <div className="footer-legal">
              <a href="#" className="footer-legal-link">Privacy Policy</a>
              <a href="#" className="footer-legal-link">Terms of Service</a>
              <a href="#" className="footer-legal-link">Open Source</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
