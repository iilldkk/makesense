import React, { useState } from 'react';
import { Send, MapPin } from 'lucide-react';

interface MoodInputProps {
  onSubmit: (text: string) => void;
  isLocating: boolean;
}

const MoodInput: React.FC<MoodInputProps> = ({ onSubmit, isLocating }) => {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    setIsTyping(true);
    
    // Reset typing state after pause
    if (typingTimeout) clearTimeout(typingTimeout);
    const timeout = setTimeout(() => setIsTyping(false), 800);
    setTypingTimeout(timeout);
  };

  const handleSubmit = () => {
    if (text.trim().length > 0) {
      onSubmit(text);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto fade-in flex flex-col items-center justify-center min-h-[60vh]">
      
      {/* Dynamic Bubble Input */}
      <div 
        className={`relative w-full transition-all duration-500 ease-out ${
          isTyping ? 'scale-[1.02]' : 'scale-100'
        }`}
      >
        <div className={`absolute -inset-1 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-[2rem] blur opacity-75 transition duration-1000 group-hover:opacity-100 ${isTyping ? 'opacity-100 duration-200' : 'opacity-0'}`}></div>
        
        <div className={`relative bg-white rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 transition-all duration-500 ${isTyping ? 'shadow-[0_20px_40px_rgba(99,102,241,0.15)] border-indigo-100' : ''}`}>
            
            {/* Header / Location inside the bubble for compactness */}
            <div className="flex justify-between items-center mb-4 px-2">
                <span className="text-xs font-semibold text-slate-300 tracking-widest uppercase">
                    MakeSense
                </span>
                <div className="flex items-center gap-1 text-[10px] text-slate-400">
                    <MapPin size={10} className={isLocating ? 'animate-bounce' : ''} />
                    {isLocating ? 'Locating...' : '20km Radius'}
                </div>
            </div>

            <textarea
            className="w-full h-32 bg-transparent text-slate-700 text-xl font-light focus:outline-none resize-none placeholder:text-slate-300 placeholder:font-thin leading-relaxed text-center align-middle"
            placeholder="How does it feel right now?"
            value={text}
            onChange={handleChange}
            autoFocus
            spellCheck={false}
            />

            <div className={`flex justify-center transition-all duration-500 overflow-hidden ${text.trim().length > 0 ? 'h-12 opacity-100 mt-4' : 'h-0 opacity-0 mt-0'}`}>
                <button
                    onClick={handleSubmit}
                    className="bg-slate-800 text-white rounded-full px-8 py-2 text-sm font-medium hover:bg-slate-700 transition-colors shadow-lg flex items-center gap-2"
                >
                    Emit Signal <Send size={14} />
                </button>
            </div>
        </div>
      </div>

      {/* Subtle hint text below */}
      <div className={`mt-8 text-center transition-opacity duration-700 ${text.length > 0 ? 'opacity-0' : 'opacity-60'}`}>
         <p className="text-slate-400 text-sm font-light">
             Write a doubt, a wish, or a feeling. <br/>
             <span className="text-xs text-slate-300 mt-2 block">We connect you with resonance nearby.</span>
         </p>
      </div>

    </div>
  );
};

export default MoodInput;