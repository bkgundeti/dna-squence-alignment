import { create } from 'zustand';
import { AlgorithmType, ScoreSettings, AlignmentResult } from '../types';
import { needlemanWunsch } from '../algorithms/needlemanWunsch';
import { smithWaterman } from '../algorithms/smithWaterman';

interface AppState {
  seq1: string;
  seq2: string;
  algorithm: AlgorithmType;
  scores: ScoreSettings;
  result: AlignmentResult | null;
  isSimulating: boolean;
  currentStep: number;
  simulationSpeed: number;
  
  // Actions
  setSeq1: (seq: string) => void;
  setSeq2: (seq: string) => void;
  setAlgorithm: (algo: AlgorithmType) => void;
  setScores: (scores: Partial<ScoreSettings>) => void;
  runAlignment: () => void;
  reset: () => void;
  setIsSimulating: (is: boolean) => void;
  setCurrentStep: (step: number) => void;
  setSimulationSpeed: (speed: number) => void;
}

export const useStore = create<AppState>((set, get) => ({
  seq1: 'GATTACA',
  seq2: 'GCATGCU'.replace('U', 'A'), // GATTACA vs GCATGA
  algorithm: 'needleman-wunsch',
  scores: {
    match: 1,
    mismatch: -1,
    gap: -2,
  },
  result: null,
  isSimulating: false,
  currentStep: 0,
  simulationSpeed: 100,

  setSeq1: (seq1) => set({ seq1: seq1.toUpperCase().replace(/[^ATGC]/g, '') }),
  setSeq2: (seq2) => set({ seq2: seq2.toUpperCase().replace(/[^ATGC]/g, '') }),
  setAlgorithm: (algorithm) => set({ algorithm }),
  setScores: (newScores) => set((state) => ({ scores: { ...state.scores, ...newScores } })),
  
  runAlignment: () => {
    const { seq1, seq2, algorithm, scores } = get();
    const result = algorithm === 'needleman-wunsch' 
      ? needlemanWunsch(seq1, seq2, scores)
      : smithWaterman(seq1, seq2, scores);
    set({ result, currentStep: 0 });
  },

  reset: () => set({ result: null, currentStep: 0, isSimulating: false }),
  setIsSimulating: (isSimulating) => set({ isSimulating }),
  setCurrentStep: (currentStep) => set({ currentStep }),
  setSimulationSpeed: (simulationSpeed) => set({ simulationSpeed }),
}));
