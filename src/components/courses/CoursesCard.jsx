import React from 'react';

const CoursesCard = ({ meeting, onCardClick }) => {
  return (
    <div 
      onClick={() => onCardClick(meeting)}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
    >
      {/* Image with Price Tag */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={meeting.image}
          alt={meeting.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        {/* Price Tag */}
        <div className="absolute top-4 left-4 bg-white rounded-full px-4 py-2 shadow-md">
          <span className="text-gray-900 font-bold text-sm">
            ${meeting.price.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Date */}
        <div className="flex items-center gap-4 mb-4">
          <div className="text-center">
            <div className="text-gray-500 text-xs font-semibold uppercase">
              {meeting.date.month}
            </div>
            <div className="text-gray-900 text-2xl font-bold">
              {meeting.date.day}
            </div>
          </div>
          
          <div className="h-12 w-px bg-gray-200"></div>
          
          {/* Title */}
          <div className="flex-1">
            <h3 className="text-gray-900 font-bold text-lg leading-tight hover:text-red-600 transition-colors">
              {meeting.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          {meeting.description}
        </p>
      </div>
    </div>
  );
};

export default CoursesCard;