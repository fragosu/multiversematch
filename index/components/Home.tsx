import React from 'react';
import { GameMode, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface HomeProps {
  language: Language;
  onSelectMode: (mode: GameMode) => void;
  onOpenSettings: () => void;
}

const Home: React.FC<HomeProps> = ({ language, onSelectMode, onOpenSettings }) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fadeIn p-4">
      
      {/* Hero Logo */}
      <div className="text-center mb-10 group cursor-default">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-indigo-500 rounded-3xl shadow-[0_8px_0_#312e81] mb-6 rotate-3 transition-transform group-hover:rotate-12 group-hover:scale-110">
          <span className="text-6xl text-white">🌌</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-gray-800 dark:text-white uppercase tracking-wider drop-shadow-lg leading-tight transition-colors">
          Multiverse<br/>Match
        </h1>
      </div>

      <div className="w-full max-w-md space-y-4">
        <h2 className="text-center text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-sm mb-4">
            {t.selectMode}
        </h2>

        {/* Classic Mode Button */}
        <button
          onClick={() => onSelectMode('CLASSIC')}
          className="w-full bg-white dark:bg-[#252836] hover:bg-gray-50 dark:hover:bg-[#303446] border-4 border-gray-200 dark:border-[#363a4d] p-4 rounded-2xl flex items-center gap-4 transition-all block-btn group"
        >
          <div className="bg-blue-500 w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform text-white">
            🧩
          </div>
          <div className="text-left flex-1">
            <h3 className="font-black text-gray-800 dark:text-white text-lg">{t.modeClassic}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-bold">{t.modeClassicDesc}</p>
          </div>
          <div className="text-gray-400 dark:text-gray-500">
            ▶
          </div>
        </button>

        {/* Time Attack Mode Button */}
        <button
          onClick={() => onSelectMode('TIME_ATTACK')}
          className="w-full bg-white dark:bg-[#252836] hover:bg-gray-50 dark:hover:bg-[#303446] border-4 border-gray-200 dark:border-[#363a4d] p-4 rounded-2xl flex items-center gap-4 transition-all block-btn group"
        >
          <div className="bg-red-500 w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform text-white">
            ⏱️
          </div>
          <div className="text-left flex-1">
            <h3 className="font-black text-gray-800 dark:text-white text-lg">{t.modeTimeAttack}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-bold">{t.modeTimeAttackDesc}</p>
          </div>
          <div className="text-gray-400 dark:text-gray-500">
            ▶
          </div>
        </button>
        
        {/* Settings Button */}
        <div className="pt-6">
            <button
            onClick={onOpenSettings}
            className="w-full bg-gray-100 dark:bg-[#1a1b26] hover:bg-gray-200 dark:hover:bg-[#252836] text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white font-bold py-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-[#363a4d] hover:border-gray-400 dark:hover:border-gray-500 transition-all uppercase tracking-wider flex items-center justify-center gap-2"
            >
            <span>⚙️</span> {t.settings}
            </button>
        </div>
      </div>
    </div>
  );
};

export default Home;