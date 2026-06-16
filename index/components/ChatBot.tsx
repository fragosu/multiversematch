import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface ChatBotProps {
    language: Language;
}

// Componente auxiliar para o efeito de digitação
const Typewriter = ({ text, onUpdate, onComplete }: { text: string; onUpdate?: () => void; onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');
  const indexRef = useRef(0);

  useEffect(() => {
    // Reset ao montar ou mudar o texto base
    indexRef.current = 0;
    setDisplayedText('');
    
    const speed = 15; // Velocidade em ms (quanto menor, mais rápido)

    const intervalId = setInterval(() => {
      if (indexRef.current < text.length) {
        // Adiciona o próximo caractere
        const nextChar = text.charAt(indexRef.current);
        setDisplayedText((prev) => prev + nextChar);
        indexRef.current++;
        
        // Chama callback para scrollar
        if (onUpdate) onUpdate();
      } else {
        clearInterval(intervalId);
        if (onComplete) onComplete();
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [text]);

  return (
    <span>
      {displayedText}
      {indexRef.current < text.length && (
        <span className="inline-block w-1.5 h-4 ml-0.5 bg-blue-400 animate-pulse align-middle" />
      )}
    </span>
  );
};

const ChatBot: React.FC<ChatBotProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: t.aiWelcome,
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll inicial e quando novas mensagens chegam (para iniciar a posição)
  useEffect(() => {
    scrollToBottom();
  }, [messages.length, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await sendMessageToGemini(input, history);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || "Sinal perdido...",
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Erro de conexão.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white dark:bg-[#252836] rounded-3xl border-4 border-gray-200 dark:border-[#363a4d] overflow-hidden shadow-2xl animate-fadeIn transition-colors">
      <div className="bg-gray-100 dark:bg-[#1a1b26] p-4 border-b-4 border-gray-200 dark:border-[#363a4d] flex items-center gap-3">
        <div className="bg-purple-500 p-2 rounded-lg shadow-[0_3px_0_rgba(0,0,0,0.2)] text-white">
          🤖
        </div>
        <h3 className="font-black text-gray-800 dark:text-white text-lg tracking-wide">{t.aiTitle}</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-[#1a1b26]/50">
        {messages.map((msg, index) => {
          // Verifica se é a última mensagem E se é do modelo para aplicar a animação
          const isLastMessage = index === messages.length - 1;
          const shouldAnimate = msg.role === 'model' && isLastMessage && !isLoading;

          return (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-blue-500 text-white rounded-tr-none shadow-[0_4px_0_#1d4ed8] animate-popIn'
                    : 'bg-white dark:bg-[#363a4d] text-gray-800 dark:text-gray-200 rounded-tl-none shadow-[0_4px_0_rgba(0,0,0,0.1)] dark:shadow-[0_4px_0_#1f212e]'
                }`}
              >
                <p className="whitespace-pre-wrap font-medium leading-relaxed">
                  {shouldAnimate ? (
                    <Typewriter 
                      text={msg.text} 
                      onUpdate={scrollToBottom}
                    />
                  ) : (
                    msg.text
                  )}
                </p>
              </div>
            </div>
          );
        })}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-[#363a4d] p-4 rounded-2xl rounded-tl-none shadow-[0_4px_0_rgba(0,0,0,0.1)] dark:shadow-[0_4px_0_#1f212e] flex gap-2 items-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-75" />
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white dark:bg-[#252836] border-t-4 border-gray-200 dark:border-[#363a4d]">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={t.typeMessage}
            className="flex-1 bg-gray-100 dark:bg-[#1a1b26] text-gray-800 dark:text-white border-2 border-gray-200 dark:border-[#363a4d] rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors font-bold hover:border-gray-400 dark:hover:border-gray-500"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-green-500 hover:bg-green-400 disabled:opacity-50 text-white p-3 rounded-xl shadow-[0_4px_0_#15803d] block-btn transition-transform active:scale-95 hover:scale-105"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;