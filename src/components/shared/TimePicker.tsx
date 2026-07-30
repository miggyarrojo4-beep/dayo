import * as React from "react"
import { cn } from "@/lib/utils"
import { Clock } from "lucide-react"

interface TimePickerProps {
  selectedTime?: string
  onChange: (time: string) => void
  slots?: string[]
  className?: string
}

const DEFAULT_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
]

export function TimePicker({ 
  selectedTime, 
  onChange, 
  slots = DEFAULT_SLOTS,
  className 
}: TimePickerProps) {
  return (
    <div className={cn("grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3", className)}>
      {slots.map((time) => (
        <button
          key={time}
          type="button"
          onClick={() => onChange(time)}
          className={cn(
            "h-16 rounded-2xl font-black text-sm border-2 transition-all flex flex-col items-center justify-center gap-1",
            selectedTime === time 
              ? "bg-primary text-primary-foreground border-primary shadow-xl scale-[1.02]" 
              : "bg-card border-muted text-muted-foreground hover:border-primary/50 hover:text-foreground"
          )}
        >
          <Clock className={cn("w-4 h-4", selectedTime === time ? "opacity-100" : "opacity-30")} />
          {time}
        </button>
      ))}
    </div>
  )
}
