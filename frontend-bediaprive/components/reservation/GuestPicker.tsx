type Props = {
  guests: number
  onChange: (n: number) => void
}

export default function GuestPicker({ guests, onChange }: Props) {
  const MIN = 2
  const MAX = 12

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(Math.max(MIN, guests - 1))}
        disabled={guests <= MIN}
        className="w-11 h-11 border border-ink/25 rounded-full flex items-center justify-center disabled:opacity-40"
      >
        –
      </button>

      <div className="px-4 text-base sm:text-lg leading-none">{guests}</div>

      <button
        type="button"
        onClick={() => onChange(Math.min(MAX, guests + 1))}
        disabled={guests >= MAX}
        className="w-11 h-11 border border-ink/25 rounded-full flex items-center justify-center disabled:opacity-40"
      >
        +
      </button>
    </div>
  )
}