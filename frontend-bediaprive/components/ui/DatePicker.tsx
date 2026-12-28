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
          className="w-full min-h-[52px] border border-ink/25 px-4 py-3 text-left flex items-center justify-between rounded-2xl bg-transparent text-ink"
        >
          <span>{value ? format(value, "dd/MM/yyyy") : "dd/mm/yy"}</span>
          <CalendarIcon className="w-4 h-4 opacity-70" />
        </button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0 bg-pale border border-ink/15 rounded-2xl overflow-hidden">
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
          className="bg-pale text-ink 
            [&_[data-selected=true]]:bg-ink
            [&_[data-selected=true]]:text-cream"
          classNames={{
            day: "text-ink focus:outline-none focus:ring-0",
            day_selected:
              "!bg-ink !text-cream hover:!bg-ink focus:!bg-ink",
          }}
        />
      </PopoverContent>
    </Popover>
  );
}