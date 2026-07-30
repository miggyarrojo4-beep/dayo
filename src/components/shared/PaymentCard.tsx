import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface PaymentCardProps {
  payment: {
    id: string
    amount: number
    method: string
    status: 'pending' | 'verified' | 'rejected'
    date: string
    referenceNo?: string
  }
  className?: string
}

export function PaymentCard({ payment, className }: PaymentCardProps) {
  const statusConfig = {
    pending: { icon: Clock, color: "text-amber-500 bg-amber-50 dark:bg-amber-500/10", label: "Pending Verification" },
    verified: { icon: CheckCircle2, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10", label: "Payment Verified" },
    rejected: { icon: AlertCircle, color: "text-rose-500 bg-rose-50 dark:bg-rose-500/10", label: "Payment Rejected" },
  }

  const config = statusConfig[payment.status]

  return (
    <Card className={cn("rounded-3xl border-none shadow-sm bg-card overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", config.color)}>
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Transaction ID</p>
              <p className="font-bold">#{payment.id.toUpperCase()}</p>
            </div>
          </div>
          <Badge className={cn("rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.1em] border-none", config.color)}>
            {config.label}
          </Badge>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-muted/30">
            <span className="text-sm font-bold text-muted-foreground">Amount Paid</span>
            <span className="text-xl font-black">₱{payment.amount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-muted/30">
            <span className="text-sm font-bold text-muted-foreground">Method</span>
            <span className="text-sm font-black uppercase tracking-widest">{payment.method}</span>
          </div>
          {payment.referenceNo && (
            <div className="flex justify-between items-center py-3">
              <span className="text-sm font-bold text-muted-foreground">Reference No.</span>
              <span className="text-sm font-black">{payment.referenceNo}</span>
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 text-center">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            Logged on {new Date(payment.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
