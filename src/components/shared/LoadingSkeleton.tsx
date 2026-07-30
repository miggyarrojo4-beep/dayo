import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-4 p-6 bg-card rounded-[32px] border border-muted/20", className)}>
      <div className="flex justify-between items-start">
        <Skeleton className="h-20 w-20 rounded-2xl" />
        <Skeleton className="h-8 w-24 rounded-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-8 w-3/4 rounded-lg" />
        <Skeleton className="h-4 w-full rounded-lg" />
        <Skeleton className="h-4 w-5/6 rounded-lg" />
      </div>
      <div className="pt-4 flex justify-between items-center">
        <Skeleton className="h-10 w-28 rounded-xl" />
        <Skeleton className="h-10 w-10 rounded-full" />
      </div>
    </div>
  )
}

export function TableRowSkeleton() {
  return (
    <div className="flex items-center space-x-4 py-4 px-6 border-b border-muted/10">
      <Skeleton className="h-12 w-12 rounded-xl" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-48 rounded-lg" />
        <Skeleton className="h-3 w-32 rounded-lg opacity-50" />
      </div>
      <Skeleton className="h-8 w-24 rounded-full" />
      <Skeleton className="h-8 w-8 rounded-lg" />
    </div>
  )
}

export function StatsSkeleton() {
  return (
    <div className="p-6 bg-card rounded-[32px] space-y-6">
      <div className="flex justify-between">
        <Skeleton className="h-12 w-12 rounded-2xl" />
        <Skeleton className="h-6 w-12 rounded-lg" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-24 rounded-lg opacity-50" />
        <Skeleton className="h-10 w-32 rounded-xl" />
      </div>
    </div>
  )
}
