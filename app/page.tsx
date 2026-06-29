'use client'

import { useState } from 'react'
import ZoomCanvas from '@/components/ZoomCanvas'

export default function Home() {
  const [stratum, setStratum] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [terrarium, setTerrarium] = useState(false)

  const stratumNames = [
    'Planetary (Macro)',
    'Ecological (Meso)',
    'Biological (Micro)',
    'Cellular (Nano)',
    'Quantum (Subatomic)'
  ]

  const handleSnapshot = () => {
    const seed = Math.random().toString(36).substring(7)
    console.log(`[CARTOGRAPHER] Snapshot saved: Stratum ${stratum}, Cycle ${cycle}, Seed: ${seed}`)
    alert(`Snapshot saved to console!\nSeed: ${seed}`)
  }

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">
      <ZoomCanvas 
        onStratumChange={(s, c) => {
          setStratum(s)
          setCycle(c)
        }} 
        terrariumActive={terrarium}
      />
      
      <div className="fixed top-4 left-4 text-white font-mono text-sm pointer-events-none">
        <div className="bg-black/50 p-4 rounded backdrop-blur-sm">
          <div>Stratum: {stratumNames[stratum]}</div>
          <div>Cycle: {cycle}</div>
          <div className="mt-2 text-xs text-gray-400">
            Scroll to zoom | Click to drop anomaly
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 right-4 flex gap-2 pointer-events-auto">
        <button 
          onClick={handleSnapshot}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-mono text-sm transition-colors"
        >
          📸 Snapshot
        </button>
        <button 
          onClick={() => setTerrarium(!terrarium)}
          className={`${terrarium ? 'bg-pink-600 hover:bg-pink-700' : 'bg-gray-600 hover:bg-gray-700'} text-white px-4 py-2 rounded font-mono text-sm transition-colors`}
        >
          🧫 Terrarium {terrarium ? 'ON' : 'OFF'}
        </button>
      </div>
    </main>
  )
}
