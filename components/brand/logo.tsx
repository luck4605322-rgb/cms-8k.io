import { cn } from '@/lib/utils'

const meshNodes: [number, number][] = [
  [16, 6],
  [26, 6],
  [6, 16],
  [16, 16],
  [26, 16],
  [16, 26],
]

const anchorNodes: [number, number][] = [
  [6, 6],
  [6, 26],
  [26, 26],
]

export function LinemeshMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn('size-7 shrink-0', className)}
    >
      <path
        d="M6 16 16 6M6 26 26 6M16 26 26 16"
        stroke="var(--primary)"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 6v20h20"
        stroke="var(--primary)"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {meshNodes.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="var(--primary)" />
      ))}
      {anchorNodes.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.75" fill="var(--foreground)" />
      ))}
    </svg>
  )
}

export function LinemeshLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LinemeshMark />
      <span className="text-lg font-semibold tracking-tight whitespace-nowrap text-foreground">
        Line<span className="text-primary">mesh</span>
      </span>
    </span>
  )
}
