import React from 'react';

const ContactInfoCard = ({ info }) => {
  return (
    <div className="mb-8 last:mb-0">
      <h3 className="text-white text-sm font-semibold mb-3 opacity-90">
        {info.label}
      </h3>
      <div className="h-px bg-white/20 mb-4"></div>
      <p className="text-white text-xl font-bold">
        {info.value}
      </p>
    </div>
  );
};

export default ContactInfoCard;