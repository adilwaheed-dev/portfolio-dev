import React from 'react'
import Projects_Card from './Projects_Card'

function Project_Cards({projects}) {
  return (
    <div className="space-y-6">

        {projects.map((project) => (
            <Projects_Card
                key={project.number}
                number={project.number}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                status={project.status}
                category={project.category}
            />
        ))}

    </div>
  )
}

export default Project_Cards
