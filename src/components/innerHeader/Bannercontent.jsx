import React from 'react';

const BannerContent = ({ subtitle, title, ctaButton }) => {
  return (
    <div className="relative z-10 text-center px-4">
      {/* Subtitle */}
      <p className="text-white text-sm md:text-base font-medium tracking-widest mb-4 uppercase opacity-90">
        {subtitle}
      </p>
      
      {/* Main Title */}
      <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide mb-8">
        {title}
      </h1>

      {/* Optional CTA Button */}
      {ctaButton?.show && (
        <a
          href={ctaButton.url}
          className="inline-block bg-white text-gray-900 font-bold py-4 px-10 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg uppercase text-sm tracking-wide"
        >
          {ctaButton.text}
        </a>
      )}
    </div>
  );
};

export default BannerContent;