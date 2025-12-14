import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Calendar } from 'lucide-react';
import { experiences } from '../../data/portfolioData';
import './Experience.css';

const Experience: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="experience-content"
        >
          <motion.div variants={itemVariants} className="section-header">
            <h2>Professional Experience</h2>
            <p className="section-subtitle">
              My journey as a developer and the roles that shaped my expertise
            </p>
          </motion.div>

          <div className="timeline">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className="timeline-item"
              >
                <div className="timeline-marker">
                  <div className="marker-dot"></div>
                  {index !== experiences.length - 1 && <div className="marker-line"></div>}
                </div>
                
                <div className="timeline-content">
                  <div className="experience-header">
                    <div className="experience-main">
                      <h3 className="position">{exp.position}</h3>
                      <h4 className="company">{exp.company}</h4>
                    </div>
                    <div className="experience-meta">
                      <div className="duration">
                        <Calendar size={16} />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="location">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="experience-description">
                    <ul>
                      {exp.description.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="experience-technologies">
                    <span className="tech-label">Technologies:</span>
                    <div className="tech-tags">
                      {exp.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
