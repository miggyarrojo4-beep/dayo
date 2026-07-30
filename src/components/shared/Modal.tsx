import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

interface ModalProps {
  trigger?: React.ReactNode
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
  isOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  showClose?: boolean
}

export function Modal({
  trigger,
  title,
  description,
  children,
  footer,
  isOpen,
  onOpenChange,
  className,
  showClose = true,
}: ModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className={cn("rounded-[40px] p-0 overflow-hidden border-none shadow-3xl bg-card max-w-2xl", className)}>
        <DialogHeader className="p-10 pb-4">
          <div className="flex justify-between items-start">
            <div className="space-y-3">
              <DialogTitle className="text-4xl font-black tracking-tighter leading-tight">{title}</DialogTitle>
              {description && (
                <DialogDescription className="text-muted-foreground font-medium text-lg">
                  {description}
                </DialogDescription>
              )}
            </div>
          </div>
        </DialogHeader>
        
        <div className="px-10 pb-10">
          {children}
        </div>

        {footer && (
          <DialogFooter className="p-10 pt-0 bg-muted/30 flex items-center justify-between">
            {footer}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
