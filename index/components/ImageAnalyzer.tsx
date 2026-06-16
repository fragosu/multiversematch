import React, { useState, useRef } from 'react';
import { analyzeImageWithGemini } from '../services/geminiService';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface ImageAnalyzerProps {
    language: Language;
}

const ImageAnalyzer: React.FC<ImageAnalyzerProps> = ({ language }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const t = TRANSLATIONS[language];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setSelectedImage(result);
        setAnalysis(null); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const base64Data = selectedImage.split(',')[1];
      const result = await analyzeImageWithGemini(base64Data);
      setAnalysis(result || "Could not analyze.");
    } catch (error) {
      setAnalysis("Error analyzing image.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-[#252836] rounded-3xl border-4 border-[#363a4d] shadow-[0_8px_0_rgba(0,0,0,0.2)]">
      <div className="text-center mb-8">
        <div className="inline-block bg-pink-500 p-4 rounded-2xl shadow-[0_4px_0_rgba(0,0,0,0.2)] mb-4 -rotate-3">
            <span className="text-3xl">📷</span>
        </div>
        <h2 className="text-3xl font-black text-white uppercase tracking-wide">
          {t.scannerTitle}
        </h2>
        <p className="text-gray-400 font-bold mt-2">
          {t.scannerDesc}
        </p>
      </div>

      <div className="space-y-6">
        <div 
          onClick={triggerFileInput}
          className={`border-4 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${
            selectedImage ? 'border-blue-500 bg-[#1a1b26]' : 'border-[#363a4d] hover:border-gray-500 hover:bg-[#303446]'
          }`}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            className="hidden"
          />
          
          {selectedImage ? (
            <img 
              src={selectedImage} 
              alt="Preview" 
              className="max-h-64 mx-auto rounded-xl shadow-lg object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-4 py-8">
              <span className="text-5xl opacity-50">📤</span>
              <span className="text-gray-400 font-bold">{t.tapUpload}</span>
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleAnalyze}
            disabled={!selectedImage || isAnalyzing}
            className={`px-8 py-4 rounded-xl font-black text-lg block-btn shadow-[0_6px_0_rgba(0,0,0,0.2)] transition-all ${
              !selectedImage || isAnalyzing
                ? 'bg-[#363a4d] text-gray-500 cursor-not-allowed shadow-none top-1'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
            }`}
          >
            {isAnalyzing ? t.scanning : t.analyze}
          </button>
        </div>

        {analysis && (
          <div className="bg-[#1a1b26] rounded-2xl p-6 border-2 border-[#363a4d] animate-fadeIn shadow-inner">
            <h3 className="text-xl font-black text-purple-400 mb-4 flex items-center gap-2">
              {t.result}
            </h3>
            <p className="text-gray-200 leading-relaxed whitespace-pre-wrap font-medium">
              {analysis}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageAnalyzer;
