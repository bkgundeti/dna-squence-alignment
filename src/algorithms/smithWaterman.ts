import { Matrix, ScoreSettings, AlignmentResult } from '../types';

export const smithWaterman = (
  seq1: string,
  seq2: string,
  scores: ScoreSettings
): AlignmentResult => {
  const startTime = performance.now();
  const n = seq1.length;
  const m = seq2.length;

  const matrix: Matrix = Array.from({ length: n + 1 }, () =>
    Array.from({ length: m + 1 }, () => ({
      score: 0,
      direction: 'none',
    }))
  );

  let maxScore = 0;
  let maxI = 0;
  let maxJ = 0;

  // Fill matrix
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const match = matrix[i - 1][j - 1].score + (seq1[i - 1] === seq2[j - 1] ? scores.match : scores.mismatch);
      const deleteScore = matrix[i - 1][j].score + scores.gap;
      const insertScore = matrix[i][j - 1].score + scores.gap;

      const currentScore = Math.max(0, match, deleteScore, insertScore);

      let direction: 'diag' | 'top' | 'left' | 'none' = 'none';
      if (currentScore === 0) direction = 'none';
      else if (currentScore === match) direction = 'diag';
      else if (currentScore === deleteScore) direction = 'top';
      else direction = 'left';

      matrix[i][j] = { score: currentScore, direction };

      if (currentScore >= maxScore) {
        maxScore = currentScore;
        maxI = i;
        maxJ = j;
      }
    }
  }

  // Traceback
  let aligned1 = '';
  let aligned2 = '';
  let i = maxI;
  let j = maxJ;
  const path: [number, number][] = [];

  let matches = 0;
  let mismatches = 0;
  let gaps = 0;

  while (i > 0 && j > 0 && matrix[i][j].score > 0) {
    const current = matrix[i][j];
    path.push([i, j]);
    matrix[i][j].isPath = true;

    if (current.direction === 'diag') {
      aligned1 = seq1[i - 1] + aligned1;
      aligned2 = seq2[j - 1] + aligned2;
      if (seq1[i - 1] === seq2[j - 1]) matches++;
      else mismatches++;
      i--;
      j--;
    } else if (current.direction === 'top') {
      aligned1 = seq1[i - 1] + aligned1;
      aligned2 = '-' + aligned2;
      gaps++;
      i--;
    } else {
      aligned1 = '-' + aligned1;
      aligned2 = seq2[j - 1] + aligned2;
      gaps++;
      j--;
    }
  }

  const endTime = performance.now();
  const similarity = aligned1.length > 0 ? (matches / aligned1.length) * 100 : 0;

  return {
    aligned1,
    aligned2,
    score: maxScore,
    matrix,
    path,
    matches,
    mismatches,
    gaps,
    similarity,
    runtime: endTime - startTime,
  };
};
