import React from 'react'
import HUD_ID from './HUD_ID'
import HUD_Status from './HUD_Status'
import HUD_Image from './HUD_Image'
import HUD_Badge_Focus from './HUD_Badge_Focus'
import HUD_Badge_Dev from './HUD_Badge_Dev'
import HUD_Circle_Scan_Line from './HUD_Circle_Scan_Line'
import HUD_COORD from './HUD_COORD'
import HUD_Diagnostic from './HUD_Diagnostic'

function HUD_Frame() {
  return (
    <div className="relative w-full h-full rounded-2xl border border-[#39A9FF]/40 bg-[#101C32]/60 shadow-[0_0_40px_rgba(57,169,255,0.15)] animate-hud-pulse">
                
        <HUD_Image />

        {/* CIRCULAR HUD SPIN AROUND THE IMAGE */}
        <HUD_Circle_Scan_Line />

        <HUD_COORD />

        <HUD_Diagnostic />

        <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-[#39A9FF]"></div>

        <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-[#39A9FF]"></div>

        <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-[#39A9FF]"></div>

        <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-[#39A9FF]"></div>

        <HUD_Status />

        <HUD_Badge_Focus />

        <HUD_Badge_Dev />

        <HUD_ID />

    </div>
  )
}

export default HUD_Frame
