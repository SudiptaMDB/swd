import React from 'react'
import TrainingCard from './TrainingCard'

const UpcomingTraining = () => {
  const categories = [
    'Sed tempus enim leo',
    'Aenean molestie quis',
    'Cras et metus vestibulum',
    'Nam et condimentum',
    'Phasellus nec sapien'
  ]

  const trainings = [
    {
      id: 1,
      image: '/images/meeting-01.jpg', // Replace with your actual image path
      price: '22.00',
      date: {
        month: 'NOV'
      },
      title: 'New Lecturers Meeting',
      description: 'Morbi in libero blandit lectus cursus ullamcorper.'
    },
    {
      id: 2,
      image: '/images/meeting-02.jpg', // Replace with your actual image path
      price: '36.00',
      date: {
        month: 'NOV',
        day: '10'
      },
      title: 'New Lecturers Meeting',
      description: 'Morbi in libero blandit lectus cursus ullamcorper.'
    }
  ]

  return (
    <section className="py-0 relative overflow-hidden">      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-16">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-white text-[22px] font-bold uppercase tracking-wide pb-4 border-b border-gray-700">
            UPCOMING TRAINING
          </h2>
          
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
          {/* Left Sidebar - Training Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-gray-800 text-xl font-bold mb-6">
                Training Categories
              </h3>
              
              <ul className="space-y-4 mb-8">
                {categories.map((category, index) => (
                  <li 
                    key={index}
                    className="text-gray-700 text-sm hover:text-red-600 cursor-pointer transition-colors duration-200"
                  >
                    {category}
                  </li>
                ))}
              </ul>

              <button className="w-full bg-[#a12c2f] hover:bg-[#a12c2f]/80 text-white font-bold py-4 px-6 rounded-full transition duration-300 transform hover:scale-105 uppercase text-sm">
                Explore Upcoming Training
              </button>
            </div>
          </div>

          {/* Right Side - Training Cards */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trainings.map((training) => (
                <TrainingCard
                  key={training.id}
                  image={training.image}
                  price={training.price}
                  date={training.date}
                  title={training.title}
                  description={training.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default UpcomingTraining