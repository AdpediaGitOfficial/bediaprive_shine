type TimeSlot = {
  id: string
  label: string
  startTime: string
  endTime: string
  capacity: number
}

type Props = {
  slots: TimeSlot[]
  value?: string // selected slot id
  onChange: (id: string) => void
  disabledSlotIds?: string[] | Set<string>
}
export default function TimePicker({ slots, value, onChange, disabledSlotIds }: Props) {
  const isDisabled = (slotId: string) => {
    if (!disabledSlotIds) return false
    if (disabledSlotIds instanceof Set) return disabledSlotIds.has(slotId)
    return disabledSlotIds.includes(slotId)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      {slots?.map((slot) => {
        const isSelected = value === slot.id
        const disabled = isDisabled(slot.id)

        return (
          <button
            key={slot.id}
            type="button"
            disabled={disabled}
            onClick={() => {
              if (!disabled) onChange(slot.id) // ✅ return ID
            }}
            className={`border border-white/20 rounded px-3 py-6 text-lg leading-none transition ${
              isSelected
                ? "bg-white text-black"
                : disabled
                  ? "bg-transparent text-white/40 cursor-not-allowed opacity-60"
                  : "bg-transparent text-white hover:bg-white/10"
            }`}
          >
            {/* ✅ Show time range */}
            <div>{slot.startTime} - {slot.endTime}</div>
          </button>
        )
      })}
    </div>
  )
}