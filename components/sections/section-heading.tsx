import { cn } from '@/lib/utils'

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  className,
}: {
  id?: string
  eyebrow: string
  title: string
  subtitle?: string
  className?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-3', className)}>
      <p className="font-mono text-xs font-medium tracking-widest text-primary uppercase">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="text-base leading-relaxed text-pretty text-muted-foreground">{subtitle}</p>}
    </div>
  )
}
