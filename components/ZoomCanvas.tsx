'use client'

import { useEffect, useRef } from 'react'

interface ZoomCanvasProps {
  onStratumChange?: (stratum: number, cycle: number) => void
}

function drawMacro(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, depth: number) {
  ctx.fillStyle = '#0b132b'
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.scale(1 + depth * 0.05, 1 + depth * 0.05)
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = `rgba(76, 175, 80, ${0.1 + (i % 3) * 0.1})`
    ctx.beginPath()
    ctx.arc(Math.sin(t * 0.0005 + i * 1.2) * w * 0.3, Math.cos(t * 0.0003 + i * 0.8) * h * 0.3, 150 + i * 40, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function drawMeso(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, depth: number) {
  ctx.fillStyle = '#1b4332'
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.scale(1 + depth * 0.05, 1 + depth * 0.05)
  ctx.strokeStyle = '#52b788'
  ctx.lineWidth = 2
  for (let i = 0; i < 50; i++) {
    ctx.beginPath()
    let x = (i * 37) % w - w / 2
    let y = (i * 53) % h - h / 2
    ctx.moveTo(x, y)
    ctx.lineTo(x + Math.sin(t * 0.001 + i) * 50, y + 100)
    ctx.stroke()
  }
  ctx.restore()
}

function drawMicro(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, depth: number) {
  ctx.fillStyle = '#3a0ca3'
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.scale(1 + depth * 0.05, 1 + depth * 0.05)
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = `rgba(247, 37, 133, ${0.3 + Math.sin(t * 0.002 + i) * 0.2})`
    ctx.beginPath()
    ctx.arc(Math.cos(i * 0.5) * 200, Math.sin(i * 0.7) * 200, 30 + Math.sin(t * 0.003 + i) * 10, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function drawNano(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, depth: number) {
  ctx.fillStyle = '#10002b'
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.scale(1 + depth * 0.05, 1 + depth * 0.05)
  ctx.strokeStyle = '#4cc9f0'
  ctx.lineWidth = 1
  for (let i = 0; i < 40; i++) {
    let x = Math.cos(i * 0.8 + t * 0.001) * (100 + i * 5)
    let y = Math.sin(i * 0.8 + t * 0.001) * (100 + i * 5)
    ctx.beginPath()
    ctx.arc(x, y, 15, 0, Math.PI * 2)
    ctx.stroke()
    if (i > 0) {
      let px = Math.cos((i - 1) * 0.8 + t * 0.001) * (100 + (i - 1) * 5)
      let py = Math.sin((i - 1) * 0.8 + t * 0.001) * (100 + (i - 1) * 5)
      ctx.moveTo(x, y)
      ctx.lineTo(px, py)
      ctx.stroke()
    }
  }
  ctx.restore()
}

function drawQuantum(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, depth: number) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.scale(1 + depth * 0.05, 1 + depth * 0.05)
  for (let i = 0; i < 200; i++) {
    let x = Math.random() * w - w / 2
    let y = Math.random() * h - h / 2
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.random()})`
    ctx.fillRect(x, y, Math.random() * 3, Math.random() * 3)
  }
  ctx.restore()
}

export default function ZoomCanvas({ onStratumChange }: ZoomCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const depthRef = useRef(0)
  const stratumRef = useRef(0)
  const cycleRef = useRef(0)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const zoomSpeed = 2 + depthRef.current * 0.01
      depthRef.current += e.deltaY * zoomSpeed * 0.01
      
      if (depthRef.current < 0) depthRef.current = 0

      let newStratum = Math.min(Math.floor(depthRef.current / 100), 4)
      
      if (newStratum !== stratumRef.current) {
        if (stratumRef.current === 4 && newStratum === 0) {
          cycleRef.current++
        }
        stratumRef.current = newStratum
        onStratumChange?.(newStratum, cycleRef.current)
      }
    }

    canvas.addEventListener('wheel', handleWheel, { passive: false })

    const render = () => {
      const w = canvas.width
      const h = canvas.height
      const t = performance.now()
      let localDepth = depthRef.current % 100
      let s = stratumRef.current

      if (s === 0) drawMacro(ctx, w, h, t, localDepth)
      else if (s === 1) drawMeso(ctx, w, h, t, localDepth)
      else if (s === 2) drawMicro(ctx, w, h, t, localDepth)
      else if (s === 3) drawNano(ctx, w, h, t, localDepth)
      else drawQuantum(ctx, w, h, t, localDepth)

      animationRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('wheel', handleWheel)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [onStratumChange])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full cursor-crosshair"
      style={{ imageRendering: 'crisp-edges' }}
    />
  )
}
