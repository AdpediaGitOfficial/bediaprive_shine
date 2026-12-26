"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Props = {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  nonAvailabilityDays?: string[]; // 👈 ADD THIS
};

const dayMap: Record<string, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

export default function DatePicker({
  value,
  onChange,
  nonAvailabilityDays = [],
}: Props) {
  const [open, setOpen] = React.useState(false);

  const handleDateSelect = (date: Date | undefined) => {
    onChange(date);
    setOpen(false);
  };

  // ✅ convert ["Monday"] → [1]
  const disabledDays = React.useMemo(
    () =>
      nonAvailabilityDays.map(
        (day) => dayMap[day.toLowerCase()]
      ),
    [nonAvailabilityDays]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="w-full border border-white/20 px-4 py-3 text-left flex items-center justify-between rounded bg-transparent text-white"
        >
          <span>{value ? format(value, "dd/MM/yyyy") : "dd/mm/yy"}</span>
          <CalendarIcon className="w-4 h-4 opacity-70" />
        </button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0 bg-black border border-white/10">
        <Calendar
          mode="single"
          selected={value}
          onSelect={handleDateSelect}
          initialFocus
          disabled={(date) => {
            const today = new Date();

            // ❌ disable past dates
            if (date < today) return true;

            // ❌ disable specific weekdays
            if (disabledDays.includes(date.getDay())) return true;

            return false;
          }}
          className="bg-black text-white 
            [&_[data-selected=true]]:bg-white
            [&_[data-selected=true]]:text-black"
          classNames={{
            day: "text-white focus:outline-none focus:ring-0",
            day_selected:
              "!bg-white !text-black hover:!bg-white focus:!bg-white",
          }}
        />
      </PopoverContent>
    </Popover>
  );
}