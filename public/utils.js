export function rotateMatrix(matrix) {
  const first = matrix.shift();
  matrix.push(first);
  return matrix;
}
