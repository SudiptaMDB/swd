import React, { useState } from 'react';
import FormInput from './item/FormInput';
import { formFields } from './contactData/contactData';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
    alert('Message sent successfully!');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="bg-white rounded-3xl p-12 shadow-2xl">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        LET'S GET IN TOUCH
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {formFields.filter(field => !field.fullWidth).map((field) => (
            <FormInput
              key={field.id}
              field={field}
              value={formData[field.name]}
              onChange={handleChange}
            />
          ))}
        </div>

        <div className="mb-6">
          {formFields.filter(field => field.fullWidth).map((field) => (
            <FormInput
              key={field.id}
              field={field}
              value={formData[field.name]}
              onChange={handleChange}
            />
          ))}
        </div>

        <button
          type="submit"
          className="bg-red-700 hover:bg-red-800 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg uppercase text-sm tracking-wide"
        >
          Send Message Now
        </button>
      </form>
    </div>
  );
};

export default ContactForm;