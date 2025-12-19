
import React, { useState } from 'react';
import { getTeaRecommendation } from '../services/geminiService';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mood, setMood] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;
    setLoading(true);
    const result = await getTeaRecommendation(mood);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-10 right-10 z-[60]">
      {isOpen && (
        <div className="bg-[#FFFDF5] shadow-2xl w-80 mb-6 overflow-hidden border border-stone-100 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-[#3D2B1F] p-6 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#E7B433] text-[#3D2B1F] flex items-center justify-center font-bold italic">S</div>
              <span className="font-bold text-[#E7B433] uppercase tracking-widest text-[10px]">Sommelier AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-[#E7B433] hover:rotate-90 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="p-8">
            {!response ? (
              <form onSubmit={handleRecommend}>
                <p className="text-sm text-stone-600 mb-6 italic leading-relaxed">Hôm nay bạn thấy thế nào? Hãy để tôi gợi ý một ly trà phù hợp nhất.</p>
                <input 
                  type="text" 
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  placeholder="Ví dụ: Cần sự tỉnh táo..."
                  className="w-full bg-transparent border-b border-stone-200 py-3 text-sm focus:outline-none focus:border-[#E7B433] mb-8 italic"
                />
                <button 
                  disabled={loading}
                  className="w-full bg-[#3D2B1F] text-[#E7B433] py-4 font-bold text-[10px] uppercase tracking-widest hover:bg-[#E7B433] hover:text-[#3D2B1F] transition-all disabled:opacity-50"
                >
                  {loading ? 'Đang chiêm nghiệm...' : 'Lấy Gợi Ý'}
                </button>
              </form>
            ) : (
              <div className="animate-in fade-in duration-700">
                <div className="text-lg text-[#3D2B1F] mb-8 italic leading-relaxed border-l-2 border-[#E7B433] pl-6 py-2">
                  "{response}"
                </div>
                <button 
                  onClick={() => {setResponse(null); setMood('');}}
                  className="text-[10px] font-bold text-stone-400 uppercase tracking-widest hover:text-[#3D2B1F] underline decoration-[#E7B433] underline-offset-4"
                >
                  Thử lại
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#3D2B1F] text-[#E7B433] p-5 shadow-2xl hover:scale-105 transition-all flex items-center gap-4"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        <span className="font-bold text-[11px] uppercase tracking-widest pr-2 hidden md:inline">Gợi ý từ AI</span>
      </button>
    </div>
  );
};

export default ChatBot;
