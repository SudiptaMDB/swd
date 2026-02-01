import React from 'react';
import SocialIcon from './SocialIcon';

const SocialLinks = ({ links }) => {
  return (
    <div className="flex justify-center gap-6 mb-6">
      {links.map((link) => (
        <SocialIcon key={link.id} link={link} />
      ))}
    </div>
  );
};

export default SocialLinks;