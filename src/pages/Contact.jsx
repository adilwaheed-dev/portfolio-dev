import React from 'react'
import Contact_Intro from '../components/ui/contactUi/Contact_Intro'
import Contact_Content from '../components/ui/contactUi/Contact_Content'

function Contact() {
  return (
    <section className="container mx-auto px-5 py-16">
      <Contact_Intro />
      <Contact_Content />
    </section>
  )
}

export default Contact
