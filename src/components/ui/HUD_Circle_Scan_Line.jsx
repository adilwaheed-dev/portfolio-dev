import React from 'react'

function HUD_Circle_Scan_Line() {
  return (
    <div className="absolute inset-4 z-10 rounded-full border-2 border-[#39A9FF]/20 border-t-[#39A9FF] border-r-transparent animate-spin pointer-events-none">

        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#39A9FF] shadow-[0_0_12px_#39A9FF]"></span>

    </div>
  )
}

export default HUD_Circle_Scan_Line
