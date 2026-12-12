import React from 'react'
import HUD_Scan_Line from './HUD_Scan_Line'

function HUD_Image() {
  return (
    <div className='absolute inset-0 rounded-2xl border overflow-hidden'>
        <img
            src="/profile.png"
            alt="Adil Waheed - Developer"
            className="w-full h-full object-cover rounded-2xl"
        />
                    
        <HUD_Scan_Line />
    </div>
  )
}

export default HUD_Image
