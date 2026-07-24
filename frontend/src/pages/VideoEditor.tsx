import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import UploadArea from '../components/UploadArea';
import ProcessingStatus from '../components/ProcessingStatus';

const VideoEditor = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const handleUpload = async (uploadedFile: File, orientation: 'horizontal' | 'vertical') => {
    setFile(uploadedFile);
    setIsProcessing(true);

    // Create FormData
    const formData = new FormData();
    formData.append('video', uploadedFile);
    formData.append('orientation', orientation);

    try {
      // We simulate progress since fetch doesn't give upload progress natively without XMLHttpRequest
      // For real progress on fetch, one would read the stream, but we'll fake a processing progress

      const progressInterval = setInterval(() => {
        setProgress(p => {
          if (p >= 90) return 90; // Hold at 90 until done
          return p + Math.floor(Math.random() * 10);
        });
      }, 1000);

      const apiUrl = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${apiUrl}/api/process`, {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        throw new Error('Failed to process video');
      }

      const data = await response.json();
      setProgress(100);

      // Small delay for UX
      setTimeout(() => {
        navigate('/result', { state: { resultData: data, originalFile: URL.createObjectURL(uploadedFile) } });
      }, 800);

    } catch (error) {
      console.error(error);
      alert('Error processing video');
      setIsProcessing(false);
      setFile(null);
      setProgress(0);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 py-12">
      <motion.div
        className="w-full max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Studio Editor</h2>
          <p className="text-gray-400">Upload your video and let our AI apply the cinematic magic.</p>
        </div>

        {!isProcessing ? (
          <UploadArea onUpload={handleUpload} />
        ) : (
          <ProcessingStatus progress={progress} fileName={file?.name || ''} />
        )}
      </motion.div>
    </div>
  );
};

export default VideoEditor;
