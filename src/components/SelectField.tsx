import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface SelectFieldProps {
  id: string;
  labelId?: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

/**
 * Accessible custom select control guaranteeing exact 44px height,
 * vertical centering, and a single crisp chevron across all browsers.
 */
export const SelectField: React.FC<SelectFieldProps> = ({
  id,
  value,
  options,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full h-11 px-3.5 rounded-xl border border-black/20 bg-white text-base sm:text-sm text-neutral-900 font-technical flex items-center justify-between gap-2 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] transition-colors hover:border-black/35"
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 right-0 mt-1.5 py-1.5 rounded-xl bg-white border border-black/15 shadow-[0_12px_28px_rgba(0,0,0,0.08)] z-40"
        >
          {options.map((opt) => {
            const selected = opt === value;
            return (
              <li key={opt}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 text-sm font-technical flex items-center justify-between text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#EAF3EC] text-[#1E5F2F] font-medium'
                      : 'text-neutral-800 hover:bg-neutral-50'
                  }`}
                >
                  <span>{opt}</span>
                  {selected && (
                    <Check className="w-4 h-4 text-[#1E5F2F] shrink-0" strokeWidth={2} aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
