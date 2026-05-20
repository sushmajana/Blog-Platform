// src/components/LoadingScreen.jsx
import { FiFeather } from 'react-icons/fi';

export function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
  };
  return (
    <div className={`${sizes[size]} ${className} rounded-full border-ink-600 border-t-amber-400 animate-spin`} />
  );
}

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-ink-900 flex flex-col items-center justify-center z-50">
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/30
                          flex items-center justify-center">
            <FiFeather className="w-8 h-8 text-amber-400 animate-pulse" />
          </div>
          <div className="absolute inset-0 rounded-2xl border border-amber-500/20 animate-ping" />
        </div>
        <div className="text-center">
          <p className="font-display text-2xl text-white font-bold">
            Ink<span className="text-amber-400">well</span>
          </p>
          <p className="text-sm text-ink-300 mt-1 animate-pulse">Loading…</p>
        </div>
      </div>
    </div>
  );
}
