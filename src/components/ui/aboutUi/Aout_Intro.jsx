import React from 'react'

function Aout_Intro() {
  return (
    <section>

      {/* PAGE HEADING */}
      <div className="text-center mb-12">
        <p className="text-[#39A9FF] text-xs font-semibold tracking-[0.4em] mb-3">
          &lt; PERSONNEL PROFILE /&gt;
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#E8EEF8]">
          ABOUT <span className="text-[#39A9FF]">ME</span>
        </h1>

        <p className="text-[#91A5C5] mt-4 text-sm sm:text-base">
          Get to know the developer behind ADIL.SYS.
        </p>
      </div>

      {/* INTRODUCTION */}
      <div className="max-w-4xl mx-auto border border-[#39A9FF]/20 bg-[#111C33]/70 rounded-xl p-8">
        <p className="text-[#39A9FF] text-xs font-semibold tracking-widest mb-4">
          INTRODUCTION
        </p>

        <h2 className="text-2xl font-bold text-[#E8EEF8] mb-4">
          Hello, I'm Adil Waheed.
        </h2>

        <p className="text-[#91A5C5] leading-relaxed">
          I am an aspiring Full-Stack Developer with a background in
          Information Technology and a growing passion for building
          modern web applications. I enjoy exploring new technologies,
          solving problems through code, and continuously developing
          my technical skills.
        </p>
      </div>
    
    </section>
  )
}

export default Aout_Intro
