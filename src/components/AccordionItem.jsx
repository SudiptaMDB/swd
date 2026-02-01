import React from 'react';
import ChevronDown from './ChevronDown';

const AccordionItem = ({ item, isActive, isFirst, onToggle }) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left group"
      >
        <span className={`text-lg font-semibold transition-colors ${
          isActive || isFirst
            ? 'text-orange-500'
            : 'text-gray-800'
        } group-hover:text-orange-500`}>
          {item.title}
        </span>
        <ChevronDown
          className={`w-5 h-5 transition-transform duration-300 ${
            isActive ? 'transform rotate-180' : ''
          } ${
            isActive || isFirst
              ? 'text-orange-500'
              : 'text-gray-600'
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isActive
            ? 'max-h-96 opacity-100 pb-4'
            : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-gray-600 leading-relaxed">
          {item.content}
        </p>
      </div>
    </div>
  );
};

export default AccordionItem;