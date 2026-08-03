import React from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle, X } from 'lucide-react';
import { Movie } from '../types';

interface AgeConsentModalProps {
  movie: Movie;
  onConfirm: () => void;
  onCancel: () => void;
}

export const AgeConsentModal: React.FC<AgeConsentModalProps> = ({
  movie,
  onConfirm,
  onCancel
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-center">
        {/* Close Button */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Warning Icon Badge */}
        <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-red-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10">
          <ShieldAlert className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-black tracking-wider uppercase">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>CBFC Rating: A (Adults Only)</span>
          </div>
          <h3 className="text-xl font-black text-white tracking-tight">
            Age Verification Required
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            <strong className="text-white">{movie.title}</strong> is certified{' '}
            <span className="text-red-400 font-bold">'A'</span> by the Central Board of Film Certification.
            This title is strictly restricted to viewers aged <strong className="text-amber-400">18 and above</strong> due to mature themes and high-octane action.
          </p>
        </div>

        {/* Movie Info Mini Card */}
        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center gap-3 text-left">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-12 h-16 object-cover rounded-xl shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h4 className="font-bold text-sm text-white truncate">{movie.title}</h4>
            <p className="text-[11px] text-slate-400 truncate">{movie.subtitle || movie.genres.join(', ')}</p>
            <span className="inline-block mt-1 text-[10px] font-extrabold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
              Original Cut • 18+ Only
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2.5 pt-2">
          <button
            onClick={onConfirm}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-xs sm:text-sm shadow-xl shadow-red-600/30 transition active:scale-95 flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            <span>I AM 18 OR OLDER — PROCEED</span>
          </button>
          
          <button
            onClick={onCancel}
            className="w-full py-2.5 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
          >
            Cancel & Choose Another Movie
          </button>
        </div>
      </div>
    </div>
  );
};
