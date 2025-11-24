import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, Message } from '../types';
import { ArrowLeft, Send, MoreHorizontal } from 'lucide-react';
import { generateChatReply } from '../services/geminiService';

interface ChatInterfaceProps {
  partner: UserProfile;
  onBack: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ partner, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial greeting
  useEffect(() => {
    const initialMsg: Message = {
      id: 'init-1',
      senderId: 'them',
      text: `I connected with your thought on "${partner.moodText.substring(0, 20)}..."`,
      timestamp: new Date()
    };
    setMessages([initialMsg]);
  }, [partner]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    const history = messages.concat(userMsg).map(m => ({
        role: m.senderId === 'me' ? 'user' : 'model',
        text: m.text
    }));

    try {
      const replyText = await generateChatReply(history, partner);
      const replyMsg: Message = {
        id: (Date.now() + 1).toString(),
        senderId: 'them',
        text: replyText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, replyMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative fade-in">
      {/* Clean Minimal Header */}
      <div className="p-6 flex items-center justify-between z-10 sticky top-0 bg-white/90 backdrop-blur-sm">
        <button onClick={onBack} className="text-slate-400 hover:text-slate-800 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div className="flex flex-col items-center">
            <span className="text-sm font-medium text-slate-800 uppercase tracking-widest">{partner.name}</span>
            <span className="text-[10px] text-slate-400">{partner.distance}km • Active</span>
        </div>
        <button className="text-slate-300 hover:text-slate-500">
            <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 space-y-8 no-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.senderId === 'me' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] text-lg font-light leading-relaxed ${
                msg.senderId === 'me'
                  ? 'text-slate-800 text-right'
                  : 'text-slate-600 text-left'
              }`}
            >
              {msg.text}
            </div>
            <span className="text-[10px] text-slate-300 mt-1">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
             <span className="text-sm text-slate-300 italic animate-pulse">typing...</span>
          </div>
        )}
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Minimal Input */}
      <div className="p-6 bg-white">
        <div className="flex gap-4 items-center border-t border-slate-100 pt-4">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Write a message..."
            className="flex-1 bg-transparent text-base font-light focus:outline-none text-slate-700 placeholder:text-slate-300"
            autoFocus
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="text-slate-800 disabled:text-slate-200 transition-colors"
          >
            <Send size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;