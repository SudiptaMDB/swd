import React from 'react';
import ContactInfoCard from './ContactInfoCard';
import { contactInfo } from './contactData/contactData';

const ContactInfoPanel = () => {
  return (
    <div className="bg-gradient-to-br from-red-700 to-red-800 rounded-3xl p-10 shadow-2xl">
      {contactInfo.map((info) => (
        <ContactInfoCard key={info.id} info={info} />
      ))}
    </div>
  );
};

export default ContactInfoPanel;