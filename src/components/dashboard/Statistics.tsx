import React from 'react';
import { useStore } from '../../store/useStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Activity, Clock, Database, Maximize } from 'lucide-react';
import { motion } from 'framer-motion';

const Statistics: React.FC = () => {
  const { result, seq1, seq2 } = useStore();

  if (!result) return null;

  const data = [
    { name: 'Matches', value: result.matches, color: '#10b981' },
    { name: 'Mismatches', value: result.mismatches, color: '#f97316' },
    { name: 'Gaps', value: result.gaps, color: '#a855f7' },
  ];

  const pieData = [
    { name: 'Similarity', value: result.similarity },
    { name: 'Difference', value: 100 - result.similarity },
  ];

  const timeComplexity = `O(n * m) = ${seq1.length * seq2.length}`;
  const spaceComplexity = `O(n * m) = ${seq1.length * seq2.length}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="glass-card p-6 lg:col-span-2">
        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Activity className="text-blue-400" /> Alignment Composition
        </h3>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-6 space-y-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Maximize className="text-blue-400" /> Complexity Analysis
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Clock className="text-blue-400" size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold">Time Complexity</p>
              <p className="text-sm font-mono">{timeComplexity}</p>
              <p className="text-xs text-slate-500">Actual: {result.runtime.toFixed(4)}ms</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 rounded-lg">
              <Database className="text-purple-400" size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold">Space Complexity</p>
              <p className="text-sm font-mono">{spaceComplexity}</p>
              <p className="text-xs text-slate-500">Cells: {(seq1.length + 1) * (seq2.length + 1)}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <p className="text-xs text-slate-400 mb-2 font-bold uppercase">Alignment Progress</p>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${result.similarity}%` }}
                className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
