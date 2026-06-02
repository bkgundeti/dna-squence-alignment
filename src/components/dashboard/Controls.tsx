import React, { useEffect, useRef } from 'react';
import { useStore } from '../../store/useStore';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

const Controls: React.FC = () => {
  const { 
    isSimulating, setIsSimulating, 
    currentStep, setCurrentStep, 
    simulationSpeed, setSimulationSpeed,
    result, reset
  } = useStore();

  const intervalRef = useRef<number | null>(null);

  const totalSteps = result ? (result.matrix.length) * (result.matrix[0].length) : 0;

  useEffect(() => {
    if (isSimulating && currentStep < totalSteps) {
      intervalRef.current = window.setInterval(() => {
        setCurrentStep(currentStep + 1);
      }, 1000 - simulationSpeed * 9.5); // Speed mapping
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (currentStep >= totalSteps) setIsSimulating(false);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isSimulating, currentStep, simulationSpeed, totalSteps]);

  return (
    <div className="flex flex-wrap items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
      <div className="flex items-center gap-2">
        <button 
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400"
          title="Previous Step"
        >
          <SkipBack size={20} />
        </button>
        
        <button 
          onClick={() => setIsSimulating(!isSimulating)}
          className="w-10 h-10 flex items-center justify-center bg-blue-600 hover:bg-blue-700 rounded-full transition-all shadow-lg shadow-blue-500/20 active:scale-95"
        >
          {isSimulating ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" className="ml-1" />}
        </button>

        <button 
          onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400"
          title="Next Step"
        >
          <SkipForward size={20} />
        </button>
      </div>

      <div className="h-8 w-[1px] bg-white/10 mx-2" />

      <div className="flex-1 min-w-[150px] space-y-1">
        <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider">
          <span>Simulation Speed</span>
          <span>{simulationSpeed}%</span>
        </div>
        <input 
          type="range" 
          min="1" 
          max="100" 
          value={simulationSpeed}
          onChange={(e) => setSimulationSpeed(Number(e.target.value))}
          className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      </div>

      <div className="h-8 w-[1px] bg-white/10 mx-2" />

      <button 
        onClick={reset}
        className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
      >
        <RotateCcw size={14} /> RESET
      </button>

      <div className="ml-auto text-xs font-mono text-slate-500">
        Step: <span className="text-blue-400">{currentStep}</span> / {totalSteps}
      </div>
    </div>
  );
};

export default Controls;
