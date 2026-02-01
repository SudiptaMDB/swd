import React from 'react';

const TrainingDetailsCard = ({ title, description, buttonText, buttonColor }) => {
  return (
    <div
      className="relative bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden shadow-xl"
      
    >
      
      <div className="relative p-8">
        <h2 className="text-2xl font-bold text-white mb-4 tracking-wide">
          {title}
        </h2>
        <p className="text-gray-200 mb-6 leading-relaxed">
          {description}
        </p>
        <button
          className={`${buttonColor} text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg`}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default TrainingDetailsCard;