import React, { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    GOOGLE_MAPS_FAILED?: boolean;
    google?: any;
  }
}

interface LocationInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  onPlaceSelected: (value: string) => void;
}

export const LocationInput: React.FC<LocationInputProps> = ({ 
  label, 
  error, 
  onPlaceSelected, 
  className = '', 
  value,
  onChange,
  ...props 
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const autoCompleteRef = useRef<any>(null);
  const [mapsError, setMapsError] = useState(false);

  useEffect(() => {
    // Check if Maps failed globally before we even start
    if (window.GOOGLE_MAPS_FAILED) {
      setMapsError(true);
      return;
    }

    // Listen for global auth failure event from index.html
    const handleAuthError = () => {
      setMapsError(true);
      // Clean up autocomplete if it exists to stop the popup
      if (window.google && window.google.maps && window.google.maps.event && autoCompleteRef.current) {
         window.google.maps.event.clearInstanceListeners(autoCompleteRef.current);
         // Try to remove the internal DOM elements if accessible, or just let it be
      }
    };

    window.addEventListener('google-maps-error', handleAuthError);

    // Function to initialize autocomplete
    const initAutocomplete = () => {
      if (!inputRef.current || !window.google || !window.google.maps || !window.google.maps.places) {
        return;
      }

      try {
        autoCompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
          types: ['geocode', 'establishment'],
          fields: ['formatted_address', 'name']
        });

        autoCompleteRef.current.addListener('place_changed', () => {
          const place = autoCompleteRef.current.getPlace();
          const selectedValue = place.formatted_address || place.name;
          
          if (selectedValue) {
            onPlaceSelected(selectedValue);
          }
        });
      } catch (e) {
        console.error("Failed to init autocomplete", e);
        setMapsError(true);
      }
    };

    // Retry initialization if script loads late
    const intervalId = setInterval(() => {
      if (window.google && window.google.maps && window.google.maps.places && !autoCompleteRef.current && !window.GOOGLE_MAPS_FAILED) {
        initAutocomplete();
        clearInterval(intervalId);
      }
    }, 500);

    // Cleanup
    return () => {
      window.removeEventListener('google-maps-error', handleAuthError);
      clearInterval(intervalId);
      if (window.google && window.google.maps && window.google.maps.event && autoCompleteRef.current) {
        window.google.maps.event.clearInstanceListeners(autoCompleteRef.current);
      }
    };
  }, [onPlaceSelected]);

  return (
    <div className="flex flex-col gap-1.5 w-full relative">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        ref={inputRef}
        value={value}
        onChange={onChange}
        className={`px-4 py-2.5 rounded-lg border bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-900 placeholder:text-slate-400 ${
          error ? 'border-red-300 focus:border-red-500' : 'border-slate-200'
        } ${className}`}
        autoComplete="off"
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
      {mapsError && !error && (
        <span className="text-[10px] text-orange-400">
          Maps autocomplete unavailable (Check API Key). You can still type manually.
        </span>
      )}
    </div>
  );
};