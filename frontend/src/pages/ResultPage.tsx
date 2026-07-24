import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, RefreshCw, PlayCircle } from 'lucide-react';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as {
    resultData: {
      message: string,
      downloadUrl: string,
      streamUrl: string,
      filename: string,
      metadata?: { size: number, duration: number, resolution: string, codec: string },
      originalMetadata?: { size: number, duration: number, resolution: string, codec: string }
    },
    originalFile: string
  };

  if (!state || !state.resultData) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">No results found</h2>
        <button onClick={() => navigate('/editor')} className="px-6 py-2 bg-primary rounded-lg">Go back</button>
      </div>
    );
  }

  const { downloadUrl, streamUrl, metadata, originalMetadata } = state.resultData;
  const originalUrl = state.originalFile;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 min-h-[calc(100vh-80px)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/20 text-success mb-4">
          <PlayCircle className="w-8 h-8" />
        </div>
        <h2 className="text-4xl font-bold mb-4">Processing Complete!</h2>
        <p className="text-gray-400">Your video has been transformed into a cinematic masterpiece.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Original Video */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card overflow-hidden flex flex-col"
        >
          <div className="p-4 border-b border-white/10 bg-black/20 font-semibold text-gray-300">
            Original Footage
          </div>
          <div className="bg-black/50 aspect-video flex items-center justify-center relative">
            <video
              src={originalUrl}
              controls
              className="w-full h-full object-contain"
            />
          </div>
          {originalMetadata && (
            <div className="p-4 bg-white/5 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-300">
              <div>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Resolution</span>
                <span className="font-medium text-white">{originalMetadata.resolution}</span>
              </div>
              <div>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Size</span>
                <span className="font-medium text-white">{(originalMetadata.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
              <div>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Duration</span>
                <span className="font-medium text-white">
                  {Math.floor(originalMetadata.duration / 60)}:{Math.floor(originalMetadata.duration % 60).toString().padStart(2, '0')}
                </span>
              </div>
              <div>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Codec</span>
                <span className="font-medium text-white uppercase">{originalMetadata.codec}</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Processed Video */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card overflow-hidden flex flex-col ring-2 ring-primary"
        >
          <div className="p-4 border-b border-white/10 bg-primary/10 font-semibold text-white flex justify-between items-center">
            <span>Cinematic Result</span>
            <span className="text-xs bg-primary px-2 py-1 rounded-full text-white">Enhanced</span>
          </div>
          <div className="bg-black aspect-video flex items-center justify-center relative">
            <video
              src={streamUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          </div>
          {metadata && (
            <div className="p-4 bg-white/5 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-300">
              <div>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Resolution</span>
                <span className="font-medium text-white">{metadata.resolution}</span>
              </div>
              <div>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Size</span>
                <span className="font-medium text-white">{(metadata.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
              <div>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Duration</span>
                <span className="font-medium text-white">
                  {Math.floor(metadata.duration / 60)}:{Math.floor(metadata.duration % 60).toString().padStart(2, '0')}
                </span>
              </div>
              <div>
                <span className="block text-gray-500 text-xs uppercase tracking-wider mb-1">Codec</span>
                <span className="font-medium text-white uppercase">{metadata.codec}</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <a
          href={downloadUrl}
          download
          className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all shadow-[0_0_20px_rgba(108,99,255,0.4)] hover:shadow-[0_0_30px_rgba(108,99,255,0.6)] flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" />
          Download Enhanced Video
        </a>
        <button
          onClick={() => navigate('/editor')}
          className="w-full sm:w-auto px-8 py-4 glass-card hover:bg-white/10 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-5 h-5" />
          Edit Another Video
        </button>
      </motion.div>
    </div>
  );
};

export default ResultPage;
