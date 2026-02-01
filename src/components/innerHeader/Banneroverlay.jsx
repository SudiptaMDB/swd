import React from 'react';

const BannerOverlay = ({ opacity = 0.5 }) => {
  return (
    <div 
      className="absolute inset-0 bg-gray-900"
      style={{ opacity }}
    ></div>
  );
};

export default BannerOverlay;