import React from 'react'
import Hero_Left from './Hero_Left'
import Hero_Right from './Hero_Right'

function Hero() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container mx-auto flex flex-col md:flex-row px-5 py-24 items-center justify-between">
        <Hero_Left />
        <Hero_Right />
      </div>
    </section>
  )
}

export default Hero
