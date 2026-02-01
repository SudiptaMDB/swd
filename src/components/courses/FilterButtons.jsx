import React from 'react';

const FilterButtons = ({ categories, activeFilter, onFilterChange }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onFilterChange(category.value)}
          className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
            activeFilter === category.value
              ? 'bg-red-600 text-white shadow-lg transform scale-105'
              : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;