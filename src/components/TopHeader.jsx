import React from 'react';
import { FaFacebookF, FaTwitter, FaBehance, FaLinkedinIn } from 'react-icons/fa';

const TopHeader = () => {
  return (
    <div className="bg-[#1f272b] w-full">
      <div className="w-full md:min-w-[100%] lg:max-w-[1400px] mx-auto py-2 px-4 flex justify-end items-center space-x-4">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-500"
        >
          <FaFacebookF />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-400"
        >
          <FaTwitter />
        </a>
        <a
          href="https://behance.net"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-600"
        >
          <FaBehance />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-700"
        >
          <FaLinkedinIn />
        </a>
      </div>
    </div>
  );
};

export default TopHeader;