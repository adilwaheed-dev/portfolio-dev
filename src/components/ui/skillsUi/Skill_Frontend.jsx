import React from 'react'

function Skill_Frontend() {
  return (
    <div className="max-w-5xl mx-auto border border-[#39A9FF]/20 bg-[#111C33]/70 rounded-xl p-8">

        <div className="flex items-center justify-between mb-6">
            <div>
                <p className="text-[#39A9FF] text-xs font-semibold tracking-widest mb-2">
                    CLIENT SIDE
                </p>
                <h2 className="text-2xl font-bold text-[#E8EEF8]">
                    Frontend Development
                </h2>
            </div>

            <span className="text-[#39A9FF] text-2xl">◈</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">

            {['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS'].map((skill) => (
                <div key={skill} className="border border-[#39A9FF]/20 bg-[#080E1B]/60 rounded-lg p-4 text-center hover:border-[#39A9FF]/70 transition-colors duration-300">
                    <p className="text-[#E8EEF8] font-semibold text-sm">
                        {skill}
                    </p>
                    <p className="text-[#39A9FF] text-xs mt-2">
                        LEARNING
                    </p>
                </div>
            ))}

        </div>

    </div>
  )
}

export default Skill_Frontend
