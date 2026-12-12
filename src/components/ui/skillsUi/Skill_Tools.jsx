import React from 'react'

function Skill_Tools() {
  return (
    <div className="max-w-5xl mx-auto mt-6 border border-[#39A9FF]/20 bg-[#111C33]/70 rounded-xl p-8">

        <div className="flex items-center justify-between mb-6">
            <div>
                <p className="text-[#39A9FF] text-xs font-semibold tracking-widest mb-2">
                    DEVELOPMENT ENVIRONMENT
                </p>
                <h2 className="text-2xl font-bold text-[#E8EEF8]">
                    Tools & Workflow
                </h2>
            </div>

            <span className="text-[#39A9FF] text-2xl">◈</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

            {['Git', 'GitHub', 'VS Code', 'npm'].map((tool) => (
                <div key={tool} className="border border-[#39A9FF]/20 bg-[#080E1B]/60 rounded-lg p-4 text-center hover:border-[#39A9FF]/70 transition-colors duration-300">
                    <p className="text-[#E8EEF8] font-semibold text-sm">
                        {tool}
                    </p>
                    <p className="text-[#39A9FF] text-xs mt-2">
                        IN USE
                    </p>
                </div>
            ))}

        </div>

    </div>
  )
}

export default Skill_Tools
