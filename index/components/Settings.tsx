import React from 'react';
import { Language, Theme } from '../types';
import { TRANSLATIONS } from '../constants';

interface SettingsProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ language, setLanguage, theme, setTheme, onBack }) => {
  const t = TRANSLATIONS[language];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'pt', label: 'Português', flag: '🇧🇷' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'es', label: 'Español', flag: '🇪🇸' }
  ];

  return (
    <div className="max-w-md mx-auto p-4 animate-fadeIn">
      <div className="bg-white dark:bg-[#252836] border-4 border-gray-200 dark:border-[#363a4d] rounded-3xl p-6 shadow-2xl transition-colors">
        <div className="flex items-center mb-8 border-b-2 border-gray-100 dark:border-[#363a4d] pb-4">
          <button 
            onClick={onBack}
            className="bg-gray-100 dark:bg-[#1a1b26] p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-[#303446] transition-colors text-2xl"
          >
            ⬅️
          </button>
          <h2 className="text-2xl font-black text-gray-800 dark:text-white uppercase tracking-wide flex-1 text-center pr-10">
            {t.settings}
          </h2>
        </div>

        <div className="space-y-8">
          {/* Theme Section */}
          <div>
            <label className="block text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">
              {t.theme}
            </label>
            <div className="grid grid-cols-2 gap-3">
                <button
                    onClick={() => setTheme('light')}
                    className={`p-3 rounded-xl border-2 font-bold flex flex-col items-center gap-2 transition-all block-btn ${
                        theme === 'light' 
                        ? 'bg-yellow-100 border-yellow-400 text-yellow-900 shadow-[0_4px_0_#eab308]' 
                        : 'bg-gray-50 dark:bg-[#1a1b26] border-gray-200 dark:border-[#363a4d] text-gray-500 dark:text-gray-400'
                    }`}
                >
                    <span className="text-2xl">☀️</span>
                    <span>{t.light}</span>
                </button>
                <button
                    onClick={() => setTheme('dark')}
                    className={`p-3 rounded-xl border-2 font-bold flex flex-col items-center gap-2 transition-all block-btn ${
                        theme === 'dark' 
                        ? 'bg-indigo-900 border-indigo-500 text-white shadow-[0_4px_0_#6366f1]' 
                        : 'bg-gray-50 dark:bg-[#1a1b26] border-gray-200 dark:border-[#363a4d] text-gray-500 dark:text-gray-400'
                    }`}
                >
                    <span className="text-2xl">🌑</span>
                    <span>{t.dark}</span>
                </button>
            </div>
          </div>

          {/* Language Section */}
          <div>
            <label className="block text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">
              {t.language}
            </label>
            <div className="space-y-3">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`w-full p-4 rounded-xl border-2 font-bold flex items-center justify-between transition-all block-btn ${
                    language === lang.code
                      ? 'bg-blue-500 border-blue-400 text-white shadow-[0_4px_0_#1d4ed8]'
                      : 'bg-gray-50 dark:bg-[#1a1b26] border-gray-200 dark:border-[#363a4d] text-gray-400 hover:border-gray-400 hover:text-gray-600 dark:hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-2xl">{lang.flag}</span>
                    <span className={language !== lang.code ? "text-gray-600 dark:text-gray-400" : ""}>{lang.label}</span>
                  </span>
                  {language === lang.code && <span>✓</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;