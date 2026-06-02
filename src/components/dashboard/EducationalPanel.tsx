import React from 'react';
import { useStore } from '../../store/useStore';
import { BookOpen, Info, Lightbulb } from 'lucide-react';

const EducationalPanel: React.FC = () => {
  const { algorithm, result, scores } = useStore();

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center gap-2 text-xl font-bold">
        <BookOpen className="text-blue-400" />
        <h3>How it Works</h3>
      </div>

      <div className="space-y-4">
        <section className="space-y-2">
          <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wider">Algorithm: {algorithm === 'needleman-wunsch' ? 'Needleman-Wunsch' : 'Smith-Waterman'}</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            {algorithm === 'needleman-wunsch' 
              ? 'This is a global alignment algorithm that attempts to align every base in both sequences. It is ideal for sequences that are similar in length and expected to be similar across their entire length.'
              : 'This is a local alignment algorithm designed to find the best matching regions between two sequences. It is particularly useful when sequences are of different lengths or only share partial similarity.'}
          </p>
        </section>

        <section className="space-y-2">
          <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">The DP Calculation</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            For each cell (i, j) in the matrix, we calculate the score based on three neighbors:
          </p>
          <ul className="text-xs space-y-2 font-mono bg-black/30 p-3 rounded-lg border border-white/5">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400">Diagonal:</span>
              <span>Score(i-1, j-1) + {scores.match}/{scores.mismatch} (Match/Mismatch)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-400">Top:</span>
              <span>Score(i-1, j) + {scores.gap} (Gap Penalty)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-400">Left:</span>
              <span>Score(i, j-1) + {scores.gap} (Gap Penalty)</span>
            </li>
          </ul>
          <p className="text-xs text-slate-500 italic mt-2">
            The cell takes the <span className="text-blue-400 font-bold">maximum</span> of these three values.
            {algorithm === 'smith-waterman' && ' If all values are negative, the score is set to 0.'}
          </p>
        </section>

        <section className="space-y-2">
          <h4 className="text-sm font-bold text-purple-400 uppercase tracking-wider">Traceback</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Once the matrix is full, we start from the {algorithm === 'needleman-wunsch' ? 'bottom-right' : 'highest scoring cell'} and follow the pointers back to the beginning to reconstruct the optimal alignment path.
          </p>
        </section>
      </div>

      <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20 flex gap-3">
        <Lightbulb className="text-blue-400 shrink-0" size={20} />
        <p className="text-xs text-slate-300 italic">
          Try changing the gap penalty. A high gap penalty will favor mismatches over insertions/deletions!
        </p>
      </div>
    </div>
  );
};

export default EducationalPanel;
