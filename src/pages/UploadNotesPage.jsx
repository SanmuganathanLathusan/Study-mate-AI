import React, { useState, useCallback } from 'react';
import { UploadCloud, File, X, CheckCircle2, AlertCircle, Loader } from 'lucide-react';

const UploadNotesPage = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [summarizing, setSummarizing] = useState(false);
  const [mode, setMode] = useState(''); // 'demo' or 'openai'

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processPDFWithAI = useCallback(async (fileObj) => {
    const formData = new FormData();
    formData.append('file', fileObj.file);

    try {
      const response = await fetch('http://localhost:5000/api/summarize', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to summarize PDF');
      }

      const result = await response.json();
      
      setMode(result.mode); // Capture the mode (demo or openai)
      
      setFiles(current =>
        current.map(f => {
          if (f.file.name === fileObj.file.name) {
            return {
              ...f,
              status: 'completed',
              progress: 100,
              summary: result.summary,
              keyPoints: result.keyPoints
            };
          }
          return f;
        })
      );
    } catch (error) {
      console.error('Error summarizing PDF:', error);
      setFiles(current =>
        current.map(f => {
          if (f.file.name === fileObj.file.name) {
            return {
              ...f,
              status: 'error',
              error: error.message
            };
          }
          return f;
        })
      );
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files)
        .filter(file => file.type === 'application/pdf')
        .map(file => ({
          file,
          status: 'processing',
          progress: 0,
        }));
      
      if (newFiles.length > 0) {
        setFiles(prev => [...prev, ...newFiles]);
        setSummarizing(true);
        
        // Process each file with AI
        newFiles.forEach((f) => {
          processPDFWithAI(f);
        });
      } else {
        alert('Please upload only PDF files');
      }
    }
  }, [processPDFWithAI]);

  const handleFileInput = useCallback((e) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)
        .filter(file => file.type === 'application/pdf')
        .map(file => ({
          file,
          status: 'processing',
          progress: 0,
        }));
      
      if (newFiles.length > 0) {
        setFiles(prev => [...prev, ...newFiles]);
        setSummarizing(true);
        
        // Process each file with AI
        newFiles.forEach((f) => {
          processPDFWithAI(f);
        });
      } else {
        alert('Please upload only PDF files');
      }
    }
  }, [processPDFWithAI]);

  const removeFile = (fileName) => {
    setFiles(prev => prev.filter(f => f.file.name !== fileName));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Upload Materials</h1>
          {mode && (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              mode === 'demo' 
                ? 'bg-amber-100 text-amber-800 border border-amber-300' 
                : 'bg-green-100 text-green-800 border border-green-300'
            }`}>
              {mode === 'demo' ? '🎭 Demo Mode' : '🔑 OpenAI Mode'}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm sm:text-base text-gray-500">
          {mode === 'demo' 
            ? 'Demo mode: Upload a PDF for sample summarization. Add OpenAI API key for real AI summaries.'
            : 'Upload your PDF lecture notes. Our AI will automatically summarize them in real-time.'}
        </p>
      </div>

      <div
        className={`mt-8 relative border-2 border-dashed rounded-3xl p-12 text-center transition-all duration-300 ${
          isDragging
            ? 'border-indigo-500 bg-indigo-50 shadow-[inset_0_0_100px_rgba(99,102,241,0.1)]'
            : 'border-gray-300 hover:border-indigo-400 bg-white hover:bg-gray-50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          multiple
          onChange={handleFileInput}
          accept=".pdf"
          disabled={summarizing}
        />
        
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600 shadow-sm border border-indigo-100">
            <UploadCloud className="w-10 h-10" />
          </div>
          <div>
            <p className="text-lg font-medium text-gray-900">
              Drag & drop PDF files here, or <span className="text-indigo-600 group-hover:underline cursor-pointer">browse</span>
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Upload PDF files and get instant AI summaries (Max 50MB)
            </p>
          </div>
        </div>
      </div>

      {/* File List with Summaries */}
      {files.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <h3 className="text-sm font-semibold text-gray-900">Processed Files ({files.length})</h3>
          </div>
          <ul className="divide-y divide-gray-100">
            {files.map((fileObj, index) => (
              <li key={index} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="p-2.5 bg-red-50 text-red-600 rounded-xl">
                      <File className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {fileObj.file.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {(fileObj.file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {fileObj.status === 'processing' ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                        <Loader className="w-3.5 h-3.5 animate-spin" /> Summarizing...
                      </span>
                    ) : fileObj.status === 'completed' ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Done
                      </span>
                    ) : fileObj.status === 'error' ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                        <AlertCircle className="w-3.5 h-3.5" /> Error
                      </span>
                    ) : null}
                    <button 
                      onClick={() => removeFile(fileObj.file.name)}
                      className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Summary Section */}
                {fileObj.summary && (
                  <div className="mt-6 space-y-4 pl-14">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 mb-2">📝 Summary</h4>
                      <p className="text-sm text-gray-600 whitespace-pre-wrap line-clamp-6">
                        {fileObj.summary}
                      </p>
                    </div>
                    
                    {fileObj.keyPoints && (
                      <div>
                        <h4 className="text-sm font-bold text-gray-900 mb-2">⭐ Key Points</h4>
                        <p className="text-sm text-gray-600 whitespace-pre-wrap line-clamp-4">
                          {fileObj.keyPoints}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {fileObj.error && (
                  <div className="mt-4 pl-14 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-700">
                      <strong>Error:</strong> {fileObj.error}
                    </p>
                    <p className="text-xs text-red-600 mt-2">
                      💡 <strong>Using Demo Mode?</strong> Demo mode provides sample summaries for testing. 
                      To use real AI summaries, add your OpenAI API key to the `.env` file and restart the server.
                    </p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {files.length > 0 && (
        <div className="flex justify-end gap-3 p-6 bg-gray-50 border-t border-gray-100 rounded-2xl">
          <button 
            onClick={() => setFiles([])}
            className="px-4 py-2 bg-white border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadNotesPage;
