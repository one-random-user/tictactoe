import "../styles/components.css";

export default function StartScreen({ onStart }) {
  return (
    <div className="w-full text-center">
      <h1 className="text-2xl font-bold mb-6 text-[var(--title-color)]">Choisis ton pion</h1>
      <div className="flex space-x-4 justify-center">
        <button onClick={() => onStart("X")} className="start-screen-cell">
          X
        </button>
        <button onClick={() => onStart("O")} className="start-screen-cell">
          O
        </button>
      </div>
    </div>
  );
}
