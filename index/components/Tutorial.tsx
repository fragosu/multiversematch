import React, { useState } from 'react';
import { TUTORIAL_STEPS } from '../constants';

interface TutorialProps {
  onComplete: () => void;
}

const Tutorial: React.FC<TutorialProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < TUTORIAL_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-[#252836] border-4 border-[#363a4d] p-8 rounded-3xl max-w-md w-full shadow-2xl animate-fadeIn m-4 relative">
        
        {/* Decorative Badge */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 font-black px-6 py-2 rounded-xl shadow-[0_4px_0_rgba(0,0,0,0.2)] rotate-2 border-2 border-yellow-200">
           TUTORIAL
        </div>

        <div className="mt-4 mb-6 text-center">
          <h2 className="text-2xl font-black text-white mb-2 uppercase">
            {TUTORIAL_STEPS[currentStep].title}
          </h2>
          <p className="text-gray-400 font-bold leading-relaxed">
            {TUTORIAL_STEPS[currentStep].content}
          </p>
        </div>

        <div className="flex justify-between items-center mt-8">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`px-4 py-2 rounded-xl font-bold transition-colors ${
              currentStep === 0
                ? 'text-gray-600 cursor-not-allowed'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            BACK
          </button>
          
          <div className="flex gap-2">
            {TUTORIAL_STEPS.map((_: any, idx: number) => (
              <div
                key={idx}
                className={`h-3 w-3 rounded-full transition-colors ${
                  idx === currentStep ? 'bg-blue-500' : 'bg-[#363a4d]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-400 text-white rounded-xl font-black shadow-[0_4px_0_#1d4ed8] block-btn"
          >
            {currentStep === TUTORIAL_STEPS.length - 1 ? 'START' : 'NEXT'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;