import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import DownloadResumeButton from './DownloadResumeButton';
import { resume } from '../data/siteConfig';

const Resume = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="resume" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Resume
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Download my resume for a full overview of my skills, education, and project experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="glass rounded-2xl p-8 sm:p-10 glow-purple relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />

            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-8">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border border-white/10"
              >
                <FileText size={64} className="text-blue-400" strokeWidth={1.5} />
              </motion.div>

              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-bold mb-2">Lavi Choudhary</h3>
                <p className="text-gray-400 mb-1">Frontend Developer & MCA Student</p>
                <p className="text-sm text-gray-500 mb-6 font-mono">{resume.fileName}</p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center sm:justify-start">
                  <DownloadResumeButton variant="primary" />
                  <motion.a
                    href={resume.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 glass rounded-lg font-semibold border border-white/20 hover:bg-white/10 transition-all duration-300 shimmer-border"
                  >
                    <Eye size={20} />
                    View PDF
                  </motion.a>
                </div>
              </div>
            </div>

            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              initial={{ width: 0 }}
              animate={isInView ? { width: '100%' } : {}}
              transition={{ duration: 1.2, delay: 0.5 }}
            />
          </div>

          <p className="text-center text-gray-500 text-sm mt-4">
            <Download size={14} className="inline mr-1 -mt-0.5" />
            PDF opens in a new tab · Download saves to your device
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
