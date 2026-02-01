import React from 'react';
import ContactForm from './ContactForm';
import ContactInfoPanel from './ContactInfoPanel';

const ContactSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Contact Form - Takes 2 columns */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          {/* Contact Info Panel - Takes 1 column */}
          <div>
            <ContactInfoPanel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;