import React from 'react'

function HUD_Status() {
  return (

    <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-[#101C32] border border-[#39A9FF]/50 rounded-full shadow-[0_0_15px_rgba(57,169,255,0.2)]">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
        <span className="text-xs font-semibold tracking-widest text-[#39A9FF]">
            IDENTITY VERIFIED
        </span>
    </div>
  )
}

export default HUD_Status
