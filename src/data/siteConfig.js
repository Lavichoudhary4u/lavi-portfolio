/** Edit this file to update your portfolio content. */

export const resume = {
  fileName: 'Lavi-Choudhary-Resume.pdf',
  get path() {
    return `/resume/${this.fileName}`;
  },
  downloadLabel: 'Lavi-Choudhary-Resume.pdf',
};

export const heroStats = [
  { label: 'Projects', value: '6+' },
  { label: 'Focus', value: 'Full Stack & Mobile' },
  { label: 'Status', value: 'Open to Work' },
];

export const quickFacts = [
  { label: 'Location', value: 'India' },
  { label: 'Degree', value: 'MCA (Pursuing)' },
  { label: 'Role', value: 'Full Stack Developer' },
  { label: 'Languages', value: 'English, Hindi' },
];

export const education = [
  {
    title: 'Master of Computer Applications (MCA)',
    org: 'Govt PG College, Dharamshala',
    period: '2024 – Present',
    description: 'Currently in 3rd semester with 8.1 GPA. Specializing in advanced software development, web technologies, and full-stack applications.',
  },
  {
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'MCM DAV College, Kangra',
    period: '2021 – 2024',
    description: 'Graduated with 8.00 GPA. Built strong foundation in computer science, programming fundamentals, database management, and web development.',
  },
];

export const experience = [
  {
    title: 'Full Stack Developer Intern',
    org: 'NinjaDeliveries',
    period: 'Dec 2024 – Present',
    description:
      'Working with React and React Native to build mobile applications. Developed food delivery app with Firebase integration, implemented RBAC (Role-Based Access Control), and gained hands-on experience in service management and API integration.',
    tags: ['React', 'React Native', 'Firebase', 'RBAC', 'API Integration'],
  },
  {
    title: 'Mobile App Developer',
    org: 'Personal Project',
    period: 'Ongoing',
    description:
      'Currently developing VipeTone, a music streaming application using React Native and Firestore. Building features for music playback, playlist management, and real-time data synchronization.',
    tags: ['React Native', 'Firestore', 'Mobile Development'],
  },
  {
    title: 'Full Stack Web Developer',
    org: 'College Projects',
    period: '2021 – 2024',
    description:
      'Built StudyBridge platform using HTML, CSS, JavaScript, Bootstrap, and SQL for student collaboration. Conducted research on Li-Fi communication technology. Developed various web applications with database integration.',
    tags: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'SQL', 'Research'],
  },
];

export const interests = [
  { icon: '💻', title: 'Web Development', description: 'Building modern, scalable web applications' },
  { icon: '📱', title: 'Mobile Development', description: 'Creating cross-platform apps with React Native' },
  { icon: '🗄️', title: 'Database Design', description: 'Architecting efficient data structures' },
  { icon: '🏔️', title: 'Traveling & Trekking', description: 'Exploring new places and adventures' },
  { icon: '📸', title: 'Photography', description: 'Capturing moments and content creation' },
  { icon: '📚', title: 'Continuous Learning', description: 'Improving web and mobile development skills' },
];
