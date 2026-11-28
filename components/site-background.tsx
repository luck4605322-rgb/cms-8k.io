'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number; r: number }
type Mote = { x: number; y: number; vy: number; r: number; phase: number }

const LINK_DISTANCE = 150

export function SiteBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let width = 0
    let height = 0
    let nodes: Node[] = []
    let motes: Mote[] = []
    let last = 0

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const area = width * height
      const nodeCount = Math.max(18, Math.min(56, Math.round(area / 32000)))
      const moteCount = Math.max(10, Math.min(28, Math.round(area / 70000)))

      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: Math.random() * 1.2 + 0.6,
      }))
      motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(Math.random() * 0.12 + 0.04),
        r: Math.random() * 1.8 + 0.8,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      const span = Math.max(width, height)
      for (let k = 0; k < 2; k++) {
        const t = time / 26000 + k * Math.PI
        const gx = width * (0.5 + Math.cos(t) * 0.32)
        const gy = height * (0.5 + Math.sin(t * 0.8) * 0.28)
        const radius = span * 0.38
        const flow = ctx.createRadialGradient(gx, gy, 0, gx, gy, radius)
        flow.addColorStop(0, 'rgba(226, 184, 110, 0.07)')
        flow.addColorStop(1, 'rgba(226, 184, 110, 0)')
        ctx.fillStyle = flow
        ctx.fillRect(gx - radius, gy - radius, radius * 2, radius * 2)
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(201, 168, 106, ${(1 - dist / LINK_DISTANCE) * 0.16})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      ctx.fillStyle = 'rgba(214, 186, 128, 0.45)'
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const m of motes) {
        const alpha = 0.12 + Math.sin(time / 1800 + m.phase) * 0.08
        const glow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 6)
        glow.addColorStop(0, `rgba(236, 196, 120, ${alpha})`)
        glow.addColorStop(1, 'rgba(236, 196, 120, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r * 6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const step = (time: number) => {
      frame = requestAnimationFrame(step)
      // ~30fps is plenty for slow drift and halves the CPU cost.
      if (time - last < 33) return
      last = time

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = width + 20
        else if (n.x > width + 20) n.x = -20
        if (n.y < -20) n.y = height + 20
        else if (n.y > height + 20) n.y = -20
      }
      for (const m of motes) {
        m.y += m.vy
        m.x += Math.sin(time / 4000 + m.phase) * 0.08
        if (m.y < -20) {
          m.y = height + 20
          m.x = Math.random() * width
        }
      }
      draw(time)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      if (motionQuery.matches) {
        draw(0)
        return
      }
      frame = requestAnimationFrame(step)
    }

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(frame)
      else start()
    }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        seed()
        start()
      }, 150)
    }

    seed()
    start()
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    motionQuery.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery.removeEventListener('change', start)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Image
        src="/images/bg-flow.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-background/[0.685]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,12,15,0.4)_75%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full opacity-70" />
    </div>
  )
}
