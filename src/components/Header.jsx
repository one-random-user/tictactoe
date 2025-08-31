export default function Header({ onReset, winner }) {
  return (
    <header className="mb-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-[var(--title-color)]">Tic-Tac-Toe</h1>
      {winner && (
        <button onClick={onReset} className="px-3 py-1.5 rounded-xl bg-[var(--button-color)] shadow hover:shadow-md hover:bg-[var(--button-hover)] border text-sm">
          Rejouer
        </button>
      )}
    </header>
  );
}
