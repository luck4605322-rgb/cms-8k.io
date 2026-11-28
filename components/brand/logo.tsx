import Image from 'next/image'
import { cn } from '@/lib/utils'

export function LinemeshMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/strong8k-logo.png"
      alt=""
      aria-hidden="true"
      width={36}
      height={36}
      priority
      className={cn('size-9 shrink-0 object-contain', className)}
    />
  )
}

export function LinemeshLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <LinemeshMark />
      <span className="text-lg font-semibold tracking-tight whitespace-nowrap text-foreground">
        Strong <span className="text-primary">8k</span>
      </span>
    </span>
  )
}
