import React from 'react'
import CoursesSection from './CoursesSection'
import { coursesData, filterCategories } from './coursesData';
const Courses = () => {
  return (
    <div>
        <CoursesSection
  meetings={coursesData}
  categories={filterCategories}
  title="Upcoming Courses"
  itemsPerPage={6}
/>
    </div>
  )
}

export default Courses