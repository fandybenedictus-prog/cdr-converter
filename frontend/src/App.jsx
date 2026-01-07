import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import FileUpload from './components/FileUpload';
import { FaFilePdf, FaFileImage, FaSpinner, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

function App() {
  const [status, setStatus] = useState('idle'); // idle, uploading, converting, success, error
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileUpload = async (file) => {
    setStatus('uploading');
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      setStatus('converting'); // Immediately show converting UI as upload is fast locally
      const response = await axios.post('http://localhost:5000/convert', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResult(response.data);
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
      setError(err.response?.data?.error || 'An error occurred during conversion.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white font-sans flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 text-center mb-12"
      >
        <h1 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          CDR Converter
        </h1>
        <p className="text-xl text-gray-300">Convert your CorelDRAW files to PDF & JPG instantly.</p>
      </motion.div>

      <div className="z-10 w-full max-w-3xl">
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <FileUpload key="upload" onFileUpload={handleFileUpload} />
          )}

          {(status === 'uploading' || status === 'converting') && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 text-center border border-white/10 shadow-2xl"
            >
              <FaSpinner className="animate-spin text-6xl text-blue-400 mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-2">Processing your file...</h2>
              <p className="text-gray-300">This might take a moment depending on file size.</p>
            </motion.div>
          )}

          {status === 'success' && result && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-green-400/30 shadow-2xl w-full"
            >
              <div className="flex items-center justify-center mb-8">
                <FaCheckCircle className="text-5xl text-green-400 mr-4" />
                <h2 className="text-3xl font-bold">Conversion Complete!</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <a
                  href={`http://localhost:5000${result.pdf_url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all hover:scale-105 cursor-pointer"
                >
                  <div className="bg-red-500/20 p-4 rounded-full mb-4 group-hover:bg-red-500/30 transition-colors">
                    <FaFilePdf className="text-4xl text-red-500" />
                  </div>
                  <span className="text-lg font-semibold">Download PDF</span>
                </a>

                <a
                  href={`http://localhost:5000${result.jpg_url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all hover:scale-105 cursor-pointer"
                >
                  <div className="bg-blue-500/20 p-4 rounded-full mb-4 group-hover:bg-blue-500/30 transition-colors">
                    <FaFileImage className="text-4xl text-blue-500" />
                  </div>
                  <span className="text-lg font-semibold">Download JPG</span>
                </a>
              </div>

              <button
                onClick={() => setStatus('idle')}
                className="mt-8 px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-full text-white font-medium transition-colors w-full"
              >
                Convert Another File
              </button>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-red-500/10 backdrop-blur-lg rounded-3xl p-10 text-center border border-red-500/30 shadow-2xl"
            >
              <FaExclamationCircle className="text-6xl text-red-500 mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-2 text-red-400">Conversion Failed</h2>
              <p className="text-gray-300 mb-8">{error}</p>
              <button
                onClick={() => setStatus('idle')}
                className="px-8 py-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-full text-white font-medium transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
