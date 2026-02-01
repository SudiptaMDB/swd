import React, { useState } from 'react';
import CoursesCard from './CoursesCard';
import FilterButtons from './FilterButtons';
import Pagination from './Pagination';

const CoursesGrid = ({ 
  meetings, 
  categories, 
  onMeetingClick,
  itemsPerPage = 6 
}) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter meetings based on active filter
  const filteredMeetings = meetings.filter(meeting => {
    if (activeFilter === 'all') return true;
    // Add your custom filter logic here based on categories
    return meeting.category.toLowerCase() === activeFilter.toLowerCase();
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredMeetings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentMeetings = filteredMeetings.slice(startIndex, endIndex);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Filter Buttons */}
      <FilterButtons
        categories={categories}
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      {/* Meetings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentMeetings.map((meeting) => (
          <CoursesCard
            key={meeting.id}
            meeting={meeting}
            onCardClick={onMeetingClick}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default CoursesGrid;