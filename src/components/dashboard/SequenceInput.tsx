import React from 'react';
import { useStore } from '../../store/useStore';
import { Dna, Play, RotateCcw, Settings2 } from 'lucide-react';

const SequenceInput: React.FC = () => {
  const { seq1, seq2, setSeq1, setSeq2, algorithm, setAlgorithm, scores, setScores, runAlignment, reset } = useStore();

  const handleRandomize = () => {
    const bases = ['A', 'T', 'G', 'C'];
    const randomSeq = (len: number) => Array.from({ length: len }, () => bases[Math.floor(Math.random() * 4)]).join('');
    setSeq1(randomSeq(8));
    setSeq2(randomSeq(8));
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Dna className="text-blue-400" /> Sequence Configuration
        </h2>
        <button onClick={handleRandomize} className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
          Randomize
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Sequence 1</label>
          <input
            type="text"
            value={seq1}
            onChange={(e) => setSeq1(e.target.value)}
            className="glass-input w-full font-mono uppercase"
            placeholder="e.g. GATTACA"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Sequence 2</label>
          <input
            type="text"
            value={seq2}
            onChange={(e) => setSeq2(e.target.value)}
            className="glass-input w-full font-mono uppercase"
            placeholder="e.g. GCATGC"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Algorithm</label>
          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as any)}
            className="glass-input w-full appearance-none bg-slate-900"
          >
            <option value="needleman-wunsch">Needleman-Wunsch (Global)</option>
            <option value="smith-waterman">Smith-Waterman (Local)</option>
          </select>
        </div>
        <div className="grid grid-cols-3 gap-2 col-span-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Match</label>
            <input
              type="number"
              value={scores.match}
              onChange={(e) => setScores({ match: Number(e.target.value) })}
              className="glass-input w-full"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Mismatch</label>
            <input
              type="number"
              value={scores.mismatch}
              onChange={(e) => setScores({ mismatch: Number(e.target.value) })}
              className="glass-input w-full"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Gap</label>
            <input
              type="number"
              value={scores.gap}
              onChange={(e) => setScores({ gap: Number(e.target.value) })}
              className="glass-input w-full"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button onClick={runAlignment} className="btn-primary flex-1 flex items-center justify-center gap-2">
          <Play size={18} /> Run Alignment
        </button>
        <button onClick={reset} className="btn-secondary flex items-center justify-center gap-2">
          <RotateCcw size={18} /> Reset
        </button>
      </div>
    </div>
  );
};

export default SequenceInput;
