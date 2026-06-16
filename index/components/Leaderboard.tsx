import React, { useEffect, useState } from 'react';
import { LeaderboardEntry, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface LeaderboardProps {
  language: Language;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ language }) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const loadLeaderboard = () => {
      let storedData = localStorage.getItem('mm_leaderboard');
      let data: LeaderboardEntry[] = storedData ? JSON.parse(storedData) : [];

      const sorted = data.sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }
        return a.timeFormatted.localeCompare(b.timeFormatted);
      });

      setEntries(sorted.slice(0, 100)); // Top 100
    };

    loadLeaderboard();
  }, []);

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-[#252836] p-4 rounded-3xl border-4 border-gray-200 dark:border-[#363a4d] shadow-2xl h-[75vh] flex flex-col animate-fadeIn transition-colors">
      <div className="text-center mb-6 mt-2">
        <h2 className="text-2xl font-black text-gray-800 dark:text-white uppercase tracking-wider flex items-center justify-center gap-2">
          <span className="text-3xl group-hover:scale-125 transition-transform">🏆</span> {t.leaderboardTitle}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="flex justify-between px-4 text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">
            <span className="w-10 text-center">{t.rank}</span>
            <span className="flex-1 text-left pl-2">{t.player}</span>
            <span className="w-20 text-right">{t.score}</span>
            <span className="w-24 text-right">{t.time}</span>
        </div>

        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400 dark:text-gray-500 opacity-60">
            <span className="text-6xl mb-4 grayscale">🏜️</span>
            <p className="font-bold text-lg text-center">Nenhum registro ainda.</p>
            <p className="text-sm">Seja o primeiro a conquistar o multiverso!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {entries.map((entry, index) => {
              let rankColor = "bg-gray-100 dark:bg-[#363a4d] text-gray-500 dark:text-gray-300";
              if (index === 0) rankColor = "bg-yellow-100 dark:bg-yellow-500 text-yellow-800 dark:text-yellow-900";
              if (index === 1) rankColor = "bg-gray-300 dark:bg-gray-400 text-gray-800 dark:text-gray-900";
              if (index === 2) rankColor = "bg-orange-100 dark:bg-orange-700 text-orange-800 dark:text-orange-200";

              return (
                <div 
                  key={index} 
                  className="flex items-center bg-gray-50 dark:bg-[#1a1b26] p-3 rounded-xl border border-gray-200 dark:border-[#363a4d] shadow-sm transform transition-all hover:scale-[1.02] hover:bg-white dark:hover:bg-[#252836] hover:border-gray-300 dark:hover:border-gray-600 cursor-default"
                >
                  <div className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg font-black ${rankColor} shadow-sm mr-3`}>
                    {index + 1}
                  </div>
                  
                  <div className="flex items-center flex-1 min-w-0">
                    <span className="text-xl mr-2">{entry.avatar}</span>
                    <span className="font-bold text-gray-800 dark:text-white truncate text-sm">{entry.username}</span>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                      <span className="font-black text-green-600 dark:text-green-400 text-sm w-20 text-right">{entry.score}</span>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                      <span className="font-mono font-bold text-gray-500 dark:text-gray-400 text-xs w-24 text-right">{entry.timeFormatted}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;