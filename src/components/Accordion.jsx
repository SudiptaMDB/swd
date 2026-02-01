import React, { useState } from 'react';
import AccordionItem from './AccordionItem';

const Accordion = ({ items }) => {
  const [activeAccordion, setActiveAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  return (
    <div className="bg-white rounded-lg shadow-2xl p-8">
      <div className="space-y-4">
        {items.map((item, index) => (
          <AccordionItem
            key={item.id}
            item={item}
            isActive={activeAccordion === item.id}
            isFirst={index === 0}
            onToggle={() => toggleAccordion(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Accordion;