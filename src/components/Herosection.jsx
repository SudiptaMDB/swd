import React from 'react'

const HeroSection = ({ isScrolled }) => {
  return (
    <section
      id="hero"
      className={`${isScrolled ? 'pt-24' : 'pt-0'} hero-image min-h-screen bg-center bg-no-repeat relative flex items-center transition-all duration-300 overflow-hidden`}
    >
      <img 
        src="./../../public/images/hero-bg.jpg" 
        alt="Hero Background" 
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-red-500 text-lg sm:text-xl font-bold mb-3">
            HELLO STUDENTS
          </h2>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            WELCOME TO EDUCATION
          </h1>
          <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed">
            Lorem ipsum is simply dummy text of the printing and typesetting
            industry. Lorem ipsum has been the industry's standard
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
            JOIN US NOW!
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection