import React, { useState } from 'react'
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi'
import { NavLink } from 'react-router-dom'

const Header = ({ isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isPagesOpen, setIsPagesOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const togglePages = () => setIsPagesOpen(!isPagesOpen)

  // helper for active link styling
  const linkClasses = ({ isActive }) =>
    isActive
      ? 'text-red-500 transition duration-300'
      : 'hover:text-red-500 transition duration-300'

  const mobileLinkClasses = ({ isActive }) =>
    isActive
      ? 'block px-3 py-2 rounded-md bg-red-500 transition'
      : 'block px-3 py-2 rounded-md hover:bg-gray-700 transition'

  return (
    <header
      className={`bg-black/30 text-white shadow-lg w-full z-50 transition-all duration-300 ${
        isScrolled ? 'fixed top-0' : 'relative'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white">EDU MEETING</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={linkClasses}>
              HOME
            </NavLink>
            <NavLink to="/about" className={linkClasses}>
              ABOUT
            </NavLink>
            {/* <NavLink to="/apply" className={linkClasses}>
              APPLY NOW
            </NavLink> */}

            {/* Pages Dropdown */}
            {/* <div className="relative group">
              <button className="flex items-center space-x-1 hover:text-red-500 transition duration-300">
                <span>PAGES</span>
                <FiChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-gray-800 text-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300">
                <NavLink to="/about" className={linkClasses}>
                  About
                </NavLink>
                <NavLink to="/services" className={linkClasses}>
                  Services
                </NavLink>
                <NavLink to="/team" className={linkClasses}>
                  Team
                </NavLink>
              </div>
            </div> */}

            <NavLink to="/courses" className={linkClasses}>
              COURSES
            </NavLink>
            <NavLink to="/contact" className={linkClasses}>
              CONTACT US
            </NavLink>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-700 transition"
          >
            {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <NavLink to="/" className={mobileLinkClasses}>
              HOME
            </NavLink>
            <NavLink to="/about" className={mobileLinkClasses}>
              ABOUT
            </NavLink>
            <NavLink to="/courses" className={mobileLinkClasses}>
              COURSES
            </NavLink>
            <NavLink to="/contact" className={mobileLinkClasses}>
              CONTACT US
            </NavLink>

            {/* Mobile Pages Dropdown */}
            <button
              onClick={togglePages}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-700 transition flex items-center justify-between"
            >
              <span>PAGES</span>
              <FiChevronDown
                className={`w-4 h-4 transition-transform ${isPagesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {/* {isPagesOpen && (
              <div className="pl-4 space-y-1">
                <NavLink to="/about" className={mobileLinkClasses}>
                  About
                </NavLink>
                <NavLink to="/services" className={mobileLinkClasses}>
                  Services
                </NavLink>
                <NavLink to="/team" className={mobileLinkClasses}>
                  Team
                </NavLink>
              </div>
            )} */}

            {/* <NavLink to="/courses" className={mobileLinkClasses}>
              COURSES
            </NavLink>
            <NavLink to="/contact" className={mobileLinkClasses}>
              CONTACT US
            </NavLink> */}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header