export default function Cell({ value, onClick, highlight, disabled }) {
  return (
    <button
      onClick={onClick}
      className={`aspect-square flex items-center justify-center rounded-xl border text-4xl font-bold transition bg-[var(--cell-bg)] text-[var(--cell-text)]
        ${highlight ? "bg-[var(--cell-bg-win)] text-[var(--cell-text-win)]" : ""}
        ${!highlight && !disabled ? "hover:bg-[var(--cell-hover)]" : ""}
        ${disabled && !highlight ? "opacity-50" : ""}
      `}
      disabled={disabled}
    >
      {value}
    </button>
  );
}
