import React from 'react'

const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="feature-card-bg rounded-lg p-6 sm:p-8 text-white hover:shadow-lg transition duration-300 transform hover:scale-105">
      <div className="flex justify-center mb-6">
        <Icon className="w-16 h-16 border-2 border-yellow-400 rounded-full p-3" />
      </div>
      <h3 className="text-[18px] font-bold text-center mb-4">
        {title}
      </h3>
      <p className="text-center text-gray-100">
        {description}
      </p>
    </div>
  )
}

export default FeatureCard