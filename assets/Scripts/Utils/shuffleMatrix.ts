import Tile from "../Tile";

const shuffleMatrix = (matrix: Tile[][]) => {
  const flat = matrix.flat();

  for (let i = flat.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flat[i], flat[j]] = [flat[j], flat[i]];
  }

  let index = 0;
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      matrix[i][j] = flat[index++];
    }
  }
  return matrix;
};

export default shuffleMatrix;
