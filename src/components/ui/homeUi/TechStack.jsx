import React from 'react'
import TechStack_Card from './TechStack_Card'

const technologies = [
    {
        logo: 'JS',
        number: '01',
        category: 'LANGUAGE',
        status: 'LEARNING',
        name: 'JavaScript',
        description: 'Building interactive web experiences with modern JavaScript.'
    },
    {
        logo: 'RE',
        number: '02',
        category: 'LIBRARY',
        status: 'LEARNING',
        name: 'React',
        description: 'Building modern user interfaces with reusable components.'
    },
    {
        logo: 'ND',
        number: '03',
        category: 'RUNTIME',
        status: 'LEARNING',
        name: 'Node.js',
        description: 'Exploring server-side JavaScript and backend development.'
    },
    {
        logo: 'HT',
        number: '04',
        category: 'MARKUP',
        status: 'LEARNING',
        name: 'HTML5',
        description: 'Structuring web pages with semantic HTML and modern markup.'
    },
    {
        logo: 'CS',
        number: '05',
        category: 'STYLING',
        status: 'LEARNING',
        name: 'CSS3',
        description: 'Creating responsive layouts and visually engaging web interfaces.'
    },
    {
        logo: 'MG',
        number: '06',
        category: 'DATABASE',
        status: 'LEARNING',
        name: 'MongoDB',
        description: 'Exploring NoSQL databases and document-based data storage.'
    },
    {
        logo: 'LV',
        number: '07',
        category: 'FRAMEWORK',
        status: 'LEARNING',
        name: 'Laravel',
        description: 'Exploring PHP development and building web applications with the Laravel framework.'
    },
    {
        logo: 'FL',
        number: '08',
        category: 'FRAMEWORK',
        status: 'LEARNING',
        name: 'Flutter',
        description: 'Exploring cross-platform mobile application development with Flutter and Dart.'
    }
]

function TechStack() {
  return (
    <section className="container mx-auto px-5 py-16">

        <div className="text-center mb-12">
            <p className="text-[#39A9FF] text-xs font-semibold tracking-[0.4em] mb-3">
                &lt; SYSTEM CAPABILITIES /&gt;
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#E8EEF8]">
                TECHNOLOGY <span className="text-[#39A9FF]">MATRIX</span>
            </h2>

            <p className="text-[#91A5C5] mt-4 text-sm sm:text-base">
                Technologies I'm exploring and building with.
            </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            
            {technologies.map((tech) => (
                <TechStack_Card
                    key={tech.number}
                    logo={tech.logo}
                    number={tech.number}
                    category={tech.category}
                    status={tech.status}
                    name={tech.name}
                    description={tech.description}
                />
            ))}
        </div>

    </section>
  )
}

export default TechStack
