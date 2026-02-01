import React from 'react';
import StarRating from './StarRating';

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex-shrink-0 w-full">
      {/* Course Image */}
      <div className="h-48 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Course Content */}
      <div className="p-6">
        <h3 className="text-gray-800 font-semibold text-lg mb-6 min-h-[56px] leading-relaxed">
          {course.title}
        </h3>

        {/* Rating and Price */}
        <div className="flex items-center justify-between">
          <StarRating rating={course.rating} />
          <span className="text-red-600 font-bold text-xl">${course.price}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;