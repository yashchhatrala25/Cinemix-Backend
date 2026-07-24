import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface ProcessingStatusProps {
  progress: number;
  fileName: string;
}

const ProcessingStatus: React.FC<ProcessingStatusProps> = ({ progress, fileName }) => {
  return (
    <div className="w-full glass-card p-10 flex flex-col items-center justify-center text-center">
      <div className="relative w-32 h-32 mb-8">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            className="text-gray-800 stroke-current"
            strokeWidth="4"
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
          />
          <motion.circle
            className="text-primary stroke-current"
            strokeWidth="4"
            strokeLinecap="round"
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            initial={{ strokeDasharray: '0 251.2' }}
            animate={{ strokeDasharray: `${(progress / 100) * 251.2} 251.2` }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />
        </svg>
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-primary animate-spin mb-1" />
          <span className="text-xl font-bold">{progress}%</span>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold mb-2">Applying Cinematic Magic</h3>
      <p className="text-gray-400 max-w-md">
        Processing <span className="text-white font-medium">{fileName}</span>. 
        We are color grading, adjusting the aspect ratio, and enhancing your footage. This might take a moment.
      </p>

      {/* Flashing status texts */}
      <div className="mt-8 h-6 overflow-hidden relative w-64 text-center text-primary-light font-medium text-sm">
        <motion.div
          animate={{ y: [0, -24, -48, -72] }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="flex flex-col gap-1"
        >
          <div className="h-5">Analyzing scene...</div>
          <div className="h-5">Applying color grading...</div>
          <div className="h-5">Adding letterbox...</div>
          <div className="h-5">Rendering final video...</div>
          <div className="h-5">Analyzing scene...</div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProcessingStatus;
