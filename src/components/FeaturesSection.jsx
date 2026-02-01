import React, { useState, useEffect } from 'react'
import { MdSchool, MdPeople, MdEmojiEvents, MdChevronLeft, MdChevronRight } from 'react-icons/md'
import FeatureCard from './FeatureCard'

const FeaturesSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const features = [
    {
      icon: MdEmojiEvents,
      title: 'Online Meeting',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    },
    {
      icon: MdPeople,
      title: 'Best Networking',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    },
    {
      icon: MdSchool,
      title: 'Best Education',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    },
    {
      icon: MdEmojiEvents,
      title: 'Online Meeting',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    },
    {
      icon: MdPeople,
      title: 'Best Networking',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    },
    {
      icon: MdSchool,
      title: 'Best Education',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    },
    {
      icon: MdEmojiEvents,
      title: 'Online Meeting',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    },
    {
      icon: MdPeople,
      title: 'Best Networking',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    },
    {
      icon: MdSchool,
      title: 'Best Education',
      description: 'Suspendisse tempor mauris a sem elementum bibendum. Phasellus facilisis massa non vestibulum.'
    }
  ]

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === features.length - 1 ? 0 : prevIndex + 1
      )
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [isAutoPlay, features.length])

  const nextSlide = () => {
    setIsAutoPlay(false)
    setCurrentIndex((prevIndex) => 
      prevIndex === features.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevSlide = () => {
    setIsAutoPlay(false)
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? features.length - 1 : prevIndex - 1
    )
  }

  const goToSlide = (index) => {
    setIsAutoPlay(false)
    setCurrentIndex(index)
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Carousel Container */}
        <div className="relative">
          {/* Carousel Wrapper */}
          <div className="overflow-hidden  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {features.map((feature, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="max-w-md mx-auto">
                    <FeatureCard
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition duration-300 backdrop-blur-sm z-10"
            aria-label="Previous slide"
          >
            <MdChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition duration-300 backdrop-blur-sm z-10"
            aria-label="Next slide"
          >
            <MdChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center items-center gap-3 mt-8">
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                currentIndex === index 
                  ? 'w-8 h-3 bg-red-500' 
                  : 'w-3 h-3 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Auto-play Toggle (Optional) */}
        {/* <div className="flex justify-center mt-6">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="text-white/70 hover:text-white text-sm transition duration-300"
          >
            {isAutoPlay ? 'Pause Auto-play' : 'Resume Auto-play'}
          </button>
        </div> */}
      </div>
    </section>
  )
}

export default FeaturesSection
