import React, { useCallback, useState } from 'react';
import { UploadCloud, FileVideo, X } from 'lucide-react';

interface UploadAreaProps {
  onUpload: (file: File, orientation: 'horizontal' | 'vertical') => void;
}

const UploadArea: React.FC<UploadAreaProps> = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('video/')) {
        setSelectedFile(file);
      } else {
        alert('Please upload a valid video file.');
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleProcessClick = () => {
    if (selectedFile) {
      onUpload(selectedFile, orientation);
    }
  };

  return (
    <div className="w-full">
      <div 
        className={`relative flex flex-col items-center justify-center w-full h-80 border-2 border-dashed rounded-2xl transition-all duration-300 ${
          isDragging ? 'border-primary bg-primary/10 scale-[1.02]' : 'border-gray-600 glass hover:border-gray-500'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
          onChange={handleChange}
        />
        
        {!selectedFile ? (
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center pointer-events-none">
            <div className="w-20 h-20 mb-4 bg-gray-800/50 rounded-full flex items-center justify-center">
              <UploadCloud className="w-10 h-10 text-gray-400" />
            </div>
            <p className="mb-2 text-xl font-semibold text-gray-200">
              Drag & Drop your video here
            </p>
            <p className="text-sm text-gray-400">
              or click to browse (MP4, MOV, AVI, WebM)
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center z-10">
            <div className="w-20 h-20 mb-4 bg-primary/20 rounded-full flex items-center justify-center text-primary">
              <FileVideo className="w-10 h-10" />
            </div>
            <p className="mb-2 text-xl font-semibold text-gray-200 truncate max-w-xs">
              {selectedFile.name}
            </p>
            <p className="text-sm text-gray-400 mb-6">
              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
            </p>
            <div className="mb-6 z-20">
              <label className="text-sm text-gray-400 mr-3">Output Format:</label>
              <select 
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as 'horizontal' | 'vertical')}
                onClick={(e) => e.stopPropagation()}
                className="bg-gray-800 text-white border border-gray-600 rounded-lg px-3 py-1.5 focus:outline-none focus:border-primary"
              >
                <option value="horizontal">Horizontal (4K 16:9)</option>
                <option value="vertical">Vertical (4K 9:16)</option>
              </select>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={(e) => { e.stopPropagation(); e.preventDefault(); setSelectedFile(null); }}
                className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <X className="w-4 h-4" /> Cancel
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); e.preventDefault(); handleProcessClick(); }}
                className="px-6 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/30 transition-colors"
              >
                Apply Cinematic Effects
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadArea;
