type Props = {
  times: string[]
  value?: string
  onChange: (t: string) => void
}

export default function TimePicker({ times, value, onChange }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {times.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onChange(t)}
          className={`border border-white/20 rounded px-3 py-2 text-sm transition ${
            value === t
              ? "bg-white text-black"
              : "bg-transparent text-white hover:bg-white/10"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  )
}