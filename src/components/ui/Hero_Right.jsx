import React from 'react'

import HUD_Frame from './HUD_Frame'

function Hero_Right() {
  return (
    <div className="w-full md:w-1/2 flex justify-center mt-16 md:mt-0">
        {/* Inner right panel container */}
        <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            
            <HUD_Frame />
            
        </div>
        
    </div>
  )
}

export default Hero_Right
