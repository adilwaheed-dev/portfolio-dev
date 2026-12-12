import React from 'react'
import {Link} from 'react-router-dom'

function Hero_Left() {
  return (
    <div className="w-full md:w-1/2 text-left">
            <p className="text-[#39A9FF] text-sm font-semibold tracking-[0.3em] mb-4">
                &lt; DEVELOPER PORTFOLIO /&gt;
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#E8EEF8] leading-tight mb-6">
                Hello, I'm <span className="text-[#39A9FF]">Adil Waheed.</span>
            </h1>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#91A5C5] mb-5">
                Full-Stack Developer in Progress
            </h2>
            <p className="text-[#91A5C5] text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
                I'm passionate about building modern web applications and exploring
                the technologies that power the digital world. Currently focused on
                mastering JavaScript, React, and the MERN stack while turning ideas
                into functional digital experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/projects" className="inline-flex items-center px-6 py-3 bg-[#2379E8] text-white font-semibold rounded-md hover:bg-[#39A9FF] transition-all duration-300">
                Explore My Work
              </Link>
              <Link to="/contact" className="inline-flex items-center px-6 py-3 border border-[#39A9FF] text-[#39A9FF] font-semibold rounded-md hover:bg-[#39A9FF]/10 transition-all duration-300" >
                Get In Touch
              </Link>
            </div>
    </div>
  )
}

export default Hero_Left
