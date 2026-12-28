import { useEffect, useRef } from 'react'

/** The original floating network, now reaching for the pointer. */
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const stop = new AbortController()
    const mouse = { x: -999, y: -999 }
    let dots: { x: number; y: number; vx: number; vy: number; r: number; o: number }[] = []
    let raf = 0
    let w = 0
    let h = 0

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5)
      const wide = innerWidth !== w
      w = innerWidth
      h = innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (wide) dots = Array.from({ length: Math.min(85, Math.round((w * h) / 15000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45, r: Math.random() * 1.7 + 0.7, o: Math.random() * 0.5 + 0.25,
      }))
      if (calm) draw()
    }

    const line = (x: number, y: number, x2: number, y2: number, a: number) => {
      ctx.strokeStyle = `rgba(0,217,255,${a})`
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      dots.forEach((d, i) => {
        d.x = (d.x + d.vx + w) % w
        d.y = (d.y + d.vy + h) % h
        const m = Math.hypot(mouse.x - d.x, mouse.y - d.y)
        if (m < 190) {
          line(d.x, d.y, mouse.x, mouse.y, 0.4 * (1 - m / 190))
          if (m > 70) { d.x += (mouse.x - d.x) * 0.004; d.y += (mouse.y - d.y) * 0.004 }
        }
        ctx.fillStyle = `rgba(0,217,255,${d.o})`
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill()
        for (let j = i + 1; j < dots.length; j++) {
          const e = dots[j]
          const s = Math.hypot(e.x - d.x, e.y - d.y)
          if (s < 135) line(d.x, d.y, e.x, e.y, 0.16 * (1 - s / 135))
        }
      })
    }
    const loop = () => { draw(); raf = requestAnimationFrame(loop) }

    const on = { signal: stop.signal, passive: true }
    addEventListener('resize', size, on)
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY } }, on)
    document.documentElement.addEventListener('pointerleave', () => { mouse.x = -999 }, on)
    size()
    if (!calm) loop()
    return () => { stop.abort(); cancelAnimationFrame(raf) }
  }, [])

  return <canvas ref={ref} className="particles" aria-hidden />
}
