import { useEffect, useRef } from 'react'

export function useAudio(depth: number, stratum: number) {
  const ctxRef = useRef<AudioContext | null>(null)
  const osc1Ref = useRef<OscillatorNode | null>(null)
  const osc2Ref = useRef<OscillatorNode | null>(null)
  const gain1Ref = useRef<GainNode | null>(null)
  const gain2Ref = useRef<GainNode | null>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const init = () => {
      if (startedRef.current) return
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
      const ctx = new AudioCtx()
      ctxRef.current = ctx

      const osc1 = ctx.createOscillator()
      const gain1 = ctx.createGain()
      osc1.type = 'sine'
      osc1.frequency.value = 40
      gain1.gain.value = 0
      osc1.connect(gain1)
      gain1.connect(ctx.destination)
      osc1.start()

      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = 'triangle'
      osc2.frequency.value = 800
      gain2.gain.value = 0
      osc2.connect(gain2)
      gain2.connect(ctx.destination)
      osc2.start()

      osc1Ref.current = osc1
      osc2Ref.current = osc2
      gain1Ref.current = gain1
      gain2Ref.current = gain2
      startedRef.current = true
    }

    window.addEventListener('click', init, { once: true })
    window.addEventListener('wheel', init, { once: true })

    return () => {
      window.removeEventListener('click', init)
      window.removeEventListener('wheel', init)
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close()
      }
    }
  }, [])

  useEffect(() => {
    if (!ctxRef.current || !gain1Ref.current || !gain2Ref.current || !osc1Ref.current || !osc2Ref.current) return
    
    const ctx = ctxRef.current
    const localDepth = depth % 100
    
    let freq1 = 40
    let freq2 = 800
    let vol1 = 0.1
    let vol2 = 0.05

    if (stratum === 0) {
      freq1 = 30 + localDepth * 0.2
      freq2 = 120
      vol1 = 0.15
      vol2 = 0.02
    } else if (stratum === 1) {
      freq1 = 60
      freq2 = 250 + localDepth * 2
      vol1 = 0.08
      vol2 = 0.06
    } else if (stratum === 2) {
      freq1 = 110
      freq2 = 440 + Math.sin(localDepth * 0.1) * 50
      vol1 = 0.05
      vol2 = 0.08
    } else if (stratum === 3) {
      freq1 = 220
      freq2 = 880 + localDepth * 5
      vol1 = 0.03
      vol2 = 0.1
    } else {
      freq1 = 440 + Math.random() * 10
      freq2 = 1760 + Math.random() * 100
      vol1 = 0.02
      vol2 = 0.12
    }

    const t = ctx.currentTime
    osc1Ref.current.frequency.setTargetAtTime(freq1, t, 0.5)
    osc2Ref.current.frequency.setTargetAtTime(freq2, t, 0.5)
    gain1Ref.current.gain.setTargetAtTime(vol1, t, 0.5)
    gain2Ref.current.gain.setTargetAtTime(vol2, t, 0.5)

  }, [depth, stratum])
}

