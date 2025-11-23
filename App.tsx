
import React, { useState } from 'react';
import { Input } from './components/Input';
import { Button } from './components/Button';
import { LoadingSpinner } from './components/LoadingSpinner';
import { getSeatRecommendation } from './services/gemini';
import { AppStatus, RecommendationResult } from './types';

// Icons
const BusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 6v6"/>
    <path d="M15 6v6"/>
    <path d="M2 12h19.6"/>
    <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/>
    <circle cx="7" cy="18" r="2"/>
    <path d="M9 18h5"/>
    <circle cx="16" cy="18" r="2"/>
  </svg>
);

const SunIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2"/>
    <path d="M12 20v2"/>
    <path d="m4.93 4.93 1.41 1.41"/>
    <path d="m17.66 17.66 1.41 1.41"/>
    <path d="M2 12h2"/>
    <path d="M20 12h2"/>
    <path d="m6.34 17.66-1.41 1.41"/>
    <path d="m19.07 4.93-1.41 1.41"/>
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18"/>
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
  </svg>
);

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 16v-4"/>
    <path d="M12 8h.01"/>
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"/>
    <path d="m6 6 12 12"/>
  </svg>
);

const InfoModal = ({ onClose }: { onClose: () => void }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative animate-scale-up">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <BusIcon /> 
          How it Works
        </h2>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1">
          <CloseIcon />
        </button>
      </div>
      <div className="p-6 space-y-6">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold shrink-0">1</div>
            <div>
              <h3 className="font-semibold text-slate-800">Enter Details</h3>
              <p className="text-sm text-slate-500 mt-1">Input your start and end landmarks along with your travel date and time.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold shrink-0">2</div>
            <div>
              <h3 className="font-semibold text-slate-800">AI Calculation</h3>
              <p className="text-sm text-slate-500 mt-1">Our system analyzes the route direction and the sun's position for that specific time.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold shrink-0">3</div>
            <div>
              <h3 className="font-semibold text-slate-800">Get Recommendation</h3>
              <p className="text-sm text-slate-500 mt-1">We tell you whether to sit on the <strong>Left</strong> or <strong>Right</strong> side to stay in the shade.</p>
            </div>
          </div>
        </div>
        
        <div className="bg-sky-50 p-4 rounded-xl text-sm text-sky-800 border border-sky-100">
          <p className="flex items-start gap-2">
             <InfoIcon />
             <span>Tip: Use specific landmarks (e.g., "Central Bus Station") for better accuracy than generic city names.</span>
          </p>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  </div>
);

