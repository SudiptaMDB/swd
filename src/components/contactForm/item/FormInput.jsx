import React from 'react';

const FormInput = ({ field, value, onChange }) => {
  const { id, name, placeholder, type, required } = field;

  if (type === 'textarea') {
    return (
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={6}
        className="w-full px-6 py-4 bg-gray-50 border-none rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
      />
    );
  }

  return (
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-6 py-4 bg-gray-50 border-none rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
    />
  );
};

export default FormInput;