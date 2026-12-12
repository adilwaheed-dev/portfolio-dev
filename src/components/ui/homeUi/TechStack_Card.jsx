import React from 'react'
import TechStack_Card_Progress from './TechStack_Card_Progress'
import TechStack_Card_Logo_Js from './TechStack_Card_Logo_Js'

function TechStack_Card({ logo, number, category, status, name, description }) {
  return (
    <div className="group border border-[#39A9FF]/20 bg-[#111C33]/70 rounded-xl p-6 hover:border-[#39A9FF] transition-all duration-300 hover:shadow-[0_0_25px_rgba(57,169,255,0.25)] hover:-translate-y-1">
        <div className="flex items-center justify-between mb-5">
            
            <TechStack_Card_Logo_Js logo={logo} />
            
            <span className="text-[#39A9FF] text-xs font-semibold tracking-widest">
                {number} / {category}
            </span>

            <span className="text-green-400 text-xs">
                {status}
            </span>
        </div>

        <h3 className="text-xl font-bold text-[#E8EEF8] mb-2 group-hover:text-[#39A9FF] transition-colors duration-300">
            {name}
        </h3>

        <p className="text-sm text-[#91A5C5]">
            {description}
        </p>

        <TechStack_Card_Progress />
    </div>
  )
}

export default TechStack_Card
