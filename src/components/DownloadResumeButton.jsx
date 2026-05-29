import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { resume } from '../data/siteConfig';

const variants = {
  primary:
    'px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 shimmer-btn',
  secondary:
    'px-8 py-4 glass rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 transform hover:scale-105 border border-white/20 shimmer-border',
  compact:
    'px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/40 transition-all duration-300 shimmer-btn',
};

const DownloadResumeButton = ({ variant = 'secondary', className = '', showIcon = true }) => {
  return (
    <motion.a
      href={resume.path}
      download={resume.downloadLabel}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 group ${variants[variant]} ${className}`}
    >
      {showIcon && (
        <span className="relative">
          <FileText size={20} className="group-hover:opacity-0 transition-opacity duration-300" />
          <Download
            size={20}
            className="absolute inset-0 opacity-0 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all duration-300"
          />
        </span>
      )}
      Download Resume
    </motion.a>
  );
};

export default DownloadResumeButton;
