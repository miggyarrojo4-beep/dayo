import * as React from "react"
import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"
import { LucideIcon, ChevronLeft, ChevronRight } from "lucide-react"

interface SidebarItem {
  label: string
  icon: LucideIcon
  id: string
  badge?: string | number
}

interface SidebarProps {
  items: SidebarItem[]
  activeId: string
  onItemClick: (id: string) => void
  isCollapsed: boolean
  setIsCollapsed: (collapsed: boolean) => void
  logo?: React.ReactNode
  footer?: React.ReactNode
  className?: string
}

export function Sidebar({
  items,
  activeId,
  onItemClick,
  isCollapsed,
  setIsCollapsed,
  logo,
  footer,
  className,
}: SidebarProps) {
  return (
    <motion.div
      animate={{ width: isCollapsed ? 100 : 280 }}
      className={cn(
        "h-screen bg-card border-r border-muted/30 flex flex-col relative z-50",
        className
      )}
    >
      {/* Collapse Toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-4 top-10 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
      >
        {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {/* Header / Logo */}
      <div className={cn("p-8 mb-6", isCollapsed ? "flex justify-center" : "")}>
        {logo || (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground font-black text-xl">D</div>
            {!isCollapsed && <span className="font-black text-xl tracking-tight">DAYO.</span>}
          </div>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto hide-scrollbar">
        {items.map((item) => {
          const isActive = activeId === item.id
          const Icon = item.icon

          return (
            <button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-2xl transition-all relative group",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              <Icon className={cn("w-6 h-6 shrink-0", isActive ? "scale-110" : "group-hover:scale-110 transition-transform")} />
              
              {!isCollapsed && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-bold whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}

              {item.badge && !isCollapsed && (
                <span className={cn(
                  "ml-auto px-2 py-0.5 rounded-lg text-[10px] font-black",
                  isActive ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                )}>
                  {item.badge}
                </span>
              )}

              {isActive && (
                <motion.div
                  layoutId="active-sidebar"
                  className="absolute inset-0 bg-primary rounded-2xl -z-10"
                />
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className={cn("p-6 border-t border-muted/30", isCollapsed ? "flex justify-center" : "")}>
        {footer}
      </div>
    </motion.div>
  )
}
