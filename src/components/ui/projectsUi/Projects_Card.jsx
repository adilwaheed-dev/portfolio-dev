import React from 'react'

function Projects_Card({ number, title, description, technologies, status, category }) {
  return (
    <div className="max-w-5xl mx-auto border border-[#39A9FF]/30 bg-[#111C33]/70 rounded-xl overflow-hidden hover:border-[#39A9FF] hover:shadow-[0_0_30px_rgba(57,169,255,0.2)] hover:-translate-y-1 transition-all duration-300">

        <div className="p-8">

            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <p className="text-[#39A9FF] text-xs font-semibold tracking-widest">
                    PROJECT {number} / PERSONAL BRAND
                </p>

                <span className="text-green-400 text-xs border border-green-400/30 rounded-full px-3 py-1">
                    {status}
                </span>
            </div>

            <h2 className="text-2xl font-bold text-[#E8EEF8] mb-3">
                {title}
            </h2>

            <p className="text-[#91A5C5] leading-relaxed mb-6">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
                {technologies.map((tech) => (
                    <span key={tech} className="text-xs text-[#39A9FF] border border-[#39A9FF]/30 bg-[#080E1B]/60 rounded-md px-3 py-2">
                        {tech}
                    </span>
                ))}
            </div>

            <p className="text-[#39A9FF] text-sm font-semibold tracking-wide">
                {category}
            </p>

        </div>

    </div>
  )
}

export default Projects_Card
