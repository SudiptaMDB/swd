// Sample meetings/events data
export const coursesData = [
  {
    id: 1,
    title: 'New Lecturers Meeting',
    date: {
      month: 'NOV',
      day: '12'
    },
    price: 22.00,
    time: '10:00 AM',
    duration: '3 hours',
    location: 'Online',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    details: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80',
    category: 'Meeting',
    seats: 120,
    seatsAvailable: 45
  },
  {
    id: 2,
    title: 'Online Teaching Techniques',
    date: {
      month: 'NOV',
      day: '14'
    },
    price: 22.00,
    time: '2:00 PM',
    duration: '2.5 hours',
    location: 'Virtual Classroom',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    details: 'Learn modern teaching techniques for online education. This workshop covers interactive methods, engagement strategies, and digital tools for effective online teaching.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
    category: 'Workshop',
    seats: 80,
    seatsAvailable: 23
  },
  {
    id: 3,
    title: 'Network Teaching Concept',
    date: {
      month: 'NOV',
      day: '16'
    },
    price: 24.00,
    time: '11:00 AM',
    duration: '4 hours',
    location: 'Conference Hall A',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    details: 'Explore innovative network teaching concepts and collaborative learning approaches. Perfect for educators looking to expand their teaching methodologies.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80',
    category: 'Conference',
    seats: 150,
    seatsAvailable: 67
  },
  {
    id: 4,
    title: 'Online Teaching Tools',
    date: {
      month: 'NOV',
      day: '18'
    },
    price: 20.00,
    time: '9:00 AM',
    duration: '3 hours',
    location: 'Online Platform',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.',
    details: 'Comprehensive overview of the best online teaching tools available. Learn how to integrate technology effectively into your teaching practice.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
    category: 'Training',
    seats: 100,
    seatsAvailable: 38
  },
  {
    id: 5,
    title: 'New Teaching Techniques',
    date: {
      month: 'NOV',
      day: '22'
    },
    price: 32.00,
    time: '1:00 PM',
    duration: '5 hours',
    location: 'Main Auditorium',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.',
    details: 'Discover cutting-edge teaching techniques and methodologies. This intensive session covers the latest research in educational psychology and practical applications.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80',
    category: 'Seminar',
    seats: 200,
    seatsAvailable: 89
  },
  {
    id: 6,
    title: 'Technology Conference',
    date: {
      month: 'NOV',
      day: '24'
    },
    price: 45.00,
    time: '10:30 AM',
    duration: '6 hours',
    location: 'Tech Center',
    description: 'Congresuada in 3.000 eductus lectus eu nisl lora. Lorem ipsum dolor sit.',
    details: 'Annual technology conference featuring the latest innovations in educational technology. Network with industry leaders and explore emerging trends.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80',
    category: 'Conference',
    seats: 300,
    seatsAvailable: 142
  },
  {
    id: 7,
    title: 'Online Teaching Techniques',
    date: {
      month: 'NOV',
      day: '27'
    },
    price: 26.00,
    time: '3:00 PM',
    duration: '3.5 hours',
    location: 'Online',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    details: 'Advanced online teaching techniques for experienced educators. Focus on student engagement, assessment strategies, and creating interactive content.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80',
    category: 'Workshop',
    seats: 90,
    seatsAvailable: 31
  },
  {
    id: 8,
    title: 'Instant Lecture Design',
    date: {
      month: 'NOV',
      day: '28'
    },
    price: 44.00,
    time: '11:30 AM',
    duration: '4 hours',
    location: 'Design Studio',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    details: 'Learn to design engaging lectures quickly and effectively. This hands-on workshop covers presentation design, content structuring, and visual communication.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
    category: 'Workshop',
    seats: 60,
    seatsAvailable: 18
  },
  {
    id: 9,
    title: 'Online Social Networking',
    date: {
      month: 'NOV',
      day: '30'
    },
    price: 75.00,
    time: '2:30 PM',
    duration: '2 hours',
    location: 'Virtual Event',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    details: 'Master the art of professional networking in online spaces. Learn strategies for building meaningful connections and maintaining professional relationships virtually.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&q=80',
    category: 'Networking',
    seats: 150,
    seatsAvailable: 73
  }
];

// Filter categories
export const filterCategories = [
  { id: 'all', label: 'All Meetings', value: 'all' },
  { id: 'soon', label: 'Soon', value: 'soon' },
  { id: 'important', label: 'Important', value: 'important' },
  { id: 'attractive', label: 'Attractive', value: 'attractive' }
];