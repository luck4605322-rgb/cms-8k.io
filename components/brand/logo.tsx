import { cn } from '@/lib/utils'

export function LinemeshMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn('size-7 shrink-0', className)}
    >
      <path d="M7 25 25 7" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M7 7v18h18"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="1.75" fill="var(--primary)" />
      <circle cx="7" cy="7" r="2.5" fill="var(--primary)" />
      <circle cx="25" cy="25" r="2.5" fill="var(--primary)" />
      <circle cx="25" cy="7" r="2.5" fill="var(--primary)" />
      <circle cx="7" cy="25" r="3" fill="var(--foreground)" />
    </svg>
  )
}

export function LinemeshLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LinemeshMark />
      <span className="text-lg font-semibold tracking-tight whitespace-nowrap text-foreground">
        Strong <span className="text-primary">8k</span>
      </span>
    </span>
  )
}
