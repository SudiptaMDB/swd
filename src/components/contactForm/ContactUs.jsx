import React from 'react'
import HeroBanner from '../innerHeader/Herobanner';
import ContactForm from './ContactForm';
import ContactInfoPanel from './ContactInfoPanel';

const ContactUs = () => {
    const bannerContent = { 
    subtitle: "",
    title: "CONTACT US",
    backgroundImage: "../../public/images/heading-bg.jpg"
  };
  return (
    <div>
        <HeroBanner
            subtitle={bannerContent.subtitle}
            title={bannerContent.title}
            backgroundImage={bannerContent.backgroundImage}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 px-6 text-white">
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
    </div>
  )
}

export default ContactUs