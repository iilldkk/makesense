import React from 'react';
import { UserProfile } from '../types';
import { MessageCircle, Users, Zap } from 'lucide-react';

interface MatchListProps {
  matches: UserProfile[];
  onSelect: (profile: UserProfile) => void;
  onRetry: () => void;
}

const MatchList: React.FC<MatchListProps> = ({ matches, onSelect, onRetry }) => {
  return (
    <div className="w-full max-w-md mx-auto fade-in pb-20 pt-10">
      <div className="flex justify-between items-end mb-8 px-2">
        <div>
            <h2 className="text-2xl font-light text-slate-800">Resonance</h2>
            <p className="text-slate-400 text-xs mt-1 tracking-wide uppercase">{matches.length} signals found nearby</p>
        </div>
        <button 
            onClick={onRetry}
            className="text-xs text-slate-400 hover:text-slate-600 font-medium transition-colors"
        >
            Rescan
        </button>
      </div>

      <div className="space-y-6">
        {matches.map((profile) => (
          <div
            key={profile.id}
            onClick={() => onSelect(profile)}
            className="group relative cursor-pointer"
          >
            <div className="absolute -inset-2 bg-white rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm -z-10"></div>
            
            <div className="pl-4 border-l-2 border-slate-100 group-hover:border-indigo-300 transition-colors duration-300 py-1">
                {/* Meta Header */}
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{profile.name}</span>
                    <span className="text-[10px] text-slate-300">• {profile.timestamp}</span>
                    {profile.type === 'CIRCLE' && (
                        <span className="bg-indigo-50 text-indigo-400 text-[9px] px-1.5 py-0.5 rounded ml-auto tracking-wider uppercase">Circle</span>
                    )}
                </div>

                {/* Content */}
                <p className="text-slate-700 text-lg font-light leading-snug group-hover:text-slate-900 transition-colors">
                    "{profile.moodText}"
                </p>

                {/* Footer / Action */}
                <div className="flex items-center justify-between mt-3">
                     <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        {profile.distance}km away
                     </span>
                     <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                         <span className="text-xs font-medium text-indigo-500 flex items-center gap-1">
                            Connect <MessageCircle size={12} />
                         </span>
                     </div>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchList;