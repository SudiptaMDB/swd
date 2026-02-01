import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'   
import Header from './components/Header'
import TopHeader from './components/TopHeader'
import Home from './components/Home'
import Footer from './components/footer/Footer'
import About from './components/About'
import Courses from './components/courses/Courses'
import ContactUs from './components/contactForm/ContactUs'
// import other components as needed

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="flex flex-col">
      <TopHeader />
      <Header isScrolled={isScrolled} />

      {/* ✅ no <Router> here, just Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<ContactUs />} />
        {/* <Route path="/meetings" element={<Meetings />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/team" element={<Team />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} /> */}
      </Routes>
      <Footer />
    </div>
  )
}

export default App