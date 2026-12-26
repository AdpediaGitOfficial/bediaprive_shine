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
          className={`border border-white/20 p-6  text-left transition ${
            value === opt._id
              ? "bg-white text-black"
              : "bg-transparent text-white hover:bg-white/10"
          }`}
        >
          <Content className={`font-viaoda  mb-10 ${
            value === opt._id
              ? " !text-black"
              : " text-white "
          }`}>{opt.title}</Content>
           <h6 className={` font-euclid text-xl leading-[150%] font-normal`}>
            AED{" "}
            <span className="text-2xl leading-[150% font-euclid font-medium">
              {opt.price}
            </span>
            /person
          </h6>
        </button>
      ))}
    </div>
  )
}