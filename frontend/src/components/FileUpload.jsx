import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { FaCloudUploadAlt, FaFileAlt } from 'react-icons/fa';

const FileUpload = ({ onFileUpload }) => {
    const onDrop = useCallback((acceptedFiles) => {
        // Do something with the files
        if (acceptedFiles.length > 0) {
            onFileUpload(acceptedFiles[0]);
        }
    }, [onFileUpload]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/coreldraw': ['.cdr'],
            'application/octet-stream': ['.cdr'] // Sometimes CDR is octet-stream
        },
        multiple: false
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            {...getRootProps()}
            className={`
        p-10 rounded-3xl border-2 border-dashed 
        flex flex-col items-center justify-center text-center cursor-pointer
        transition-all duration-300 ease-in-out
        backdrop-blur-md bg-white/10 shadow-xl
        ${isDragActive ? 'border-blue-400 bg-white/20 scale-105' : 'border-gray-300/50 hover:border-blue-300 hover:bg-white/15'}
        h-80 w-full max-w-2xl mx-auto
      `}
        >
            <input {...getInputProps()} />
            <div className="text-6xl text-blue-400 mb-4 animate-bounce">
                {isDragActive ? <FaFileAlt /> : <FaCloudUploadAlt />}
            </div>
            {isDragActive ? (
                <p className="text-xl text-white font-semibold">Drop the CDR file here ...</p>
            ) : (
                <div className="space-y-2">
                    <p className="text-xl text-white font-semibold">Drag & drop a CDR file here</p>
                    <p className="text-sm text-gray-300">or click to select file</p>
                    <p className="text-xs text-gray-400 mt-4">Supported format: .CDR</p>
                </div>
            )}
        </motion.div>
    );
};

export default FileUpload;
