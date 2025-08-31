export function createEmptyBoard(size) {
  return Array(size * size).fill(null);
}

export function getRandomMove(board) {
  const empty = board.map((c,i) => c === null ? i : null).filter(x=>x!==null);
  if(empty.length===0) return null;
  return empty[Math.floor(Math.random()*empty.length)];
}

export function checkWinner(board, size) {
  const checkLine = (positions) => {
    const first = board[positions[0]];
    return first && positions.every((pos) => board[pos] === first) ? { winner: first, line: positions } : null;
  };

  for (let i = 0; i < size; i++) {
    let line = checkLine(Array.from({ length: size }, (_, j) => i * size + j));
    if (line) return line;

    line = checkLine(Array.from({ length: size }, (_, j) => j * size + i));
    if (line) return line;
  }

  let diag = checkLine(Array.from({ length: size }, (_, i) => i * size + i));
  if (diag) return diag;

  diag = checkLine(Array.from({ length: size }, (_, i) => i * size + (size - 1 - i)));
  if (diag) return diag;

  return null;
}

export function checkDraw(board) {
  return board.every((cell) => cell !== null);
}