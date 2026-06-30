'use client'

import { useState, useEffect } from 'react'
import ZoomCanvas from '@/components/ZoomCanvas'

export default function Home() {
  const [stratum, setStratum] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [terrarium, setTerrarium] = useState(false)
  const [depthOffset, setDepthOffset] = useState(0)

  useEffect(() => {
    setDepthOffset(Math.floor(Math.random() * 10))
  }, [])

  const stratumNames = [
    'PLANETARY',
    'ECOLOGICAL',
    'BIOLOGICAL',
    'CELLULAR',
    'QUANTUM'
  ]

  const handleSnapshot = () => {
    const seed = Math.random().toString(36).substring(7)
    console.log(`[CARTOGRAPHER] Snapshot saved: Stratum ${stratum}, Cycle ${cycle}, Seed: ${seed}`)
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
      
      <div className="fixed top-8 left-8 text-white font-mono text-xs pointer-events-none tracking-widest">
        <div className="border-l-2 border-cyan-500 pl-4 bg-black/20 backdrop-blur-md p-4 rounded-r">
          <div className="text-cyan-400 text-[10px] uppercase opacity-70">Current Stratum</div>
          <div className="text-xl font-bold mb-2">{stratumNames[stratum]}</div>
          <div className="flex gap-6 text-gray-400">
            <span>CYCLE: {cycle}</span>
            <span>DEPTH: {stratum * 100 + depthOffset}</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 flex flex-col gap-3 pointer-events-auto">
        <button 
          onClick={handleSnapshot}
          className="bg-black/40 hover:bg-white/10 border border-white/20 text-white px-6 py-3 rounded-full font-mono text-xs uppercase tracking-wider transition-all backdrop-blur-md"
        >
          Capture State
        </button>
        <button 
          onClick={() => setTerrarium(!terrarium)}
          className={`${terrarium ? 'bg-pink-500/20 border-pink-500 text-pink-400' : 'bg-black/40 border-white/20'} border text-white px-6 py-3 rounded-full font-mono text-xs uppercase tracking-wider transition-all backdrop-blur-md`}
        >
          {terrarium ? 'Disengage Terrarium' : 'Engage Terrarium'}
        </button>
      </div>
      
      <div className="fixed top-8 right-8 text-white/30 font-mono text-[10px] pointer-events-none text-right">
        APEIRON ENGINE v1.0<br/>
        INFINITE SPATIAL DEPTH
      </div>
    </main>
  )
}
