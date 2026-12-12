import React from 'react'

function HUD_Diagnostic() {
  return (
    <div className="absolute bottom-14 right-4 z-20 text-[10px] font-mono tracking-widest text-[#91A5C5]">
        <p className="text-[#39A9FF] mb-1">DIAGNOSTICS</p>

        <p>CORE: <span className="text-green-400">ACTIVE</span></p>

        <p>UI: <span className="text-green-400">STABLE</span></p>
    </div>
  )
}

export default HUD_Diagnostic
