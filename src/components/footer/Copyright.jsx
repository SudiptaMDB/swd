import React from 'react';

const Copyright = ({ copyright }) => {
  return (
    <div className="text-center">
      <p className="text-white text-sm md:text-base font-medium tracking-wide">
        COPYRIGHT © {copyright.year} {copyright.company} {copyright.text}.
      </p>
    </div>
  );
};

export default Copyright;