export default function App() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  // Default to today
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  // Default to current time
  const [time, setTime] = useState(new Date().toTimeString().slice(0, 5));
  
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  const handleCalculate = async () => {
    if (!from || !to || !date || !time) return;
    
    setStatus(AppStatus.CALCULATING);
    setResult(null);
    setErrorMsg(null);
    
    try {
      const data = await getSeatRecommendation(from, to, date, time);
      setResult(data);
      setStatus(AppStatus.SUCCESS);
    } catch (e: any) {
      console.error(e);
      setErrorMsg(e.message || "Something went wrong.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleClear = () => {
    setFrom('');
    setTo('');
    setDate(new Date().toISOString().split('T')[0]);
    setTime(new Date().toTimeString().slice(0, 5));
    setResult(null);
    setStatus(AppStatus.IDLE);
    setErrorMsg(null);
  };

  const isFormValid = from.length > 0 && to.length > 0 && date.length > 0 && time.length > 0;
  const hasContent = from.length > 0 || to.length > 0 || result !== null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-sky-50 to-slate-50 flex flex-col items-center p-4 md:p-8">
      
      {/* Info Button absolute positioned */}
      <button 
        onClick={() => setShowInfo(true)}
        className="absolute top-4 right-4 md:top-8 md:right-8 p-2 text-slate-400 hover:text-orange-500 hover:bg-white rounded-full transition-all shadow-sm hover:shadow-md"
        title="How it works"
      >
        <InfoIcon />
      </button>

      {showInfo && <InfoModal onClose={() => setShowInfo(false)} />}
      
      {/* Header */}
      <header className="mb-8 text-center mt-8 md:mt-0 flex flex-col items-center">
        <div className="flex items-center justify-center gap-4 mb-2">
          <div className="inline-flex items-center justify-center p-3 bg-orange-500 rounded-2xl shadow-lg shadow-orange-500/30 text-white">
            <BusIcon />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">FindYourShade</h1>
        </div>
        <p className="text-slate-500">Sit on the shady side. Travel smarter.</p>
      </header>

      <div className="w-full max-w-lg space-y-6">
        
        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-visible relative z-20">
          <div className="p-6 space-y-5">
            
            {/* Card Header with Clear Button */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-50">
              <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Trip Details</h2>
              <button 
                onClick={handleClear}
                disabled={!hasContent}
                className="text-xs font-medium text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1.5 px-2 py-1 rounded hover:bg-slate-50 disabled:opacity-30 disabled:hover:text-slate-400 disabled:cursor-not-allowed"
                title="Reset all fields"
              >
                <TrashIcon />
                Clear
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input 
                label="From" 
                placeholder="Landmark"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                tooltip="Enter a specific landmark (e.g. 'Majestic bus stand') rather than just a city."
              />
              <Input 
                label="To" 
                placeholder="Landmark"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                tooltip="Enter a specific destination landmark."
              />
            </div>
            
            <div className="grid grid-cols-2 gap-5">
              <Input 
                label="Date" 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <Input 
                label="Time" 
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>

            <Button 
              className="w-full bg-orange-500 hover:bg-orange-600 shadow-orange-500/25" 
              onClick={handleCalculate}
              disabled={!isFormValid || status === AppStatus.CALCULATING}
              isLoading={status === AppStatus.CALCULATING}
            >
              Find Best Side
            </Button>
          </div>
        </div>

        {/* Loading State */}
        {status === AppStatus.CALCULATING && (
          <LoadingSpinner />
        )}

        {/* Result Card */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 animate-fade-in-up relative z-10">
            
            <div className="text-center mb-6">
              <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase mb-2">Recommendation</p>
              
              <div className="flex items-center justify-center gap-4 mb-2">
                {result.side === 'LEFT' ? (
                  <>
                    <div className="text-4xl font-black text-emerald-600">LEFT SIDE</div>
                    <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full font-medium">SHADE</span>
                  </>
                ) : result.side === 'RIGHT' ? (
                  <>
                    <div className="text-4xl font-black text-emerald-600">RIGHT SIDE</div>
                    <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full font-medium">SHADE</span>
                  </>
                ) : (
                  <div className="text-3xl font-bold text-slate-700">ANY SIDE</div>
                )}
              </div>
            </div>

            {/* Visual Bus Representation */}
            <div className="relative h-48 bg-slate-100 rounded-xl border border-slate-200 mb-6 flex items-center justify-center overflow-hidden">
              {/* Road markings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-full border-l-2 border-dashed border-slate-300 opacity-50"></div>
                <div className="w-2 h-full border-l-2 border-dashed border-slate-300 opacity-50 ml-12"></div>
                <div className="w-2 h-full border-l-2 border-dashed border-slate-300 opacity-50 -ml-12"></div>
              </div>

              {/* Bus */}
              <div className="relative z-10 w-24 h-40 bg-slate-800 rounded-lg shadow-2xl flex flex-col items-center py-2">
                {/* Windshield */}
                <div className="w-20 h-8 bg-sky-200/30 rounded-sm mb-2 backdrop-blur-sm border border-white/10"></div>
                {/* Roof */}
                <div className="text-slate-500 text-[10px] font-bold tracking-widest mb-8 opacity-50">FRONT</div>
                
                {/* Seats Visual */}
                <div className="flex w-full px-2 justify-between">
                   <div className={`w-3 h-8 rounded-sm ${result.side === 'LEFT' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-slate-600'}`}></div>
                   <div className={`w-3 h-8 rounded-sm ${result.side === 'RIGHT' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-slate-600'}`}></div>
                </div>
              </div>

              {/* Sun Position */}
              <div className={`absolute top-8 ${result.side === 'LEFT' ? 'right-8' : 'left-8'} transition-all duration-1000`}>
                <SunIcon className="text-orange-500 w-12 h-12 animate-pulse-slow drop-shadow-[0_0_15px_rgba(249,115,22,0.6)]" />
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600 leading-relaxed border border-slate-100">
              <p>{result.explanation}</p>
            </div>

            {/* Sources */}
            {result.sources.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-400 mb-2">Sources</p>
                <div className="flex flex-wrap gap-2">
                  {result.sources.map((source, idx) => (
                    <a 
                      key={idx}
                      href={source.uri}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded transition-colors"
                    >
                      <MapPinIcon />
                      {source.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {status === AppStatus.ERROR && (
          <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-center text-sm">
            {errorMsg || "Something went wrong. Please check the city names and try again."}
          </div>
        )}

      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
        .animate-pulse-slow {
          animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up {
          animation: scaleUp 0.2s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
