import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'VipeTone',
      description: 'A modern music streaming mobile application built with React Native and Firestore. Features include music playback, playlist management, real-time data synchronization, and an intuitive user interface for seamless music experience.',
      tech: ['React Native', 'Firestore', 'Mobile App', 'In Progress'],
      gradient: 'from-purple-500 to-pink-600',
      status: 'In Development',
    },
    {
      title: 'Food Delivery App',
      description: 'Comprehensive food delivery application developed during internship at NinjaDeliveries. Built with React Native and Firebase, featuring real-time order tracking, restaurant management, RBAC implementation, and seamless user experience.',
      tech: ['React Native', 'Firebase', 'RBAC', 'API Integration'],
      gradient: 'from-orange-500 to-red-600',
      status: 'Completed',
    },
    {
      title: 'StudyBridge',
      description: 'Student collaboration platform designed to help students access learning resources and connect with peers. Built with HTML, CSS, JavaScript, Bootstrap, and SQL database for managing user data and educational content.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'SQL'],
      gradient: 'from-indigo-500 to-blue-600',
      status: 'Completed',
    },
    {
      title: 'GameZone Hub',
      description: 'An exciting gaming website built with React, featuring game information, reviews, and community features. Modern UI with smooth animations and responsive design for gaming enthusiasts. Project links will be added soon.',
      tech: ['React', 'JavaScript', 'CSS', 'Gaming', 'In Progress'],
      gradient: 'from-green-500 to-emerald-600',
      status: 'In Development',
    },
    {
      title: 'RBAC Implementation System',
      description: 'Secure web application implementing Role-Based Access Control developed during NinjaDeliveries internship. Features different user roles with specific permissions, ensuring proper authorization and data security across the platform.',
      tech: ['React', 'RBAC', 'Authentication', 'Security'],
      gradient: 'from-cyan-500 to-blue-600',
      status: 'Completed',
    },
    {
      title: 'Li-Fi Communication Research',
      description: 'Academic research project exploring Light Fidelity (Li-Fi) technology for wireless communication. Comprehensive theoretical study including documentation, analysis, and presentation of Li-Fi concepts and future applications.',
      tech: ['Research', 'Documentation', 'Analysis', 'Presentation'],
      gradient: 'from-blue-500 to-purple-600',
      status: 'Completed',
    },
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden group cursor-pointer hover:scale-105 transition-all duration-300"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                  {project.title}
                </h3>
                
                {project.status && (
                  <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3 border ${
                    project.status === 'Completed' 
                      ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                      : 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                  }`}>
                    {project.status}
                  </span>
                )}
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 text-sm font-semibold">
                    <ExternalLink size={16} />
                    View Project
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 glass rounded-lg hover:bg-white/10 transition-all duration-300 text-sm font-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    Code
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
