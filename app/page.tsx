'use client'

import { useState } from 'react'
import ZoomCanvas from '@/components/ZoomCanvas'

export default function Home() {
  const [stratum, setStratum] = useState(0)
  const [cycle, setCycle] = useState(0)

  const stratumNames = [
    'Planetary (Macro)',
    'Ecological (Meso)',
    'Biological (Micro)',
    'Cellular (Nano)',
    'Quantum (Subatomic)'
  ]

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">
      <ZoomCanvas 
        onStratumChange={(s, c) => {
          setStratum(s)
          setCycle(c)
        }} 
      />
      
      <div className="fixed top-4 left-4 text-white font-mono text-sm pointer-events-none">
        <div className="bg-black/50 p-4 rounded backdrop-blur-sm">
          <div>Stratum: {stratumNames[stratum]}</div>
          <div>Cycle: {cycle}</div>
          <div className="mt-2 text-xs text-gray-400">
            Scroll to zoom
          </div>
        </div>
      </div>
    </main>
  )
}


