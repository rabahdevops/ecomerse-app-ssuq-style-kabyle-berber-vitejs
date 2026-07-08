export default function QuantityInput({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="flex items-center border border-line">
      <button
        type="button"
        className="h-9 w-9 text-ink hover:bg-accentSoft disabled:opacity-30"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Diminuer la quantité"
      >
        −
      </button>
      <span className="w-9 text-center text-sm text-ink">{value}</span>
      <button
        type="button"
        className="h-9 w-9 text-ink hover:bg-accentSoft disabled:opacity-30"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Augmenter la quantité"
      >
        +
      </button>
    </div>
  )
}
