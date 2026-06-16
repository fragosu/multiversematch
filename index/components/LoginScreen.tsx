import React, { useState } from 'react';
import { User, UserRole, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, language, setLanguage }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const t = TRANSLATIONS[language];

  // Helper to get registered users from simulated DB
  const getRegisteredUsers = (): User[] => {
    const users = localStorage.getItem('mm_users_db');
    return users ? JSON.parse(users) : [];
  };

  const saveRegisteredUser = (user: User) => {
    const users = getRegisteredUsers();
    users.push(user);
    localStorage.setItem('mm_users_db', JSON.stringify(users));
  };

  const handleGuestLogin = () => {
    const guestUser: User = {
      id: `guest_${Date.now()}`,
      username: t.guestMode,
      role: UserRole.GUEST,
      avatarId: '👽',
      hasSeenTutorial: false,
      highScore: 0
    };
    onLogin(guestUser);
  };

  const triggerError = (msg: string) => {
    setError(msg);
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      triggerError(t.errorFill);
      return;
    }

    const registeredUsers = getRegisteredUsers();

    if (isLogin) {
      // LOGIN LOGIC
      const foundUser = registeredUsers.find(
        u => u.username === username && u.password === password
      );

      if (foundUser) {
        onLogin(foundUser);
      } else {
        triggerError(t.errorUserNotFound);
        setTimeout(() => {
          setIsLogin(false); // Switch to Register mode
          setError('');
        }, 1500);
      }

    } else {
      // REGISTRATION LOGIC
      const userExists = registeredUsers.some(u => u.username === username);
      
      if (userExists) {
        triggerError(t.errorUserExists);
        return;
      }

      const newUser: User = {
        id: `user_${Date.now()}`,
        username: username,
        role: UserRole.USER,
        avatarId: '👨‍🚀',
        hasSeenTutorial: false,
        highScore: 0,
        password: password
      };

      saveRegisteredUser(newUser);
      onLogin(newUser);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Static Decoration */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-xl shadow-[0_8px_0_rgba(0,0,0,0.2)] rotate-12 opacity-30 blur-sm"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-orange-500 rounded-xl shadow-[0_8px_0_rgba(0,0,0,0.2)] -rotate-12 opacity-30 blur-sm"></div>

      <div className="max-w-md w-full bg-white dark:bg-[#252836] border-4 border-gray-200 dark:border-[#363a4d] rounded-3xl shadow-2xl p-8 relative z-10 flex flex-col items-center animate-fadeIn transition-colors">
        
        {/* Language Switcher */}
        <div className="absolute top-4 right-4 flex gap-2">
          {['en', 'pt', 'es'].map((lang) => (
             <button 
                key={lang}
                onClick={() => setLanguage(lang as Language)} 
                className={`w-10 h-10 flex items-center justify-center rounded-lg text-xl transition-all block-btn shadow-[0_4px_0_rgba(0,0,0,0.2)] ${
                  language === lang 
                    ? 'bg-blue-500 shadow-[0_4px_0_#1d4ed8] -mt-1 mb-1 text-white' 
                    : 'bg-gray-100 dark:bg-[#363a4d] hover:bg-gray-200 dark:hover:bg-[#434860] opacity-80 hover:opacity-100'
                }`}
              >
                {lang === 'en' ? '🇺🇸' : lang === 'pt' ? '🇧🇷' : '🇪🇸'}
              </button>
          ))}
        </div>

        <div className="text-center mb-8 mt-4 group">
          <div className="inline-block bg-indigo-500 p-4 rounded-2xl shadow-[0_6px_0_rgba(0,0,0,0.2)] mb-4 rotate-3 transition-transform group-hover:rotate-6 group-hover:scale-110">
            <div className="text-5xl text-white">🌌</div>
          </div>
          <h1 className="text-4xl font-black text-gray-800 dark:text-white tracking-wide uppercase drop-shadow-md leading-tight">
            Multiverse<br/>Match
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-bold mt-2 text-sm uppercase tracking-widest">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 w-full">
          <div>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-50 dark:bg-[#1a1b26] border-2 border-gray-200 dark:border-[#363a4d] rounded-xl px-4 py-4 text-gray-800 dark:text-white font-bold placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors hover:border-gray-300 dark:hover:border-gray-500"
              placeholder={t.username}
            />
          </div>
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 dark:bg-[#1a1b26] border-2 border-gray-200 dark:border-[#363a4d] rounded-xl px-4 py-4 text-gray-800 dark:text-white font-bold placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors hover:border-gray-300 dark:hover:border-gray-500"
              placeholder={t.password}
            />
          </div>

          {error && (
            <div className={`text-red-500 dark:text-red-400 text-center font-bold bg-red-100 dark:bg-red-900/20 p-2 rounded-lg border border-red-200 dark:border-red-900/50 animate-popIn ${shake ? 'animate-bounce' : ''}`}>
              {error}
            </div>
          )}

          <button
            type="submit"
            className={`w-full font-black py-4 rounded-xl shadow-[0_6px_0_rgba(0,0,0,0.2)] block-btn text-lg uppercase tracking-wider text-white transition-all ${
              isLogin ? 'bg-blue-500 hover:bg-blue-400 shadow-blue-700' : 'bg-green-500 hover:bg-green-400 shadow-green-700'
            }`}
          >
            {isLogin ? t.playNow : t.register}
          </button>
        </form>

        <div className="mt-6 space-y-4 w-full">
          <button
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
            className="w-full text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white font-bold text-sm transition-colors uppercase tracking-wide hover:scale-105"
          >
            {isLogin ? t.createAccount : t.backLogin}
          </button>

          <div className="flex items-center gap-4">
             <div className="h-0.5 bg-gray-200 dark:bg-[#363a4d] flex-1"></div>
             <span className="text-gray-400 dark:text-[#565b75] font-black text-xs uppercase">{t.or}</span>
             <div className="h-0.5 bg-gray-200 dark:bg-[#363a4d] flex-1"></div>
          </div>

          <button
            onClick={handleGuestLogin}
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-white font-black py-4 rounded-xl shadow-[0_6px_0_rgba(0,0,0,0.2)] block-btn uppercase tracking-wider flex items-center justify-center gap-2 group"
          >
            <span>🚀</span> {t.guestMode}
          </button>
          <p className="text-center text-xs text-gray-400 font-bold opacity-70">
            Jogue sem criar conta
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;