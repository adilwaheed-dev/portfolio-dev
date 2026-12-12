import React from 'react'
import Aout_Intro from '../components/ui/aboutUi/Aout_Intro'
import About_Education from '../components/ui/aboutUi/About_Education'
import About_Experience from '../components/ui/aboutUi/About_Experience'
import About_Career from '../components/ui/aboutUi/About_Career'

function About() {
  return (
     <section className="container mx-auto px-5 py-16">
        <Aout_Intro />
        <About_Education />
        <About_Experience />
        <About_Career />
     </section>
  )
}

export default About
