'use client'

import { useEffect, useRef } from 'react'
import { createNoise2D } from 'simplex-noise'

interface ZoomCanvasProps {
  onStratumChange?: (stratum: number, cycle: number) => void
  onDepthChange?: (depth: number) => void
  terrariumActive?: boolean
}

const noise2D = createNoise2D()
const SPEEDS = [1, 5, 25, 125, 625]

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  hue: number
  targetX?: number
  targetY?: number
}

interface Anomaly {
  x: number
  y: number
  strength: number
  life: number
  type: number
}

export default function ZoomCanvas({ onStratumChange, onDepthChange, terrariumActive }: ZoomCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const depthRef = useRef(0)
  const stratumRef = useRef(0)
  const cycleRef = useRef(0)
  const animationRef = useRef<number | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const anomaliesRef = useRef<Anomaly[]>([])
  const evolutionRef = useRef(0)
  const lastTimeRef = useRef(0)
  const lastDepthReportRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const init = (s: number) => {
      const count = s === 0 ? 30 : s === 4 ? 300 : 100
      const p: Particle[] = []
      for (let i = 0; i < count; i++) {
        p.push({
          x: (Math.random() - 0.5) * 2,
          y: (Math.random() - 0.5) * 2,
          vx: 0,
          vy: 0,
          size: s === 0 ? 0.4 : 0.15,
          hue: Math.random() * 60 + s * 60,
          targetX: (Math.random() - 0.5) * 2,
          targetY: (Math.random() - 0.5) * 2
        })
      }
      particlesRef.current = p
    }

    init(0)

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const speed = 1.5 + depthRef.current * 0.005
      depthRef.current += e.deltaY * speed * 0.02
      if (depthRef.current < 0) depthRef.current = 0

      const newStratum = Math.min(Math.floor(depthRef.current / 100), 4)
      if (newStratum !== stratumRef.current) {
        if (stratumRef.current === 4 && newStratum === 0) cycleRef.current++
        stratumRef.current = newStratum
        init(newStratum)
        onStratumChange?.(newStratum, cycleRef.current)
      }
    }
    canvas.addEventListener('wheel', handleWheel, { passive: false })

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const cx = e.clientX - rect.left - canvas.width / 2
      const cy = e.clientY - rect.top - canvas.height / 2
      
      const scale = Math.pow(1.05, depthRef.current % 100)
      const worldX = cx / scale
      const worldY = cy / scale

      anomaliesRef.current.push({
        x: worldX,
        y: worldY,
        strength: 2,
        life: 100,
        type: stratumRef.current
      })
    }
    canvas.addEventListener('click', handleClick)

    const drawStratum = (s: number, w: number, h: number, t: number, scale: number) => {
      const viewRadius = (w / scale) * 0.4

      particlesRef.current.forEach(p => {
        if (!terrariumActive) {
          if (s === 0) {
            const angle = noise2D(p.x + evolutionRef.current, p.y) * Math.PI * 2
            p.vx += Math.cos(angle) * 0.0002 * t
            p.vy += Math.sin(angle) * 0.0002 * t
            p.vx *= 0.98; p.vy *= 0.98
          } else if (s === 1) {
            const angle = noise2D(p.x * 2 + evolutionRef.current * 5, p.y * 2) * Math.PI * 2
            p.vx += Math.cos(angle) * 0.001 * t
            p.vy += Math.sin(angle) * 0.001 * t
            p.vx *= 0.95; p.vy *= 0.95
          } else if (s === 2) {
            p.vx += (Math.random() - 0.5) * 0.005 * t
            p.vy += (Math.random() - 0.5) * 0.005 * t
            p.vx *= 0.8; p.vy *= 0.8
          } else if (s === 3) {
            const angle = Math.atan2(p.y, p.x)
            p.vx += -Math.sin(angle) * 0.002 * t
            p.vy += Math.cos(angle) * 0.002 * t
            p.vx += (Math.cos(angle) * 0.5 - p.x) * 0.01
            p.vy += (Math.sin(angle) * 0.5 - p.y) * 0.01
          } else {
            if (Math.random() < 0.05) {
              p.targetX = (Math.random() - 0.5) * 2
              p.targetY = (Math.random() - 0.5) * 2
            }
            if (p.targetX !== undefined && p.targetY !== undefined) {
              p.x += (p.targetX - p.x) * 0.1
              p.y += (p.targetY - p.y) * 0.1
            }
          }
        }

        anomaliesRef.current.forEach(a => {
          const dx = a.x - p.x
          const dy = a.y - p.y
          const dist = Math.sqrt(dx * dx + dy * dy) + 0.1
          if (dist < 1.5) {
            if (a.type === 0) {
               p.vx += (dx / dist) * 0.005 * t * a.strength
               p.vy += (dy / dist) * 0.005 * t * a.strength
            } else if (a.type === 1) {
               p.vx -= (dx / dist) * 0.01 * t * a.strength
               p.vy -= (dy / dist) * 0.01 * t * a.strength
            } else if (a.type === 2) {
               p.hue = (p.hue + 5) % 360
            } else if (a.type === 4) {
               p.x += dx * 0.05
               p.y += dy * 0.05
            }
          }
        })

        p.x += p.vx
        p.y += p.vy

        if (p.x > viewRadius) p.x -= viewRadius * 2
        if (p.x < -viewRadius) p.x += viewRadius * 2
        if (p.y > viewRadius) p.y -= viewRadius * 2
        if (p.y < -viewRadius) p.y += viewRadius * 2

        if (s === 0) {
          ctx.globalCompositeOperation = 'source-over'
          ctx.shadowBlur = 10 / scale
          ctx.fillStyle = `hsla(${200 + p.hue}, 70%, 50%, 0.8)`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        } else if (s === 1) {
          ctx.shadowBlur = 0
          ctx.strokeStyle = `hsla(${120 + p.hue}, 60%, 40%, 0.6)`
          ctx.lineWidth = 2 / scale
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x - p.vx * 500, p.y - p.vy * 500)
          ctx.stroke()
        } else if (s === 2) {
          ctx.shadowBlur = 0
          ctx.fillStyle = `hsla(${320 + p.hue}, 80%, 60%, 0.4)`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * (1 + Math.random() * 0.5), 0, Math.PI * 2)
          ctx.fill()
        } else if (s === 3) {
          ctx.shadowBlur = 0
          ctx.strokeStyle = '#4cc9f0'
          ctx.lineWidth = 1 / scale
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.lineTo(p.x, p.y)
          ctx.stroke()
          ctx.fillStyle = '#f72585'
          ctx.fillRect(p.x - 2 / scale, p.y - 2 / scale, 4 / scale, 4 / scale)
        } else {
          ctx.globalCompositeOperation = 'lighter'
          ctx.shadowBlur = 0
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.random()})`
          ctx.fillRect(p.x, p.y, 2 / scale, 2 / scale)
        }
      })

      anomaliesRef.current.forEach(a => {
        ctx.globalCompositeOperation = 'lighter'
        ctx.fillStyle = `rgba(255, 200, 100, ${a.life / 100})`
        ctx.beginPath()
        ctx.arc(a.x, a.y, 0.1 * a.strength, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    const render = () => {
      const now = performance.now()
      const dt = Math.min(now - lastTimeRef.current, 50)
      lastTimeRef.current = now

      if (now - lastDepthReportRef.current > 100) {
        onDepthChange?.(depthRef.current)
        lastDepthReportRef.current = now
      }

      const w = canvas.width
      const h = canvas.height
      const localDepth = depthRef.current % 100
      const s = stratumRef.current

      if (!terrariumActive) {
        evolutionRef.current += (dt * 0.0001) * SPEEDS[s]
      }

      const isTransitioning = localDepth > 80
      let alphaCurrent = 1
      let alphaNext = 0
      let scaleNext = 1
      
      if (isTransitioning) {
        const t = (localDepth - 80) / 20
        alphaCurrent = 1 - t
        alphaNext = t
        scaleNext = Math.pow(1.05, localDepth - 100)
      }

      const scaleCurrent = Math.pow(1.05, localDepth)
      
      if (s === 0) {
        ctx.fillStyle = 'rgba(11, 19, 43, 0.2)'
        ctx.fillRect(0, 0, w, h)
      } else {
        ctx.fillStyle = '#000000'
        ctx.fillRect(0, 0, w, h)
      }

      ctx.save()
      ctx.globalAlpha = alphaCurrent
      ctx.translate(w / 2, h / 2)
      ctx.scale(scaleCurrent, scaleCurrent)
      if (s === 4) ctx.rotate(Math.sin(now * 0.001) * 0.1)
      drawStratum(s, w, h, dt, scaleCurrent)
      ctx.restore()

      if (isTransitioning) {
        const nextS = (s + 1) % 5
        ctx.save()
        ctx.globalAlpha = alphaNext
        ctx.translate(w / 2, h / 2)
        ctx.scale(scaleNext, scaleNext)
        if (nextS === 4) ctx.rotate(Math.sin(now * 0.001) * 0.1)
        drawStratum(nextS, w, h, dt, scaleNext)
        ctx.restore()
      }

      if (terrariumActive) {
        ctx.strokeStyle = '#f72585'
        ctx.lineWidth = 4
        ctx.strokeRect(20, 20, w - 40, h - 40)
        ctx.fillStyle = 'rgba(247, 37, 133, 0.1)'
        ctx.fillRect(20, 20, w - 40, h - 40)
      }

      const vignette = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.8)
      vignette.addColorStop(0, 'rgba(0,0,0,0)')
      vignette.addColorStop(1, 'rgba(0,0,0,0.8)')
      ctx.fillStyle = vignette
      ctx.fillRect(0, 0, w, h)

      animationRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('wheel', handleWheel)
      canvas.removeEventListener('click', handleClick)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [onStratumChange, onDepthChange, terrariumActive])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full cursor-crosshair"
      style={{ imageRendering: 'auto' }}
    />
  )
}
