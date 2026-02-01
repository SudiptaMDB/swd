import React, { useState } from 'react';
import CoursesGrid from './CoursesGrid';
import CoursesDetail from './CoursesDetail';
import HeroBanner from '../innerHeader/Herobanner';

const CoursesSection = ({ 
  meetings, 
  categories,
  itemsPerPage = 6 
}) => {
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const handleMeetingClick = (meeting) => {
    setSelectedMeeting(meeting);
    document.body.style.overflow = 'hidden'; // Prevent background scroll
  };

  const handleCloseDetail = () => {
    setSelectedMeeting(null);
    document.body.style.overflow = 'unset'; // Restore scroll
  };


    const bannerContent = {
    subtitle: "",
    title: "OUR COURSES",
    backgroundImage: "../../public/images/heading-bg.jpg"
  };
  return (
    <>
        <HeroBanner
            subtitle={bannerContent.subtitle}
            title={bannerContent.title}
            backgroundImage={bannerContent.backgroundImage}
        />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Meetings Grid */}
        <CoursesGrid
          meetings={meetings}
          categories={categories}
          onMeetingClick={handleMeetingClick}
          itemsPerPage={itemsPerPage}
        />
      </div>

      {/* Meeting Detail Modal */}
      {selectedMeeting && (
        <CoursesDetail
          meeting={selectedMeeting}
          onClose={handleCloseDetail}
        />
      )}
    </section>
    </>
    
  );
};

export default CoursesSection;