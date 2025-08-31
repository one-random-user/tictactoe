import Cell from "./Cell";

export default function Board({ board, size, onCellClick, winningLine, current, playerSymbol, winner }) {
  return (
    <div
      className="grid gap-2 bg-[var(--board-bg)] p-3 rounded-2xl shadow"
      style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
    >
      {board.map((cellValue, i) => (
        <Cell
          key={i}
          value={cellValue}
          onClick={() => onCellClick(i)}
          highlight={winningLine?.includes(i)}
          disabled={cellValue !== null || winner || current !== playerSymbol}
        />
      ))}
    </div>
  );
}
