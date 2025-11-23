import React from 'react';

export const LoadingSpinner = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-12 flex flex-col items-center justify-center animate-fade-in-up relative z-10">
      <div className="relative mb-6">
        {/* Outer spinning ring */}
        <div className="w-16 h-16 border-4 border-orange-100 border-t-orange-500 rounded-full animate-spin"></div>
        
        {/* Inner static sun icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="4" strokeWidth="2" />
            <path strokeLinecap="round" strokeWidth="2" d="M12 2v2m0 16v2m8-10h2M2 12h2m13.66 6.34-1.42-1.42M6.34 6.34 4.93 4.93m14.14 0-1.42 1.42M6.34 17.66 4.93 19.07" />
          </svg>
        </div>
      </div>
      <h3 className="text-lg font-semibold text-slate-800">Calculating Trip</h3>
      <p className="text-slate-500 text-sm mt-1">Analyzing route and sun position...</p>
    </div>
  );
};
