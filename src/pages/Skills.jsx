import React from 'react'
import Skills_Intro from '../components/ui/skillsUi/Skills_Intro'
import Skill_Frontend from '../components/ui/skillsUi/Skill_Frontend'
import Skill_Backend from '../components/ui/skillsUi/Skill_Backend'
import Skill_Tools from '../components/ui/skillsUi/Skill_Tools'

function Skills() {
  return (
    <section className="container mx-auto px-5 py-16">
      <Skills_Intro />
      <Skill_Frontend />
      <Skill_Backend />
      <Skill_Tools />
    </section>
  )
}

export default Skills
