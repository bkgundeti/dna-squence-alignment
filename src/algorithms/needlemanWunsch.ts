import { Matrix, ScoreSettings, AlignmentResult } from '../types';

export const needlemanWunsch = (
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

  // Initialize first row and column
  for (let i = 0; i <= n; i++) {
    matrix[i][0] = { score: i * scores.gap, direction: 'top' };
  }
  for (let j = 0; j <= m; j++) {
    matrix[0][j] = { score: j * scores.gap, direction: 'left' };
  }
  matrix[0][0].direction = 'none';

  // Fill matrix
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const match = matrix[i - 1][j - 1].score + (seq1[i - 1] === seq2[j - 1] ? scores.match : scores.mismatch);
      const deleteScore = matrix[i - 1][j].score + scores.gap;
      const insertScore = matrix[i][j - 1].score + scores.gap;

      const maxScore = Math.max(match, deleteScore, insertScore);

      let direction: 'diag' | 'top' | 'left' = 'diag';
      if (maxScore === match) direction = 'diag';
      else if (maxScore === deleteScore) direction = 'top';
      else direction = 'left';

      matrix[i][j] = { score: maxScore, direction };
    }
  }

  // Traceback
  let aligned1 = '';
  let aligned2 = '';
  let i = n;
  let j = m;
  const path: [number, number][] = [[i, j]];

  let matches = 0;
  let mismatches = 0;
  let gaps = 0;

  while (i > 0 || j > 0) {
    const current = matrix[i][j];
    path.push([i, j]);
    matrix[i][j].isPath = true;

    if (i > 0 && j > 0 && current.direction === 'diag') {
      aligned1 = seq1[i - 1] + aligned1;
      aligned2 = seq2[j - 1] + aligned2;
      if (seq1[i - 1] === seq2[j - 1]) matches++;
      else mismatches++;
      i--;
      j--;
    } else if (i > 0 && current.direction === 'top') {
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
  path.push([0, 0]);
  matrix[0][0].isPath = true;

  const endTime = performance.now();
  const similarity = (matches / aligned1.length) * 100;

  return {
    aligned1,
    aligned2,
    score: matrix[n][m].score,
    matrix,
    path,
    matches,
    mismatches,
    gaps,
    similarity,
    runtime: endTime - startTime,
  };
};
