import { useId } from 'react'
import { cn } from '@/lib/utils'

export function LinemeshMark({ className }: { className?: string }) {
  const gradientId = useId()
  const stroke = `url(#${gradientId})`

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      shapeRendering="geometricPrecision"
      className={cn('size-8 shrink-0', className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="2" x2="0" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#E3A93F" />
          <stop offset="0.55" stopColor="#FCD98E" />
          <stop offset="1" stopColor="#A86A2A" />
        </linearGradient>
      </defs>
      <g stroke={stroke} strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 9.5 8.5 5.2M16 9.5 21.3 3" strokeWidth="2" />
        <rect x="3.5" y="9.5" width="22" height="19" rx="4" strokeWidth="2.4" />
        <path d="M28.6 12.5v13" strokeWidth="2.2" />
        <circle cx="10.8" cy="15.6" r="2.4" strokeWidth="2.1" />
        <circle cx="10.8" cy="21.8" r="2.9" strokeWidth="2.1" />
        <path d="M16.6 13v11.6M21.8 13l-4.6 5.6 4.9 6" strokeWidth="2.3" />
      </g>
      <g fill={stroke}>
        <circle cx="8.2" cy="4.9" r="1.7" />
        <circle cx="21.6" cy="2.7" r="1.7" />
      </g>
    </svg>
  )
}

export function LinemeshLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-2', className)}>
      <LinemeshMark />
      <span className="text-lg font-semibold tracking-tight whitespace-nowrap text-foreground">
        Strong <span className="text-primary">8k</span>
      </span>
    </span>
  )
}
