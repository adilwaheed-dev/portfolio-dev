import React from 'react'

function TechStack_Card_Progress() {
  return (
    <div className="mt-6">
        <div className="flex justify-between text-xs mb-2">
            <span className="text-[#91A5C5]">SKILL DEVELOPMENT</span>
            <span className="text-[#39A9FF]">IN PROGRESS</span>
        </div>

        <div className="w-full h-1.5 bg-[#080E1B] rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-[#39A9FF] rounded-full"></div>
        </div>
    </div>
  )
}

export default TechStack_Card_Progress
