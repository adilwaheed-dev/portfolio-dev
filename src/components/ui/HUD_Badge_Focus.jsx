import React from 'react'

function HUD_Badge_Focus() {
  return (
    <div className="absolute -top-12 -right-10 bg-[#080E1B]/80 backdrop-blur-md border border-[#39A9FF]/30 rounded-md px-3 py-2">
        <p className="text-[10px] text-[#91A5C5] tracking-widest">
            CURRENT FOCUS
        </p>

        <p className="text-xs text-[#39A9FF] font-semibold mt-1">
            REACT / JAVASCRIPT
        </p>
    </div>
  )
}

export default HUD_Badge_Focus
