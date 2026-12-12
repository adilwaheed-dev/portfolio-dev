import React from 'react'
import Contact_Detail from './Contact_Detail'
import Contact_Message from './Contact_Message'

function Contact_Content() {
  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <Contact_Detail />
        <Contact_Message />
    </div>
  )
}

export default Contact_Content
