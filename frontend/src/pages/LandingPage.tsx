import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Video, Wand2, Download } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6">
      <motion.div
        className="max-w-4xl text-center"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="mb-6 inline-flex items-center space-x-2 glass px-4 py-2 rounded-full border-primary/30">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary-light">AI-Powered Video Enhancement</span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          Transform ordinary videos into <br className="hidden md:block" />
          <span className="gradient-text">Cinematic Masterpieces</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Automatically apply professional color grading, dynamic transitions, and modern visual effects with a single click. Elevate your content instantly.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate('/editor')}
            className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(108,99,255,0.4)] hover:shadow-[0_0_30px_rgba(108,99,255,0.6)] hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            <Video className="w-5 h-5" />
            Start Editing Now
          </button>
          <a href="#features" className="w-full sm:w-auto px-8 py-4 glass-card hover:bg-white/10 text-white font-semibold rounded-xl transition-all text-center">
            View Features
          </a>
        </motion.div>
      </motion.div>

      {/* Features section (simplified) */}
      <div id="features" className="mt-32 max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
        <div className="glass-card p-8 flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 text-primary">
            <Wand2 className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold mb-3">Smart Color Grading</h3>
          <p className="text-gray-400">AI automatically adjusts contrast, saturation, and lighting for a true cinematic look.</p>
        </div>

        <div className="glass-card p-8 flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6 text-secondary">
            <Video className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold mb-3">Cinematic Aspect Ratio</h3>
          <p className="text-gray-400">Instantly apply the classic 2.35:1 letterbox to give your footage that classic movie feel.</p>
        </div>

        <div className="glass-card p-8 flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center mb-6 text-accent">
            <Download className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold mb-3">High-Quality Export</h3>
          <p className="text-gray-400">Export your enhanced videos rapidly in high definition, optimized for modern web streaming.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
