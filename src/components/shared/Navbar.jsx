import React from 'react'
import {Link, NavLink} from 'react-router-dom'

function Navbar() {
  return (
    <header className="bg-[#101C32] text-gray-300 border-b border-blue-900 body-font">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
            <div className="flex title-font font-medium items-center text-white mb-4 md:mb-0">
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
            <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
            
            {/* <Link to="/" className="mr-5 text-gray-400 hover:text-[#39A9FF] transition-colors duration-300 tracking-wide">Home</Link> */}
            
            <NavLink
                to="/"
                end
                className={({ isActive }) =>
                    `mr-5 transition-colors duration-300 tracking-wide ${
                        isActive
                        ? 'text-[#39A9FF] font-semibold relative after:content-[""] after:absolute after:left-0 after:-bottom-2 after:w-full after:h-[2px] after:bg-[#39A9FF] after:shadow-[0_0_8px_#39A9FF]'
                        : 'text-gray-400 hover:text-[#39A9FF]'
                    }`
                }
            >
                Home
            </NavLink>

            {/* <Link to="/about" className="mr-5 text-gray-400 hover:text-[#39A9FF] transition-colors duration-300 tracking-wide">About</Link> */}
            
            <NavLink
                to="/about"
                end
                className={({ isActive }) =>
                    `mr-5 transition-colors duration-300 tracking-wide ${
                        isActive
                        ? 'text-[#39A9FF] font-semibold relative after:content-[""] after:absolute after:left-0 after:-bottom-2 after:w-full after:h-[2px] after:bg-[#39A9FF] after:shadow-[0_0_8px_#39A9FF]'
                        : 'text-gray-400 hover:text-[#39A9FF]'
                    }`
                }
            >
                About
            </NavLink>
            
            {/* <Link to="/skills" className="mr-5 text-gray-400 hover:text-[#39A9FF] transition-colors duration-300 tracking-wide">Skills</Link> */}
            
            <NavLink
                to="/skills"
                end
                className={({ isActive }) =>
                    `mr-5 transition-colors duration-300 tracking-wide ${
                        isActive
                        ? 'text-[#39A9FF] font-semibold relative after:content-[""] after:absolute after:left-0 after:-bottom-2 after:w-full after:h-[2px] after:bg-[#39A9FF] after:shadow-[0_0_8px_#39A9FF]'
                        : 'text-gray-400 hover:text-[#39A9FF]'
                    }`
                }
            >
                Skills
            </NavLink>
            
            {/* <Link to="/projects" className="mr-5 text-gray-400 hover:text-[#39A9FF] transition-colors duration-300 tracking-wide">Projects</Link> */}
            
            <NavLink
                to="/projects"
                end
                className={({ isActive }) =>
                    `mr-5 transition-colors duration-300 tracking-wide ${
                        isActive
                        ? 'text-[#39A9FF] font-semibold relative after:content-[""] after:absolute after:left-0 after:-bottom-2 after:w-full after:h-[2px] after:bg-[#39A9FF] after:shadow-[0_0_8px_#39A9FF]'
                        : 'text-gray-400 hover:text-[#39A9FF]'
                    }`
                }
            >
                Projects
            </NavLink>
            
            {/* <Link to="/contact" className="mr-5 text-gray-400 hover:text-[#39A9FF] transition-colors duration-300 tracking-wide">Contact</Link> */}
            
            <NavLink
                to="/contact"
                end
                className={({ isActive }) =>
                    `mr-5 transition-colors duration-300 tracking-wide ${
                        isActive
                        ? 'text-[#39A9FF] font-semibold relative after:content-[""] after:absolute after:left-0 after:-bottom-2 after:w-full after:h-[2px] after:bg-[#39A9FF] after:shadow-[0_0_8px_#39A9FF]'
                        : 'text-gray-400 hover:text-[#39A9FF]'
                    }`
                }
            >
                Contact
            </NavLink>
            
            </nav>
            <div className="mt-4 md:mt-0 flex items-center gap-2 border border-blue-900/60 rounded-full px-4 py-2 bg-blue-950/30">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-xs font-semibold tracking-widest text-green-400 animate-pulse">
                    SYSTEM ONLINE
                </span>
            </div>
        </div>
    </header>
  )
}

export default Navbar
