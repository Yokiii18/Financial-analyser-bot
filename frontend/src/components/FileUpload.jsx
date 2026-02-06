import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const FileUpload = ({ onAnalysisComplete }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFiles = e.dataTransfer.files;
        if (droppedFiles.length > 0) {
            validateAndSetFile(droppedFiles[0]);
        }
    };

    const handleFileSelect = (e) => {
        if (e.target.files.length > 0) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (selectedFile) => {
        const validTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/pdf'];
        if (!validTypes.includes(selectedFile.type)) {
            setError('Invalid file type. Please upload CSV, Excel, or PDF.');
            return;
        }
        setFile(selectedFile);
        setError(null);
    };

    const handleUpload = async () => {
        if (!file) return;

        setIsUploading(true);
        setError(null);

        const formData = new FormData();
        formData.append('files', file);

        try {
            const response = await fetch('http://127.0.0.1:8000/api/v1/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error(`Upload failed: ${response.statusText}`);
            }

            const data = await response.json();
            console.log("Upload success:", data);

            // Assuming the backend returns { files: [ { analysis: ... } ] }
            const analysisData = data.files?.[0]?.analysis;
            if (onAnalysisComplete && analysisData) {
                onAnalysisComplete(analysisData);
            } else {
                setError("No analysis data received from server.");
            }

        } catch (err) {
            console.error(err);
            setError(err.message || 'An error occurred during upload.');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            <div
                className={`border-2 border-dashed rounded-3xl p-8 transition-all text-center ${isDragging
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-white/10 hover:border-white/30 bg-white/5'
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                        <Upload size={32} />
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-2">Upload Financial Data</h3>
                        <p className="text-gray-400 text-sm mb-4">
                            Drag & drop your CSV, Excel, or PDF here, or click to browse.
                        </p>
                    </div>

                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        className="hidden"
                        accept=".csv,.xlsx,.xls,.pdf"
                    />

                    {!file ? (
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 font-medium transition-colors"
                        >
                            Select File
                        </button>
                    ) : (
                        <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-lg">
                            <FileText size={20} className="text-blue-400" />
                            <span className="text-sm font-medium">{file.name}</span>
                            <button onClick={() => setFile(null)} className="text-gray-400 hover:text-white ml-2">×</button>
                        </div>
                    )}
                </div>
            </div>

            {error && (
                <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400">
                    <AlertCircle size={20} />
                    <span className="text-sm">{error}</span>
                </div>
            )}

            {file && !isUploading && (
                <button
                    onClick={handleUpload}
                    className="w-full mt-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                >
                    Analyze Financials
                </button>
            )}

            {isUploading && (
                <div className="mt-6 flex items-center justify-center gap-3 text-blue-400 animate-pulse">
                    <Loader2 size={24} className="animate-spin" />
                    <span className="font-medium">Analyzing data with AI...</span>
                </div>
            )}
        </div>
    );
};

export default FileUpload;
