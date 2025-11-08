
import React, { useState, useCallback } from 'react';
import { fileToBase64 } from '../utils/fileUtils';
import { analyzeTokenImage } from '../services/geminiService';
import Spinner from './Spinner';
import { UploadIcon } from './icons';

const TokenAnalyzer: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAnalysis('');
      setError('');
    }
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError('');
    setAnalysis('');

    try {
      const base64Image = await fileToBase64(imageFile);
      const result = await analyzeTokenImage(base64Image);
      setAnalysis(result);
    } catch (err) {
      setError('An error occurred during analysis. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  const renderAnalysis = () => {
    if (!analysis) return null;
  
    const lines = analysis.split('\n').map((line, index) => {
        if (line.startsWith('Bullish Outlook')) return <strong key={index} className="text-green-400">{line}</strong>;
        if (line.startsWith('Bearish Outlook')) return <strong key={index} className="text-red-400">{line}</strong>;
        if (line.startsWith('Neutral/Consolidating')) return <strong key={index} className="text-yellow-400">{line}</strong>;
        return <span key={index}>{line}</span>;
    });

    return (
        <div className="prose prose-invert max-w-none text-dark-text-secondary space-y-2">
            {lines.map((line, index) => <p key={index}>{line}</p>)}
        </div>
    );
  };


  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-dark-text-primary">DexScreener Chart Analysis</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
            <label htmlFor="file-upload" className="cursor-pointer block w-full p-6 border-2 border-dashed border-dark-card rounded-lg text-center hover:border-brand-primary transition-colors">
                <div className="flex flex-col items-center justify-center">
                    <UploadIcon />
                    <span className="mt-2 block text-sm font-medium text-dark-text-secondary">{imageFile ? imageFile.name : 'Upload a chart image'}</span>
                </div>
                <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
            </label>

            {previewUrl && (
                <div className="mt-4">
                    <img src={previewUrl} alt="Chart preview" className="rounded-lg max-h-64 mx-auto shadow-lg" />
                </div>
            )}
            
            <button
                onClick={handleAnalyzeClick}
                disabled={!imageFile || isLoading}
                className="w-full flex justify-center items-center gap-2 bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-secondary disabled:bg-gray-500 transition-colors"
            >
                {isLoading ? <><Spinner /> Analyzing...</> : 'Analyze Chart'}
            </button>
        </div>

        <div className="bg-dark-card p-4 rounded-lg min-h-[200px]">
            <h3 className="font-semibold mb-2 text-dark-text-primary">Analysis Result:</h3>
            {isLoading && <div className="flex justify-center items-center h-full"><Spinner /></div>}
            {error && <p className="text-red-500">{error}</p>}
            {analysis && (
              <div className="text-dark-text-secondary whitespace-pre-wrap">{renderAnalysis()}</div>
            )}
        </div>
      </div>
    </div>
  );
};

export default TokenAnalyzer;
