import React, { useState, useEffect } from 'react';
import { User, UserRole, AppView, Language, GameMode, Theme } from './types';
import LoginScreen from './components/LoginScreen';
import Game from './components/Game';
import Profile from './components/Profile';
import Tutorial from './components/Tutorial';
import ChatBot from './components/ChatBot';
import Leaderboard from './components/Leaderboard';
import Home from './components/Home';
import Settings from './components/Settings';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOGIN);
  const [showTutorial, setShowTutorial] = useState(false);
  const [language, setLanguage] = useState<Language>('pt');
  const [gameMode, setGameMode] = useState<GameMode>('CLASSIC');
  const [theme, setTheme] = useState<Theme>('dark');

  // Load Saved State
  useEffect(() => {
    const savedUser = localStorage.getItem('mm_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user.role === UserRole.USER) {
        setCurrentUser(user);
        setCurrentView(AppView.HOME);
      } else {
        localStorage.removeItem('mm_user');
      }
    }

    const savedTheme = localStorage.getItem('mm_theme') as Theme;
    if (savedTheme) {
        setTheme(savedTheme);
    }
  }, []);

  // Theme Application Logic
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('mm_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === UserRole.USER) {
        localStorage.setItem('mm_user', JSON.stringify(currentUser));
      }
      
      if (!currentUser.hasSeenTutorial && currentUser.role === UserRole.USER) {
        setShowTutorial(true);
      }
    }
  }, [currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentView(AppView.HOME);
    if (!user.hasSeenTutorial) {
      setShowTutorial(true);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView(AppView.LOGIN);
    localStorage.removeItem('mm_user');
  };

  const completeTutorial = () => {
    setShowTutorial(false);
    if (currentUser) {
      setCurrentUser({ ...currentUser, hasSeenTutorial: true });
    }
  };

  const updateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
  };

  const handleGameFinish = () => {
    setCurrentView(AppView.LEADERBOARD);
  };

  const handleSelectMode = (mode: GameMode) => {
    setGameMode(mode);
    setCurrentView(AppView.GAME);
  };

  const t = TRANSLATIONS[language];

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} language={language} setLanguage={setLanguage} />;
  }

  return (
    <div className="min-h-screen pb-24 md:pb-0 transition-colors duration-300">
      
      {showTutorial && <Tutorial onComplete={completeTutorial} />}

      {/* Top Bar */}
      <nav className="sticky top-0 z-40 w-full bg-white dark:bg-[#252836] border-b-4 border-gray-200 dark:border-[#1a1b26] px-4 py-3 shadow-lg transition-colors">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div 
              className="flex items-center gap-3 group cursor-pointer"
              onClick={() => setCurrentView(AppView.HOME)}
            >
              <div className="bg-indigo-500 w-10 h-10 rounded-lg shadow-[0_4px_0_rgba(0,0,0,0.2)] flex items-center justify-center text-xl transition-transform group-hover:scale-110 group-hover:rotate-12 text-white">
                🌌
              </div>
              <span className="font-black text-xl text-gray-800 dark:text-white tracking-wide hidden sm:block group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                MULTIVERSE
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <div 
                className="flex items-center gap-2 bg-gray-100 dark:bg-[#1a1b26] px-4 py-2 rounded-xl cursor-pointer hover:bg-gray-200 dark:hover:bg-[#303446] transition-all hover:scale-105 border border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                onClick={() => setCurrentView(AppView.PROFILE)}
              >
                <span className="text-2xl">{currentUser.avatarId}</span>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-200 hidden sm:block">{currentUser.username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-400 p-2 rounded-lg text-white shadow-[0_3px_0_rgba(153,27,27,0.5)] block-btn"
                title="Log out"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              </button>
            </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div key={currentView} className="animate-fadeIn">
            {currentView === AppView.HOME && (
                <Home 
                    language={language} 
                    onSelectMode={handleSelectMode} 
                    onOpenSettings={() => setCurrentView(AppView.SETTINGS)} 
                />
            )}
            
            {currentView === AppView.GAME && (
                <Game 
                    language={language} 
                    onGameFinish={handleGameFinish} 
                    user={currentUser} 
                    mode={gameMode}
                    onRestart={() => setCurrentView(AppView.GAME)}
                />
            )}

            {currentView === AppView.SETTINGS && (
                <Settings 
                    language={language} 
                    setLanguage={setLanguage} 
                    theme={theme}
                    setTheme={setTheme}
                    onBack={() => setCurrentView(AppView.HOME)} 
                />
            )}

            {currentView === AppView.LEADERBOARD && <Leaderboard language={language} />}
            {currentView === AppView.PROFILE && <Profile user={currentUser} onUpdateUser={updateUser} language={language} />}
            {currentView === AppView.CHAT && <ChatBot language={language} />}
        </div>
      </main>

       {/* Bottom Mobile Tab Bar */}
       <div className="md:hidden fixed bottom-4 left-4 right-4 bg-white dark:bg-[#252836] rounded-2xl p-2 flex justify-between border-4 border-gray-200 dark:border-[#363a4d] shadow-2xl z-50 transition-colors">
            {[
              { id: AppView.HOME, icon: '🎮', label: t.menuPlay },
              { id: AppView.LEADERBOARD, icon: '🏆', label: t.menuRank },
              { id: AppView.CHAT, icon: '💬', label: t.menuChat },
              { id: AppView.PROFILE, icon: '👤', label: t.menuMe }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setCurrentView(tab.id)} 
                className={`flex-1 flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 hover:bg-gray-100 dark:hover:bg-[#303446] active:scale-95 ${
                  currentView === tab.id || (tab.id === AppView.HOME && currentView === AppView.GAME)
                  ? 'bg-blue-500 text-white shadow-[0_4px_0_#1d4ed8] -mt-4 mb-4' 
                  : 'text-gray-400 dark:text-gray-400'
                }`}
              >
                <span className="text-2xl">{tab.icon}</span>
              </button>
            ))}
        </div>

        {/* Desktop Sidebar */}
        <div className="hidden md:flex justify-center gap-4 mt-8">
             {[
              { id: AppView.HOME, icon: '🎮', label: t.navGame },
              { id: AppView.LEADERBOARD, icon: '🏆', label: t.navLeaderboard },
              { id: AppView.CHAT, icon: '💬', label: t.navChat },
              { id: AppView.PROFILE, icon: '👤', label: t.navProfile }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all block-btn ${
                   currentView === tab.id || (tab.id === AppView.HOME && currentView === AppView.GAME)
                   ? 'bg-blue-500 text-white shadow-[0_4px_0_#1d4ed8]' 
                   : 'bg-white dark:bg-[#252836] text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#303446] shadow-[0_4px_0_rgba(0,0,0,0.1)]'
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
        </div>
    </div>
  );
};

export default App;