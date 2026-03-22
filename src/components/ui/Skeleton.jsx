export default function Skeleton({ className = '', ...props }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-gray-700/50 ${className}`}
      {...props}
    />
  )
}

export function PlayerCardSkeleton() {
  return (
    <div className="rounded-2xl bg-dark-card/80 border border-gray-700/30 p-6">
      <Skeleton className="aspect-square w-full rounded-xl mb-4" />
      <Skeleton className="h-5 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2 mb-4" />
      <div className="flex gap-4">
        <Skeleton className="h-4 flex-1" />
        <Skeleton className="h-4 flex-1" />
      </div>
    </div>
  )
}
