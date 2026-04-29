import { useState, useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import api from '../../services/api';

// Cache cities so we only fetch once
let citiesCache = null;

async function fetchCities() {
  if (citiesCache) return citiesCache;
  try {
    const { data } = await api.get('/routes');
    const citySet = new Set();
    data.forEach(route => {
      if (route.source_city) citySet.add(route.source_city);
      if (route.destination_city) citySet.add(route.destination_city);
    });
    citiesCache = [...citySet].sort();
    return citiesCache;
  } catch {
    return [];
  }
}

/**
 * CityAutocomplete — A premium autocomplete input for city selection.
 * Fetches cities from routes and shows a filtered dropdown as the user types.
 */
export default function CityAutocomplete({ 
  label, 
  placeholder = 'City name', 
  value, 
  onChange, 
  required = false,
  className = '' 
}) {
  const [cities, setCities] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    fetchCities().then(setCities);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    onChange(val);
    if (val.trim().length > 0) {
      const matches = cities.filter(city =>
        city.toLowerCase().includes(val.toLowerCase())
      );
      setFiltered(matches);
      setIsOpen(matches.length > 0);
      setHighlightIdx(-1);
    } else {
      setFiltered(cities);
      setIsOpen(cities.length > 0);
      setHighlightIdx(-1);
    }
  };

  const handleSelect = (city) => {
    onChange(city);
    setIsOpen(false);
    setHighlightIdx(-1);
  };

  const handleFocus = () => {
    if (value.trim().length > 0) {
      const matches = cities.filter(city =>
        city.toLowerCase().includes(value.toLowerCase())
      );
      setFiltered(matches);
      setIsOpen(matches.length > 0);
    } else {
      setFiltered(cities);
      setIsOpen(cities.length > 0);
    }
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIdx(prev => (prev < filtered.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx(prev => (prev > 0 ? prev - 1 : filtered.length - 1));
    } else if (e.key === 'Enter' && highlightIdx >= 0) {
      e.preventDefault();
      handleSelect(filtered[highlightIdx]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className={`relative mb-5 w-full ${className}`}>
      {label && (
        <label className="block text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-black px-4 mb-2.5 opacity-70">
          {label}
        </label>
      )}
      <div className="relative flex items-center bg-surface-container-high/60 rounded-2xl px-5 py-4 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/10 transition-all duration-300">
        <MapPin size={18} className="text-primary mr-4 shrink-0 opacity-80" />
        <input
          ref={inputRef}
          className="bg-transparent border-none focus:ring-0 w-full p-0 text-on-surface font-semibold placeholder:text-outline/60 text-sm"
          placeholder={placeholder}
          value={value}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          required={required}
          type="text"
          autoComplete="off"
          spellCheck="false"
        />
      </div>

      {/* Dropdown */}
      {isOpen && filtered.length > 0 && (
        <div className="absolute z-50 left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-outline-variant/15 overflow-hidden max-h-[240px] overflow-y-auto"
             style={{ animation: 'cityDropFade 0.2s ease-out' }}
        >
          {filtered.map((city, idx) => {
            const isHighlighted = idx === highlightIdx;
            // Highlight matching text
            const matchStart = city.toLowerCase().indexOf(value.toLowerCase());
            let display;
            if (value && matchStart >= 0) {
              display = (
                <>
                  {city.slice(0, matchStart)}
                  <span className="text-primary font-black">{city.slice(matchStart, matchStart + value.length)}</span>
                  {city.slice(matchStart + value.length)}
                </>
              );
            } else {
              display = city;
            }

            return (
              <button
                key={city}
                type="button"
                className={`w-full text-left px-5 py-3 flex items-center gap-3 text-sm font-semibold transition-colors duration-150 ${
                  isHighlighted
                    ? 'bg-primary/8 text-primary'
                    : 'text-on-surface hover:bg-surface-container-high/40'
                }`}
                onMouseDown={(e) => { e.preventDefault(); handleSelect(city); }}
                onMouseEnter={() => setHighlightIdx(idx)}
              >
                <MapPin size={14} className={`shrink-0 ${isHighlighted ? 'text-primary' : 'text-on-surface-variant/40'}`} />
                {display}
              </button>
            );
          })}
        </div>
      )}

      {/* Animation keyframes */}
      <style>{`
        @keyframes cityDropFade {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
