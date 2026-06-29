'use client'

import { useEffect, useRef } from 'react'
import { createNoise2D } from 'simplex-noise'

interface ZoomCanvasProps {
  onStratumChange?: (stratum: number, cycle: number) => void
}

const noise2D = createNoise2D()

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
      const speed = 1.5 + depthRef.current * 0.005
      depthRef.current += e.deltaY * speed * 0.02
      
      if (depthRef.current < 0) depthRef.current = 0

      const newStratum = Math.min(Math.floor(depthRef.current / 100), 4)
      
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
      
      const localDepth = depthRef.current % 100
      const s = stratumRef.current
      
      const scale = Math.pow(1.08, localDepth)
      
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, w, h)
      
      ctx.save()
      ctx.translate(w / 2, h / 2)
      ctx.rotate(t * 0.00005)
      ctx.scale(scale, scale)
      
      const viewW = w / scale
      const viewH = h / scale
      
      if (s === 0) {
        ctx.strokeStyle = '#005f73'
        ctx.lineWidth = 2 / scale
        const step = 50
        for (let x = -viewW / 2; x < viewW / 2; x += step) {
          for (let y = -viewH / 2; y < viewH / 2; y += step) {
            const n = (noise2D(x * 0.005, y * 0.005) + 1) / 2
            if (n > 0.5) {
              ctx.fillStyle = `rgba(15, 76, 117, ${n})`
              ctx.fillRect(x, y, step * 0.9, step * 0.9)
            }
          }
        }
      } else if (s === 1) {
        const step = 20
        for (let x = -viewW / 2; x < viewW / 2; x += step) {
          for (let y = -viewH / 2; y < viewH / 2; y += step) {
            const n = noise2D(x * 0.02, y * 0.02)
            if (n > 0.2) {
              ctx.strokeStyle = '#2d6a4f'
              ctx.lineWidth = 1 / scale
              ctx.beginPath()
              ctx.moveTo(x, y)
              ctx.lineTo(x + Math.sin(t * 0.002 + x) * 2, y - 10 * n)
              ctx.stroke()
            }
          }
        }
      } else if (s === 2) {
        const step = 30
        for (let x = -viewW / 2; x < viewW / 2; x += step) {
          for (let y = -viewH / 2; y < viewH / 2; y += step) {
            const n = (noise2D(x * 0.01 + t * 0.0005, y * 0.01) + 1) / 2
            ctx.fillStyle = `rgba(214, 25, 93, ${n * 0.6})`
            ctx.beginPath()
            ctx.arc(x + Math.sin(t * 0.003) * 5, y + Math.cos(t * 0.003) * 5, 10 * n, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      } else if (s === 3) {
        ctx.strokeStyle = '#4cc9f0'
        ctx.lineWidth = 1 / scale
        for (let i = 0; i < 50; i++) {
          const angle = (i / 50) * Math.PI * 2 + t * 0.0005
          const rad = 50 + Math.sin(t * 0.002 + i) * 20
          const x = Math.cos(angle) * rad
          const y = Math.sin(angle) * rad
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.lineTo(x, y)
          ctx.stroke()
          ctx.fillStyle = '#7209b7'
          ctx.fillRect(x - 2, y - 2, 4, 4)
        }
      } else {
        const imageData = ctx.createImageData(viewW, viewH)
        const data = imageData.data
        for (let i = 0; i < data.length; i += 4) {
          const v = Math.random() * 255
          data[i] = v
          data[i + 1] = v
          data[i + 2] = v
          data[i + 3] = Math.random() * 100
        }
        ctx.putImageData(imageData, -viewW / 2, -viewH / 2)
      }
      
      ctx.restore()
      
      const vignette = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.8)
      vignette.addColorStop(0, 'rgba(0,0,0,0)')
      vignette.addColorStop(1, 'rgba(0,0,0,0.9)')
      ctx.fillStyle = vignette
      ctx.fillRect(0, 0, w, h)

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
      style={{ imageRendering: 'auto' }}
    />
  )
}
