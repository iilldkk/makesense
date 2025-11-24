import React from 'react';

const RadarScan: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center h-64 w-64 mx-auto my-12">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-4 h-4 bg-slate-800 rounded-full shadow-[0_0_15px_rgba(30,41,59,0.5)] z-10 animate-pulse"></div>
        <div className="radar-circle w-12 h-12"></div>
        <div className="radar-circle w-12 h-12" style={{ animationDelay: '0.8s' }}></div>
        <div className="radar-circle w-12 h-12" style={{ animationDelay: '1.6s' }}></div>
      </div>
      <div className="mt-48 text-center">
        <p className="text-slate-500 text-sm font-medium tracking-widest animate-pulse">SEEKING RESONANCE</p>
        <p className="text-slate-400 text-xs mt-2">Listening for echoes within 20km...</p>
      </div>
    </div>
  );
};

export default RadarScan;