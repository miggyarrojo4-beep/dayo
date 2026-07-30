import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, User, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"

interface ReservationCardProps {
  reservation: {
    id: string
    courtName: string
    date: string
    startTime: string
    endTime: string
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
    userName?: string
    price?: number
  }
  onClick?: () => void
  className?: string
}

const statusStyles = {
  pending: "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
  confirmed: "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
  cancelled: "bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20",
  completed: "bg-neutral-50 text-neutral-600 border-neutral-100 dark:bg-neutral-500/10 dark:text-neutral-400 dark:border-neutral-500/20",
}

export function ReservationCard({ reservation, onClick, className }: ReservationCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card 
        onClick={onClick}
        className={cn(
          "rounded-[32px] border-none shadow-sm overflow-hidden cursor-pointer hover:shadow-xl transition-all", 
          className
        )}
      >
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div className="space-y-1">
              <h4 className="font-black text-xl tracking-tight leading-tight">{reservation.courtName}</h4>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">#{reservation.id.slice(-6).toUpperCase()}</p>
            </div>
            <Badge className={cn("rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest border", statusStyles[reservation.status])}>
              {reservation.status}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
              <Calendar className="w-4 h-4 text-primary" />
              {new Date(reservation.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              {reservation.startTime} - {reservation.endTime}
            </div>
            {reservation.userName && (
              <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                <User className="w-4 h-4 text-primary" />
                {reservation.userName}
              </div>
            )}
            <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              Indoor Arena
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-muted/30">
            <div className="flex items-center gap-1">
              <span className="text-xl font-black">₱{reservation.price || 0}</span>
              <span className="text-xs text-muted-foreground font-bold">Total</span>
            </div>
            <div className="flex items-center gap-1 text-primary text-sm font-black group">
              View Details
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
