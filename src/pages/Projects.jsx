import React from 'react'
import Projects_Intro from '../components/ui/projectsUi/Projects_Intro'
import Project_Cards from '../components/ui/projectsUi/Project_Cards'

function Projects() {

  const projects = [
      {
          number: '01',
          title: 'ADIL.SYS — Developer Portfolio',
          description: 'A personal developer portfolio showcasing my technical skills, learning journey, and projects through a modern futuristic interface.',
          technologies: ['React', 'Tailwind CSS', 'React Router', 'Vite'],
          status: 'IN PROGRESS',
          category: 'PERSONAL PROJECT'
      },
      {
          number: '02',
          title: 'E-Commerce Website',
          description: 'A Simple E-commerce Frontend design using HRML and CSS',
          technologies: ['HTML', 'CSS'],
          status: 'COMPLETED',
          category: 'PERSONAL PROJECT'
      },
      {
          number: '03',
          title: 'JOBS PORTAL DESIGN',
          description: 'A job portal website where people can see Job adds and apply to them or send thier CVs',
          technologies: ['Laravel', 'Tailwind CSS', 'POSTGRE SQL', 'PHP'],
          status: 'IN PROGRESS',
          category: 'PERSONAL PROJECT'
      }
  ]

  return (
    <section className="container mx-auto px-5 py-16">
      <Projects_Intro />
      <Project_Cards projects={projects} />

    </section>
  )
}

export default Projects
