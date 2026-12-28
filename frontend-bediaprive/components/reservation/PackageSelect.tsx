import { PackageOption } from "@/hooks/useBooking"
import { Content } from "../ui"


type Props = {
  value?: string
  onChange: (id: string) => void
  options: PackageOption[]
}

export default function PackageSelect({ value, onChange, options }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {options?.map((opt) => (
        <button
          key={opt._id}
          type="button"
          onClick={() => onChange(opt._id)}
          className={`border border-ink/25 rounded-2xl p-5 text-left transition ${
            value === opt._id
              ? "bg-ink text-cream"
              : "bg-transparent text-ink hover:bg-sand"
          }`}
        >
          <Content className="mb-8">{opt.title}</Content>
           <h6 className={` font-euclid text-base leading-[150%] font-normal whitespace-nowrap`}>
            AED{" "}
            <span className="text-xl font-euclid font-medium">
              {opt.price}
            </span>
            /person
          </h6>
        </button>
      ))}
    </div>
  )
}