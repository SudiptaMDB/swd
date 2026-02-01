import React from 'react'

const TrainingCard = ({ image, price, date, title, description }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
      {/* Image with Price Badge */}
      <div className="relative h-48">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full shadow-md">
          <span className="text-gray-800 font-semibold">${price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start gap-4 mb-3">
          {/* Date Badge */}
          <div className="flex flex-col items-center">
            <span className="text-red-600 text-xs font-bold uppercase">{date.month}</span>
            <span className="text-gray-800 text-2xl font-bold">{date?.day ?? '-'}</span>
          </div>

          {/* Title and Description */}
          <div className="flex-1">
            <h3 className="text-gray-800 text-lg font-bold mb-2">
              {title}
            </h3>
            <p className="text-gray-600 text-sm">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrainingCard