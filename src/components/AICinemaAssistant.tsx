import React, { useState } from 'react';
import { Sparkles, MessageSquare, Send, X, Bot, Film } from 'lucide-react';
import { City } from '../types';

interface AICinemaAssistantProps {
  city: City;
}

export const AICinemaAssistant: React.FC<AICinemaAssistantProps> = ({ city }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: `Hello! I'm your CineVerse AI Assistant. Looking for movie suggestions or showtime advice in ${city.name}? Ask me anything!`
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    const userText = prompt.trim();
    setPrompt('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: userText,
          city: city.name,
          preferredLanguage: city.defaultLanguage
        })
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: data.aiResponse || 'Enjoy your show at CineVerse!' }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `🎬 **Jana Nayagan** starring Thalapathy Vijay and **Spider-Man: Brand New Day** are top choices at SPI Sathyam Cinemas in ${city.name}!`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#E50914] to-amber-500 hover:from-red-600 hover:to-amber-600 text-white font-bold text-xs shadow-2xl shadow-[#E50914]/40 hover:scale-105 transition duration-300"
        >
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
          <span>CineVerse AI Guide</span>
        </button>
      ) : (
        <div className="w-80 sm:w-96 bg-[#1E1E2F] border border-slate-700/80 rounded-3xl shadow-2xl shadow-black overflow-hidden flex flex-col h-[420px] text-slate-100 animate-in fade-in slide-in-from-bottom-5">
          
          {/* Header */}
          <div className="p-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-[#E50914] text-white flex items-center justify-center font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-white">CineVerse AI Companion</h3>
                <span className="text-[9px] text-emerald-400 font-semibold">Gemini AI Active</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-line leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#E50914] text-white font-medium rounded-br-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl text-slate-400 text-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
                  <span>Consulting CineVerse AI...</span>
                </div>
              </div>
            )}
          </div>

          {/* Prompt Form */}
          <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Ask AI about ${city.name} shows...`}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#E50914]"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="p-2.5 rounded-xl bg-[#E50914] hover:bg-red-600 text-white transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
};
