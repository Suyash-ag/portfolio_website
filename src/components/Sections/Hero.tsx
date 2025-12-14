import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, MapPin, Trophy } from 'lucide-react';
import { personalInfo, contactInfo } from '../../data/portfolioData';
import { scrollToSection, downloadResume } from '../../utils';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          {/* Avatar */}
          <motion.div
            className="hero-avatar"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="avatar-container">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                onError={(e) => {
                  // Fallback to a placeholder if image fails to load
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(personalInfo.name)}&size=200&background=3b82f6&color=ffffff&bold=true`;
                }}
              />
              <div className="avatar-border"></div>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="hero-text">
            <motion.div
              className="hero-greeting"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="greeting-text">Hello, I'm</span>
            </motion.div>

            <motion.h1
              className="hero-name"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {personalInfo.name}
            </motion.h1>

            <motion.h2
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {personalInfo.title}
              <Trophy className="inline-block ml-2 text-warning" size={28} style={{ verticalAlign: 'middle', marginLeft: '10px' }} />
            </motion.h2>

            <motion.div
              className="hero-location"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <MapPin size={16} />
              <span>{contactInfo.location}</span>
            </motion.div>

            <motion.p
              className="hero-bio"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {personalInfo.bio}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <button
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </button>

              <button
                className="btn btn-outline"
                onClick={() => downloadResume(personalInfo.resumeUrl)}
              >
                <Download size={16} />
                Download Resume
              </button>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <button
              className="scroll-button"
              onClick={() => scrollToSection('about')}
              aria-label="Scroll to next section"
            >
              <ArrowDown size={24} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="hero-bg">
        <div className="hero-bg-grid"></div>
        <div className="hero-bg-gradient"></div>
      </div>
    </section>
  );
};

export default Hero;
