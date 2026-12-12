
import React, { useEffect, useState } from 'react'

function BootScreen() {
  const [visible, setVisible] = useState(true)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('adil-sys-booted')) {
      setVisible(false)
      return
    }

    const timer = setTimeout(() => {
      setExiting(true)

      setTimeout(() => {
        sessionStorage.setItem('adil-sys-booted', 'true')
        setVisible(false)
      }, 700)

    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#080E1B] flex flex-col items-center justify-center transition-opacity duration-700 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >

      <h1 className="text-4xl font-bold tracking-[0.3em] text-[#39A9FF] mb-3">
        ADIL.SYS
      </h1>

      <p className="text-xs tracking-[0.3em] text-[#91A5C5] mb-12">
        SYSTEM INITIALIZATION
      </p>

      <div className="w-72 space-y-3 font-mono text-xs">

        <p className="text-[#39A9FF] animate-pulse">
          &gt; INITIALIZING CORE SYSTEMS...
        </p>

        <p className="text-[#39A9FF] animate-pulse [animation-delay:300ms]">
          &gt; LOADING DEVELOPER PROFILE...
        </p>

        <p className="text-[#39A9FF] animate-pulse [animation-delay:600ms]">
          &gt; SCANNING TECHNOLOGY STACK...
        </p>

        <p className="text-[#39A9FF] animate-pulse [animation-delay:900ms]">
          &gt; ESTABLISHING CONNECTION...
        </p>

      </div>

      <div className="w-72 h-1 bg-[#1B304D] rounded-full mt-10 overflow-hidden">
        <div className="h-full bg-[#39A9FF] rounded-full animate-boot-progress"></div>
      </div>

      <p className="text-green-400 text-sm tracking-[0.3em] mt-8 animate-pulse">
        SYSTEM ONLINE
      </p>

    </div>
  )
}

export default BootScreen
