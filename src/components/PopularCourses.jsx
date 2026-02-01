import React from 'react';
import CoursesCarousel from './CoursesCarousel';
import { popularCourses } from '../data/data';

const PopularCourses = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="mb-12">
          <h2 className="text-white text-[22px] text-center font-bold uppercase tracking-wide pb-4 border-b border-gray-700">OUR POPULAR COURSES</h2>
        </div>

        {/* Courses Carousel */}
        <CoursesCarousel courses={popularCourses} />
      </div>
    </section>
  );
};

export default PopularCourses;