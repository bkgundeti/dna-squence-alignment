import React, { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DPMatrix: React.FC = () => {
  const { result, seq1, seq2, currentStep } = useStore();

  if (!result) {
    return (
      <div className="glass-card h-[400px] flex flex-col items-center justify-center text-slate-500 space-y-4">
        <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
        <p className="font-medium">Run an alignment to visualize the matrix</p>
      </div>
    );
  }

  const { matrix } = result;
  const rows = seq1.length + 1;
  const cols = seq2.length + 1;

  // Render headers
  const renderHeaders = () => (
    <>
      <div className="cell bg-slate-900 border border-white/5 font-bold text-blue-400"> \ </div>
      <div className="cell bg-slate-900 border border-white/5 font-bold text-blue-400"> - </div>
      {seq2.split('').map((char, i) => (
        <div key={i} className="cell bg-slate-900 border border-white/5 font-bold text-blue-400">
          {char}
        </div>
      ))}
    </>
  );

  return (
    <div className="glass-card p-4 overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          Dynamic Programming Matrix
        </h3>
        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded" />
            <span>Optimal Path</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-emerald-500/20 border border-emerald-500 rounded" />
            <span>Match</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto relative">
        <div 
          className="matrix-grid min-w-max" 
          style={{ 
            gridTemplateColumns: `repeat(${cols + 1}, minmax(40px, 1fr))` 
          }}
        >
          {/* Row headers and cells */}
          {renderHeaders()}
          {matrix.map((row, i) => (
            <React.Fragment key={i}>
              <div className="cell bg-slate-900 border border-white/5 font-bold text-blue-400">
                {i === 0 ? '-' : seq1[i - 1]}
              </div>
              {row.map((cell, j) => {
                const stepIdx = i * cols + j;
                const isVisible = stepIdx <= currentStep;
                const isCurrent = stepIdx === currentStep;
                const isOptimal = cell.isPath && currentStep >= rows * cols - 1;
                
                return (
                  <motion.div
                    key={`${i}-${j}`}
                    initial={false}
                    animate={{ 
                      opacity: isVisible ? 1 : 0.1, 
                      scale: isCurrent ? 1.1 : 1,
                      backgroundColor: isOptimal 
                        ? 'rgba(59, 130, 246, 0.6)' 
                        : isCurrent 
                          ? 'rgba(234, 179, 8, 0.3)'
                          : 'transparent',
                      borderColor: isCurrent ? '#eab308' : 'rgba(255,255,255,0.05)'
                    }}
                    className={cn(
                      "cell border font-mono transition-all relative group cursor-pointer",
                      isOptimal && "border-blue-400 z-10 shadow-[0_0_15px_rgba(59,130,246,0.5)]",
                      isCurrent && "z-20 border-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]",
                      isVisible && !isOptimal && !isCurrent && "hover:bg-white/5"
                    )}
                  >
                    <span className={cn(
                      "transition-colors",
                      isOptimal ? "text-white font-bold" : "text-slate-400"
                    )}>
                      {isVisible ? cell.score : ''}
                    </span>

                    {/* Arrow indicators */}
                    {isVisible && cell.direction !== 'none' && (
                      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity">
                        {cell.direction === 'diag' && <ChevronRight className="absolute -top-2 -left-2 rotate-[45deg] scale-75 text-emerald-400" />}
                        {cell.direction === 'top' && <ChevronDown className="absolute -top-4 left-1/2 -translate-x-1/2 scale-75 text-orange-400" />}
                        {cell.direction === 'left' && <ChevronRight className="absolute top-1/2 -left-4 -translate-y-1/2 scale-75 text-orange-400" />}
                      </div>
                    )}

                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50 pointer-events-none">
                      <div className="bg-slate-800 border border-white/10 p-2 rounded shadow-xl text-[10px] whitespace-nowrap">
                        <p>Score: {cell.score}</p>
                        <p>Direction: {cell.direction}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DPMatrix;
