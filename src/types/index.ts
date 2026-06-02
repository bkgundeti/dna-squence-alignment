export type ScoreSettings = {
  match: number;
  mismatch: number;
  gap: number;
};

export type AlgorithmType = 'needleman-wunsch' | 'smith-waterman';

export type MatrixCell = {
  score: number;
  direction: 'diag' | 'top' | 'left' | 'none';
  isPath?: boolean;
  isCurrent?: boolean;
};

export type Matrix = MatrixCell[][];

export type AlignmentResult = {
  aligned1: string;
  aligned2: string;
  score: number;
  matrix: Matrix;
  path: [number, number][];
  matches: number;
  mismatches: number;
  gaps: number;
  similarity: number;
  runtime: number;
};
