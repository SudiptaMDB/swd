import React from 'react';
import TrainingDetailsCard from './TrainingDetailsCard';
import Accordion from './Accordion';
import { trainingCards, accordionItems } from '../data/data';

export default function EduMeetingComponent() {

  return (
    <div className="meetingComponentWrap py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left side - Training Cards */}
          <div className="space-y-6">
            {trainingCards.map((card) => (
              <TrainingDetailsCard
                key={card.id}
                title={card.title}
                description={card.description}
                buttonText={card.buttonText}
                buttonColor={card.buttonColor}
              />
            ))}
          </div>

          {/* Right side - Accordion */}
          <Accordion items={accordionItems} />
        </div>
      </div>
    </div>
  );
}