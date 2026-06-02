import React from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';

const AlignmentResult: React.FC = () => {
  const { result } = useStore();

  if (!result) return null;

  const { aligned1, aligned2, matches, mismatches, gaps, similarity, score } = result;

  const getMatchLine = () => {
    let line = '';
    for (let i = 0; i < aligned1.length; i++) {
      if (aligned1[i] === aligned2[i] && aligned1[i] !== '-') line += '|';
      else line += ' ';
    }
    return line;
  };

  const matchLine = getMatchLine();

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Alignment Results</h3>
        <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-full text-blue-400 text-sm font-bold">
          Score: {score}
        </div>
      </div>

      <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 font-mono text-lg overflow-x-auto">
        <div className="min-w-max space-y-2">
          <div className="flex gap-2">
            <span className="w-12 text-slate-500 text-xs mt-1">SEQ 1</span>
            <div className="flex">
              {aligned1.split('').map((char, i) => (
                <span key={i} className={char === '-' ? 'text-orange-500' : 'text-blue-400'}>
                  {char}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <span className="w-12"></span>
            <div className="text-slate-600 whitespace-pre">{matchLine}</div>
          </div>
          <div className="flex gap-2">
            <span className="w-12 text-slate-500 text-xs mt-1">SEQ 2</span>
            <div className="flex">
              {aligned2.split('').map((char, i) => (
                <span key={i} className={char === '-' ? 'text-orange-500' : 'text-emerald-400'}>
                  {char}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white/5 rounded-lg border border-white/5">
          <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Similarity</p>
          <p className="text-2xl font-bold text-blue-400">{similarity.toFixed(1)}%</p>
        </div>
        <div className="p-4 bg-white/5 rounded-lg border border-white/5">
          <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Matches</p>
          <p className="text-2xl font-bold text-emerald-400">{matches}</p>
        </div>
        <div className="p-4 bg-white/5 rounded-lg border border-white/5">
          <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Mismatches</p>
          <p className="text-2xl font-bold text-orange-400">{mismatches}</p>
        </div>
        <div className="p-4 bg-white/5 rounded-lg border border-white/5">
          <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Gaps</p>
          <p className="text-2xl font-bold text-purple-400">{gaps}</p>
        </div>
      </div>
    </div>
  );
};

export default AlignmentResult;
