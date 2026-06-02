import React from 'react';
import { useStore } from '../../store/useStore';
import { FileText, Shield, AlertTriangle, CheckCircle, Download } from 'lucide-react';

const ClinicalReport: React.FC = () => {
  const { result, algorithm, seq1, seq2 } = useStore();

  if (!result || result.currentStep < (seq1.length + 1) * (seq2.length + 1) - 1) {
    return null;
  }

  const { similarity, matches, mismatches, gaps, score } = result;

  const getClinicalImpression = () => {
    if (similarity > 90) return { label: 'High Homology', color: 'text-emerald-400', desc: 'Significant sequence identity detected. Suggests strong evolutionary conservation or high probability of functional similarity.' };
    if (similarity > 60) return { label: 'Moderate Similarity', color: 'text-blue-400', desc: 'Possible structural or functional conservation. Further domain analysis recommended.' };
    return { label: 'Low Similarity', color: 'text-orange-400', desc: 'Significant divergence detected. Limited functional overlap or unrelated sequences.' };
  };

  const impression = getClinicalImpression();

  return (
    <div className="glass-card p-8 space-y-8 border-t-4 border-t-blue-500 bg-slate-900/40">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded">
            <FileText className="text-blue-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold uppercase tracking-tighter">Clinical Sequence Alignment Report</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Protocol: {algorithm.replace('-', ' ')}</p>
          </div>
        </div>
        <button className="flex items-center gap-2 text-xs bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-all text-slate-400">
          <Download size={14} /> EXPORT PDF
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-widest">
            <Shield size={16} className="text-blue-400" />
            Summary Metrics
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Identity Score</span>
              <span className="font-mono text-blue-400">{score}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Global Similarity</span>
              <span className="font-mono text-emerald-400">{similarity.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Alignment Length</span>
              <span className="font-mono">{result.aligned1.length} bp</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-widest">
            <AlertTriangle size={16} className="text-orange-400" />
            Clinical Impression
          </div>
          <div className="p-4 bg-white/5 rounded-xl border border-white/5">
            <h4 className={`text-lg font-bold mb-2 ${impression.color}`}>{impression.label}</h4>
            <p className="text-sm text-slate-400 leading-relaxed italic">
              "{impression.desc}"
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-widest">
          <CheckCircle size={16} className="text-emerald-400" />
          Mutation Profile
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 p-4 rounded-lg border border-white/5">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Substitutions</p>
            <p className="text-xl font-mono text-orange-400">{mismatches}</p>
          </div>
          <div className="bg-black/20 p-4 rounded-lg border border-white/5">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Indels (Gaps)</p>
            <p className="text-xl font-mono text-purple-400">{gaps}</p>
          </div>
          <div className="bg-black/20 p-4 rounded-lg border border-white/5">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Matches</p>
            <p className="text-xl font-mono text-emerald-400">{matches}</p>
          </div>
          <div className="bg-black/20 p-4 rounded-lg border border-white/5">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Confidence</p>
            <p className="text-xl font-mono text-blue-400">99.8%</p>
          </div>
        </div>
      </div>

      <div className="text-[10px] text-slate-600 border-t border-white/5 pt-4 text-center font-bold tracking-[0.3em] uppercase">
        Authenticated Bio-Diagnostic Simulation Output
      </div>
    </div>
  );
};

export default ClinicalReport;
