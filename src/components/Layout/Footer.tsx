import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { contactInfo } from '../../data/portfolioData';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, url: contactInfo.github, label: 'GitHub' },
    { icon: Linkedin, url: contactInfo.linkedin, label: 'LinkedIn' },
    { icon: Mail, url: `mailto:${contactInfo.email}`, label: 'Email' },
    { icon: ExternalLink, url: contactInfo.website, label: 'Website' },
  ].filter(link => link.url);

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Social Links */}
          <div className="social-links">
            {socialLinks.map((link, index) => {
              const IconComponent = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  aria-label={link.label}
                >
                  <IconComponent size={20} />
                </motion.a>
              );
            })}
          </div>

          {/* Copyright */}
          <motion.div
            className="copyright"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p>
              © {currentYear} Suyash. Built with React, TypeScript & Framer Motion.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="quick-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a href="#hero">Back to top</a>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
