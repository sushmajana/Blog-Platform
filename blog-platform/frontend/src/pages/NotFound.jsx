// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';
import { FiFeather } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <div className="text-center animate-slide-up">
        {/* Decorative blob */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96
                          bg-amber-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative">
          {/* Big 404 */}
          <p className="font-display text-[10rem] md:text-[14rem] font-black leading-none
                        bg-gradient-to-b from-ink-600 to-ink-800 bg-clip-text text-transparent
                        select-none">
            404
          </p>

          {/* Icon overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center
                            shadow-glow-amber animate-pulse-slow">
              <FiFeather className="w-8 h-8 text-ink-950" />
            </div>
          </div>
        </div>

        <h1 className="font-display text-3xl md:text-4xl font-bold text-white mt-4 mb-3">
          Page Not Found
        </h1>
        <p className="text-ink-300 text-lg mb-8 max-w-md mx-auto">
          Looks like this page wandered off into the ink. Let's get you back on track.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
          <button onClick={() => window.history.back()} className="btn-secondary">
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
