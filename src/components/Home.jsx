import React, { useState, useEffect } from 'react'
import HeroSection from './HeroSection'
import FeaturesSection from './FeaturesSection'
import UpcomingTraining from './UpcomingTraining'
import EduMeetingComponent from './EduMeetingComponent'
import PopularCourses from './PopularCourses'
import ContactSection from './contactForm/ContactSection'

const Home = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    
      useEffect(() => {
        const handleScroll = () => {
          if (window.scrollY > 0) {
            setIsScrolled(true)
          } else {
            setIsScrolled(false)
          }
        }
    
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
      }, [])
  return (
    <div>
        <HeroSection isScrolled={isScrolled} />
              <FeaturesSection />
              <UpcomingTraining />
              <EduMeetingComponent />
              <PopularCourses />
              <ContactSection />
    </div>
  )
}

export default Home