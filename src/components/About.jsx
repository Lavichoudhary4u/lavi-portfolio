import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Rocket } from 'lucide-react';
import { quickFacts } from '../data/siteConfig';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <Code2 size={32} />,
      title: 'Full Stack Development',
      description: 'Building complete solutions from backend APIs to frontend interfaces',
    },
    {
      icon: <Palette size={32} />,
      title: 'Database Design',
      description: 'Architecting efficient data structures with SQL and Firebase',
    },
    {
      icon: <Rocket size={32} />,
      title: 'API Integration',
      description: 'Creating and consuming RESTful APIs for seamless connectivity',
    },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 rounded-2xl glow-blue"
          >
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              My Journey
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              I'm a Full Stack Developer currently pursuing my MCA (3rd semester, 8.1 GPA) from Govt PG College, 
              Dharamshala. I graduated with BCA from MCM DAV College Kangra in 2024 with an 8.00 GPA, where I 
              built a strong foundation in computer science and software development.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Currently, I'm working as a Full Stack Developer Intern at NinjaDeliveries (since Dec 2024), where 
              I'm building mobile applications using React Native and Firebase. I've developed a food delivery app, 
              implemented RBAC systems, and gained hands-on experience with API integration and service management.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              I'm also actively developing VipeTone, a music streaming application using React Native and Firestore, 
              where I'm implementing features like music playback, playlist management, and real-time data synchronization. 
              My expertise spans both web and mobile development, with proficiency in React, React Native, Firebase, 
              Firestore, SQL, and modern JavaScript.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              During my college years, I built StudyBridge, a student collaboration platform using HTML, CSS, JavaScript, 
              Bootstrap, and SQL. I also conducted research on Li-Fi communication technology. I'm passionate about 
              creating seamless user experiences and building scalable applications that solve real-world problems.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">{fact.label}</p>
                  <p className="text-sm font-medium text-gray-200">{fact.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="glass p-6 rounded-xl hover:bg-white/10 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
