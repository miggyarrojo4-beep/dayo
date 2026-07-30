import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Filter, ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

interface FilterPanelProps {
  options: {
    label: string
    key: string
    items: string[]
  }[]
  selectedFilters: Record<string, string[]>
  onFilterChange: (key: string, item: string) => void
  onReset: () => void
  className?: string
}

export function FilterPanel({ 
  options, 
  selectedFilters, 
  onFilterChange, 
  onReset,
  className 
}: FilterPanelProps) {
  const activeCount = Object.values(selectedFilters).flat().length

  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-xl text-sm font-bold text-muted-foreground">
        <Filter className="w-4 h-4" />
        Filters
        {activeCount > 0 && (
          <Badge variant="secondary" className="bg-primary text-primary-foreground rounded-full px-1.5 h-5 min-w-5 flex items-center justify-center text-[10px]">
            {activeCount}
          </Badge>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <div key={option.key}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-10 rounded-xl px-4 border-muted hover:border-primary/50 font-bold transition-all">
                  {option.label}
                  <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56 rounded-2xl p-2">
                <DropdownMenuLabel className="px-3 py-2 text-xs font-black uppercase tracking-widest text-muted-foreground">{option.label}</DropdownMenuLabel>
                <DropdownMenuSeparator className="mx-2 my-1" />
                {option.items.map((item) => (
                  <DropdownMenuCheckboxItem
                    key={item}
                    checked={selectedFilters[option.key]?.includes(item)}
                    onCheckedChange={() => onFilterChange(option.key, item)}
                    className="rounded-xl px-3 py-2 font-bold cursor-pointer"
                  >
                    {item}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}

        {activeCount > 0 && (
          <Button 
            variant="ghost" 
            onClick={onReset}
            className="h-10 rounded-xl px-4 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-rose-500 transition-colors"
          >
            Clear All
          </Button>
        )}
      </div>
    </div>
  )
}
