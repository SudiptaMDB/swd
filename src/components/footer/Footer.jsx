import React from 'react';
import Copyright from './Copyright';
import SocialLinks from './SocialLinks';
import { footerData } from './footerData';

const Footer = () => {
  return (
    <footer className="mt-12 py-8 px-4 border-t border-gray-700">
      <div className="max-w-7xl mx-auto">
        {/* Optional: Social Links */}
        {/* Uncomment below if you want to display social media icons */}
        {/* <SocialLinks links={footerData.socialLinks} /> */}
        
        {/* Copyright */}
        <Copyright copyright={footerData.copyright} />
      </div>
    </footer>
  );
};

export default Footer;