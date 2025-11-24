import React, { useState, useEffect } from 'react';
import { AppState, UserProfile, Coordinates } from './types';
import MoodInput from './components/MoodInput';
import RadarScan from './components/RadarScan';
import MatchList from './components/MatchList';
import ChatInterface from './components/ChatInterface';
import { findMatches } from './services/geminiService';
import { Compass, HelpCircle } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [userMood, setUserMood] = useState<string>('');
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [matches, setMatches] = useState<UserProfile[]>([]);
  const [selectedPartner, setSelectedPartner] = useState<UserProfile | null>(null);
  const [isLocating, setIsLocating] = useState(true);

  // Initialize Location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location", error);
          // Default fallback (San Francisco) if denied, to let the app function
          setLocation({ latitude: 37.7749, longitude: -122.4194 });
          setIsLocating(false);
        }
      );
    } else {
      setIsLocating(false);
    }
  }, []);

  const handleMoodSubmit = async (text: string) => {
    setUserMood(text);
    setAppState(AppState.SCANNING);

    // Simulate Scanning + API Call
    if (location) {
        const foundMatches = await findMatches(text, { lat: location.latitude, lng: location.longitude });
        // Add artificial delay for the radar animation effect
        setTimeout(() => {
            setMatches(foundMatches);
            setAppState(AppState.RESULTS);
        }, 3000);
    }
  };

  const handleSelectPartner = (partner: UserProfile) => {
    setSelectedPartner(partner);
    setAppState(AppState.CHAT);
  };

  const handleBackToResults = () => {
    setSelectedPartner(null);
    setAppState(AppState.RESULTS);
  };

  const handleReset = () => {
    setUserMood('');
    setMatches([]);
    setAppState(AppState.INPUT);
  };

  // Render Logic
  const renderContent = () => {
    switch (appState) {
      case AppState.INPUT:
        return <MoodInput onSubmit={handleMoodSubmit} isLocating={isLocating} />;
      case AppState.SCANNING:
        return <RadarScan />;
      case AppState.RESULTS:
        return (
          <MatchList 
            matches={matches} 
            onSelect={handleSelectPartner} 
            onRetry={handleReset}
          />
        );
      case AppState.CHAT:
        if (selectedPartner) {
          return <ChatInterface partner={selectedPartner} onBack={handleBackToResults} />;
        }
        return null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100 rounded-full blur-[100px] opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-[100px] opacity-50 pointer-events-none"></div>

      {/* Main Container */}
      <main className="w-full max-w-md h-screen flex flex-col relative z-10">
        
        {/* Top Bar */}
        <header className="p-6 flex justify-between items-center">
            <div className="flex items-center gap-2" onClick={handleReset}>
                <div className="bg-slate-800 p-1.5 rounded-lg text-white">
                    <HelpCircle size={18} />
                </div>
                <div className="flex flex-col">
                  <h1 className="text-xl font-semibold tracking-tight text-slate-800 cursor-pointer leading-none">MakeSense</h1>
                  <span className="text-[10px] text-slate-400 font-medium tracking-wider">一个问题</span>
                </div>
            </div>
            {appState !== AppState.INPUT && (
               <div className="text-xs font-medium text-slate-400 bg-white px-2 py-1 rounded-md shadow-sm border border-slate-100 max-w-[150px] truncate">
                  {userMood}
               </div>
            )}
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 px-6 pb-6 flex flex-col justify-center">
           {renderContent()}
        </div>

      </main>
    </div>
  );
};

export default App;