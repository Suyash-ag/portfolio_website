import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../data/portfolioData';
import './Skills.css';

const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = ['all', 'frontend', 'backend', 'database', 'tools', 'other'];
  
  const getDisplayName = (category: string): string => {
    const names: Record<string, string> = {
      all: 'All Skills',
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Database',
      tools: 'Tools',
      other: 'Other',
    };
    return names[category] || category;
  };

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="skills-content"
        >
          <motion.div variants={itemVariants} className="section-header">
            <h2>Skills & Technologies</h2>
            <p className="section-subtitle">
              Technologies and tools I work with to bring ideas to life
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div variants={itemVariants} className="skills-filter">
            <div className="category-buttons">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {getDisplayName(category)}
                  <span className="count">
                    ({category === 'all' ? skills.length : skills.filter(s => s.category === category).length})
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            className="skills-grid"
            key={activeCategory} // Force re-animation when category changes
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                variants={skillVariants}
                className="skill-card"
                data-category={skill.category}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="skill-icon">
                  {skill.icon ? (
                    <i className={`skill-icon-${skill.icon}`} aria-hidden="true">
                      {/* For now, we'll use the first letter as a fallback */}
                      {skill.name.charAt(0)}
                    </i>
                  ) : (
                    <span className="skill-letter">{skill.name.charAt(0)}</span>
                  )}
                </div>
                
                <div className="skill-info">
                  <h3 className="skill-name">{skill.name}</h3>
                  <div className="skill-level">
                    <div className="level-bars">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <motion.div
                          key={level}
                          className={`level-bar ${level <= skill.level ? 'filled' : ''}`}
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: inView ? 1 : 0 }}
                          transition={{ 
                            duration: 0.5, 
                            delay: inView ? index * 0.1 + level * 0.1 : 0 
                          }}
                        />
                      ))}
                    </div>
                    <span className="level-text">
                      {skill.level === 5 && 'Expert'}
                      {skill.level === 4 && 'Advanced'}
                      {skill.level === 3 && 'Intermediate'}
                      {skill.level === 2 && 'Basic'}
                      {skill.level === 1 && 'Beginner'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Skills Summary */}
          <motion.div variants={itemVariants} className="skills-summary">
            <div className="summary-grid">
              <div className="summary-item">
                <div className="summary-number">
                  {skills.filter(s => s.level >= 4).length}
                </div>
                <div className="summary-label">Expert/Advanced</div>
              </div>
              <div className="summary-item">
                <div className="summary-number">
                  {skills.length}
                </div>
                <div className="summary-label">Total Skills</div>
              </div>
              <div className="summary-item">
                <div className="summary-number">
                  {new Set(skills.map(s => s.category)).size}
                </div>
                <div className="summary-label">Categories</div>
              </div>
              <div className="summary-item">
                <div className="summary-number">4+</div>
                <div className="summary-label">Years Learning</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
