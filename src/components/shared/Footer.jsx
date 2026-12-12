import React from 'react'
import {Link} from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-[#101C32] text-[#91A5C5] body-font">
        <div className="container px-5 py-24 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
            <div className="w-64 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left md:mt-0 mt-10">
            <div className="flex title-font font-medium items-center md:justify-start justify-center text-[#E8EEF8]">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-10 h-10 text-[#39A9FF]"
                    >
                    <rect x="7" y="7" width="10" height="10" rx="2" />
                    <path d="M9 1v6m6-6v6M9 17v6m6-6v6M1 9h6m-6 6h6m10-6h6m-6 6h6" />
                </svg>
                <Link to="/" className="ml-3 text-xl font-bold tracking-wider text-[#39A9FF]">ADIL.SYS</Link>
            </div>
            <p className="mt-2 text-sm text-[#91A5C5]">Building digital experiences through code, creativity and technology.</p>
            </div>
            <div className="flex-grow flex flex-wrap md:pr-20 -mb-10 md:text-left text-center order-first">
                <div className="lg:w-1/4 md:w-1/2 w-full px-4">
                    <h2 className="title-font font-medium text-[#E8EEF8] tracking-widest text-sm mb-3">NAVIGATION</h2>
                    <nav className="list-none mb-10">
                        <li>
                            <Link to="/" className="text-[#91A5C5] hover:text-[#39A9FF] transition-colors duration-300">Home</Link>
                        </li>
                        <li>
                            <Link to="/about" className="text-[#91A5C5] hover:text-[#39A9FF] transition-colors duration-300">About</Link>
                        </li>
                        <li>
                            <Link to="/skills" className="text-[#91A5C5] hover:text-[#39A9FF] transition-colors duration-300">Skills</Link>
                        </li>
                        <li>
                            <Link to="/projects" className="text-[#91A5C5] hover:text-[#39A9FF] transition-colors duration-300">Projects</Link>
                        </li>
                        <li>
                            <Link to="/contact" className="text-[#91A5C5] hover:text-[#39A9FF] transition-colors duration-300">Contact</Link>
                        </li>
                    </nav>
                </div>
            
            </div>
        </div>
        <div  className="bg-[#080E1B]">
            <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row">
            <p className="text-[#91A5C5] text-sm text-center sm:text-left">
                © 2026 ADIL-DEV. All rights reserved.
            </p>
            <span className="inline-flex gap-4 sm:ml-auto sm:mt-0 mt-2 justify-center sm:justify-start">
                
                
                <a
                    href="https://github.com/adilwaheed-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="text-gray-500 hover:text-[#39A9FF] transition-all duration-300 hover:drop-shadow-[0_0_8px_#39A9FF]"
                >
                    <svg
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        aria-hidden="true"
                    >
                        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.88.13 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5z" />
                    </svg>
                </a>

                
                <a href="https://www.linkedin.com/in/adilwaheed-dev/" target="_blank" className="text-gray-500 hover:text-[#39A9FF] transition-all duration-300 hover:drop-shadow-[0_0_8px_#39A9FF]">
                <svg fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" className="w-5 h-5" viewBox="0 0 24 24">
                    <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                    <circle cx="4" cy="4" r="2" stroke="none"></circle>
                </svg>
                </a>
            </span>
            </div>
        </div>
    </footer>
  )
}

export default Footer
