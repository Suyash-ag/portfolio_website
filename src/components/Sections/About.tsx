import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo } from '../../data/portfolioData';
import './About.css';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };
 
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="about-content"
        >
          <motion.div variants={itemVariants} className="section-header">
            <h2>About Me</h2>
            <p className="section-subtitle">
              Get to know more about who I am, what I do, and what skills I have
            </p>
          </motion.div>

          <div className="about-grid">
            <motion.div variants={itemVariants} className="about-text">
              <div className="about-description">
                <p>
                  I'm a passionate full-stack developer  
                  creating digital solutions that bridge the gap between design and technology. 
                  My journey in web development started with a curiosity about how websites work.
                </p>
                <p>
                  I specialize in modern JavaScript frameworks, particularly React and Node.js, 
                  and I'm constantly learning new technologies to stay current with industry trends. 
                  My approach combines technical expertise with creative problem-solving to deliver 
                  products that are both functional and beautiful.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new technologies, playing sports, or sharing my knowledge through conducting events and mentoring. 
                  I believe in continuous learning and the power of technology to make a positive impact.
                </p>
              </div>

              <div className="about-highlights">
                <div className="highlight-item">
                  <span className="highlight-number">1+</span>
                  <span className="highlight-label">Years Experience</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-number">10+</span>
                  <span className="highlight-label">Projects Completed</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-number">20+</span>
                  <span className="highlight-label">Technologies</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="about-image">
              <div className="image-container">
                <img
                  src={personalInfo.avatar}
                  alt={`${personalInfo.name} working`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(personalInfo.name)}&size=400&background=3b82f6&color=ffffff&bold=true`;
                  }}
                />
                <div className="image-overlay">
                  <div className="overlay-content">
                    <h3>{personalInfo.title}</h3>
                    <p>Building the future, one line of code at a time</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="about-values">
            <h3>What Drives Me</h3>
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon">🎯</div>
                <h4>Problem Solving</h4>
                <p>I love tackling complex challenges and finding elegant solutions that make a difference.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🚀</div>
                <h4>Innovation</h4>
                <p>Always exploring cutting-edge technologies and methodologies to stay ahead of the curve.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🤝</div>
                <h4>Collaboration</h4>
                <p>Believing that the best products are built through teamwork and open communication.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">📚</div>
                <h4>Learning</h4>
                <p>Committed to continuous growth and sharing knowledge with the developer community.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
