import { PersonalInfo, ContactInfo, Project, Experience, Skill } from '../types';

export const personalInfo: PersonalInfo = {
  name: 'Suyash Agarwal',
  title: 'Full Stack Developer',
  bio: 'Passionate full-stack developer with a love for building scalable applications. When I am not coding, you will find me on the cricket field or analyzing football tactics. I bring the same teamwork and strategy from sports to my development projects.',
  avatar: '/images/avatar.jpg',
  resumeUrl: 'https://drive.google.com/file/d/1EdxrWjqmdh8yX33GVS3PeE4AP_r0YuCW/view?usp=drive_link',
};

export const contactInfo: ContactInfo = {
  email: 'suyashagarwal132@gmail.com',
  phone: '+91 9557485200',
  location: 'Gwalior, MP',
  linkedin: 'https://linkedin.com/in/suyash-agarwal-9b08b924b',
  github: 'https://github.com/Suyash-ag',
  website: '#',
};

export const projects: Project[] = [
  {
    id: '1',
    title: 'DocuGenie',
    description: 'Developed a full-stack AI application allowing users to upload PDF documents (50MB+ files) and query content using Google Gemini model. Integrated specialized file versioning and JWT authentication.',
    technologies: ['React.js', 'Express.js', 'MongoDB', 'Gemini AI', 'Cloudinary'],
    imageUrl: 'https://placehold.co/600x400/2563eb/ffffff?text=DocuGenie',
    projectUrl: '#',
    githubUrl: 'https://github.com/Suyash-ag/DocuGenie',
    featured: true,
  },
  {
    id: '2',
    title: 'ChatMe',
    description: 'Built a scalable real-time chat application. Containerized microservices with Docker and deployed to Kubernetes with autoscaling. Implemented full CI/CD pipeline using GitHub Actions.',
    technologies: ['Node.js', 'Socket.io', 'Redis Pub/Sub', 'MongoDB', 'Docker', 'K8s'],
    imageUrl: 'https://placehold.co/600x400/10b981/ffffff?text=ChatMe',
    projectUrl: '#',
    githubUrl: 'https://github.com/Suyash-ag/ChatMe',
    featured: true,
  },
  {
    id: '3',
    title: 'MapIT',
    description: 'Location-based reminder app enabling users to set tasks tied to specific geographic locations with geofencing. Engineered data synchronization between mobile and cloud.',
    technologies: ['Flutter', 'Firebase', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: 'https://placehold.co/600x400/f59e0b/ffffff?text=MapIT',
    projectUrl: '#',
    githubUrl: 'https://github.com/etackel',
    featured: true,
  },
];

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'KoinX',
    position: 'Backend Development Intern',
    duration: 'May 2025 - Jul 2025',
    location: 'Remote',
    description: [
      'Resolved financial reconciliation discrepancies by designing enhanced invoice generation system handling 1,000+ transactions daily.',
      'Built an internal admin API to auto-create affiliate users and generate referral links instantly.',
      'Designed and created a pricing metadata model to track multi-source coin prices with timestamps.',
    ],
    technologies: ['Node.js', 'Express.js', 'Crypto Tax Platform'],
  },
];

export const skills: Skill[] = [
  // Languages
  { id: '1', name: 'C++', category: 'frontend', level: 4, icon: 'cplusplus' },
  { id: '2', name: 'JavaScript', category: 'frontend', level: 5, icon: 'javascript' },

  // Frameworks
  { id: '3', name: 'React.js', category: 'frontend', level: 5, icon: 'react' },
  { id: '4', name: 'Node.js', category: 'backend', level: 4, icon: 'nodejs' },
  { id: '5', name: 'Express.js', category: 'backend', level: 4, icon: 'express' },
  { id: '6', name: 'TailwindCSS', category: 'frontend', level: 5, icon: 'tailwindcss' },

  // Databases
  { id: '7', name: 'MongoDB', category: 'database', level: 4, icon: 'mongodb' },
  { id: '8', name: 'MySQL', category: 'database', level: 3, icon: 'mysql' },
  { id: '9', name: 'Redis', category: 'database', level: 3, icon: 'redis' },

  // DevOps
  { id: '10', name: 'Docker', category: 'tools', level: 4, icon: 'docker' },
  { id: '11', name: 'Kubernetes', category: 'tools', level: 3, icon: 'kubernetes' },
  { id: '12', name: 'GitHub Actions', category: 'tools', level: 4, icon: 'github' },

  // Tools & Others
  { id: '13', name: 'Git', category: 'tools', level: 5, icon: 'git' },
  { id: '14', name: 'Firebase', category: 'tools', level: 4, icon: 'firebase' },
  { id: '15', name: 'DSA', category: 'other', level: 4 },
  { id: '16', name: 'ML', category: 'other', level: 3 },
];
