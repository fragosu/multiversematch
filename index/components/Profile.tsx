import React, { useState } from 'react';
import { User, UserRole, Language } from '../types';
import { AVATAR_ICONS, TRANSLATIONS } from '../constants';

interface ProfileProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  language: Language;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser, language }) => {
  const [newUsername, setNewUsername] = useState(user.username);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatarId);
  const [message, setMessage] = useState('');

  const isGuest = user.role === UserRole.GUEST;
  const t = TRANSLATIONS[language];

  const handleSave = () => {
    if (!newUsername.trim()) {
      setMessage(t.errorFill);
      return;
    }
    
    if (isGuest && newUsername !== user.username) {
        setMessage(t.guestNoName);
        return;
    }
    
    const updatedUser = {
      ...user,
      username: newUsername,
      avatarId: selectedAvatar
    };
    
    onUpdateUser(updatedUser);
    setMessage(t.saved);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-[#252836] p-8 rounded-3xl border-4 border-gray-200 dark:border-[#363a4d] shadow-[0_8px_0_rgba(0,0,0,0.1)] dark:shadow-[0_8px_0_rgba(0,0,0,0.2)] animate-fadeIn">
      <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-6 flex items-center gap-3">
        <span className="bg-yellow-500 p-2 rounded-lg shadow-[0_3px_0_rgba(0,0,0,0.2)] text-xl text-white">👤</span> 
        {t.profileTitle}
      </h2>

      <div className="mb-8">
        <label className="block text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">
          {t.chooseAvatar}
        </label>
        <div className="grid grid-cols-4 gap-3">
          {AVATAR_ICONS.map((avatar: string) => (
            <button
              key={avatar}
              onClick={() => setSelectedAvatar(avatar)}
              className={`text-3xl p-3 rounded-xl transition-all block-btn hover:scale-110 ${
                selectedAvatar === avatar
                  ? 'bg-blue-500 shadow-[0_4px_0_#1d4ed8] ring-2 ring-white scale-110'
                  : 'bg-gray-100 dark:bg-[#1a1b26] hover:bg-gray-200 dark:hover:bg-[#303446] shadow-[0_4px_0_rgba(0,0,0,0.1)] dark:shadow-[0_4px_0_rgba(0,0,0,0.2)]'
              }`}
            >
              {avatar}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">
          {t.displayName}
        </label>
        <div className="relative">
            <input
            type="text"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
            disabled={isGuest}
            className={`w-full bg-gray-50 dark:bg-[#1a1b26] border-2 border-gray-200 dark:border-[#363a4d] rounded-xl py-3 px-4 text-gray-800 dark:text-white font-bold focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-[#1f212e] transition-all hover:border-gray-400 dark:hover:border-gray-500 ${
                isGuest ? 'opacity-50 cursor-not-allowed text-gray-500' : ''
            }`}
            />
            {isGuest && (
                <div className="absolute right-3 top-3 text-xl">🔒</div>
            )}
        </div>
        {isGuest && (
            <p className="text-yellow-600 dark:text-yellow-500 text-xs font-bold mt-2 flex items-center gap-1">
                <span>⚠️</span> {t.guestNoName}
            </p>
        )}
      </div>

      {message && (
        <div className={`mb-4 text-center text-sm font-bold p-2 rounded-lg animate-popIn ${message.includes('ucesso') || message.includes('successfully') || message.includes('exitosamente') ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400'}`}>
          {message}
        </div>
      )}

      <button
        onClick={handleSave}
        className="w-full bg-green-500 hover:bg-green-400 text-white font-black py-4 rounded-xl shadow-[0_6px_0_#15803d] block-btn text-lg tracking-wider"
      >
        {t.saveChanges}
      </button>
    </div>
  );
};

export default Profile;