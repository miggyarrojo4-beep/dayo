import * as React from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  onClear?: () => void
}

export function SearchBar({ 
  value, 
  onChange, 
  placeholder = "Search anything...", 
  className,
  onClear
}: SearchBarProps) {
  return (
    <div className={cn("relative group w-full max-w-md", className)}>
      <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
      <Input 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-14 pl-14 pr-12 rounded-2xl border-none bg-muted/50 focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 transition-all font-bold text-lg"
      />
      {value && (
        <button 
          onClick={onClear}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-muted text-muted-foreground hover:bg-muted-foreground hover:text-white transition-all"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
