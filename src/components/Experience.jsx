import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Briefcase } from 'lucide-react';
import { education, experience } from '../data/siteConfig';

const TimelineItem = ({ item, index, isInView }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.5, delay: index * 0.15 }}
    className="relative pl-8 pb-10 last:pb-0 border-l border-white/10 ml-3"
  >
    <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 ring-4 ring-black" />
    <span className="text-sm text-blue-400 font-medium">{item.period}</span>
    <h4 className="text-xl font-bold mt-1">{item.title}</h4>
    <p className="text-purple-400/90 font-medium">{item.org}</p>
    <p className="text-gray-400 mt-2 leading-relaxed">{item.description}</p>
    {item.tags && (
      <div className="flex flex-wrap gap-2 mt-3">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-xs rounded-full glass border border-white/10 text-gray-300"
          >
            {tag}
          </span>
        ))}
      </div>
    )}
  </motion.div>
);

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Experience &{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto" />
          <p className="text-gray-400 mt-6 max-w-xl mx-auto">
            My academic background and hands-on experience in web development.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold">Experience</h3>
            </div>
            {experience.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} isInView={isInView} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass p-8 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            {education.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} isInView={isInView} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
