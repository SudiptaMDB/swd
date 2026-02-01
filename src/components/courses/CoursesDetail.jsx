import React from 'react';

const CoursesDetail = ({ meeting, onClose }) => {
  if (!meeting) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors z-10"
            aria-label="Close"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header Image */}
          <div className="relative h-96 overflow-hidden">
            <img
              src={meeting.image}
              alt={meeting.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            
            {/* Price Tag */}
            <div className="absolute top-6 left-6 bg-white rounded-full px-6 py-3 shadow-xl">
              <span className="text-gray-900 font-bold text-xl">
                ${meeting.price.toFixed(2)}
              </span>
            </div>

            {/* Category Badge */}
            <div className="absolute top-6 right-6 bg-red-600 text-white rounded-full px-6 py-2 shadow-xl">
              <span className="font-semibold text-sm uppercase tracking-wide">
                {meeting.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            {/* Date and Title */}
            <div className="flex items-start gap-6 mb-8">
              <div className="text-center bg-gray-50 rounded-xl p-4 min-w-[80px]">
                <div className="text-gray-500 text-sm font-semibold uppercase mb-1">
                  {meeting.date.month}
                </div>
                <div className="text-gray-900 text-4xl font-bold">
                  {meeting.date.day}
                </div>
              </div>
              
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {meeting.title}
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {meeting.description}
                </p>
              </div>
            </div>

            {/* Meeting Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 p-6 bg-gray-50 rounded-2xl">
              <div>
                <div className="text-gray-500 text-sm font-semibold mb-1">Time</div>
                <div className="text-gray-900 font-bold">{meeting.time}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm font-semibold mb-1">Duration</div>
                <div className="text-gray-900 font-bold">{meeting.duration}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm font-semibold mb-1">Location</div>
                <div className="text-gray-900 font-bold">{meeting.location}</div>
              </div>
              <div>
                <div className="text-gray-500 text-sm font-semibold mb-1">Seats</div>
                <div className="text-gray-900 font-bold">{meeting.seatsAvailable}/{meeting.seats}</div>
              </div>
            </div>

            {/* Full Details */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Meeting</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {meeting.details}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                Register Now
              </button>
              <button className="flex-1 bg-white border-2 border-gray-300 hover:border-red-600 text-gray-700 hover:text-red-600 font-bold py-4 px-8 rounded-full transition-all duration-300">
                Add to Calendar
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-200">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Registration Information</h3>
                  <p className="text-gray-600 text-sm">
                    Limited seats available. Early bird discount ends 7 days before the event. 
                    Registration confirmation will be sent via email within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesDetail;