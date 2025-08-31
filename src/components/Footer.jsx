export default function Footer({ winner, current }) {
  return (
    <footer className="mt-3 text-[var(--text-color)]">
      {winner === "draw" && "Égalité !"}
      {winner && winner !== "draw" && `Victoire de ${winner.winner} 🎉`}
      {!winner && current && (
        <>
          Au tour de <span className="font-bold">{current}</span>
        </>
      )}
    </footer>
  );
}
