// Contact information data
export const contactInfo = [
  {
    id: 1,
    label: 'Phone Number',
    value: '010-020-0340',
    icon: 'phone'
  },
  {
    id: 2,
    label: 'Email Address',
    value: 'info@test.edu',
    icon: 'email'
  },
  {
    id: 3,
    label: 'Street Address',
    value: 'Rio de Janeiro - RJ, 22795-008, Brazil',
    icon: 'location'
  },
  {
    id: 4,
    label: 'Website URL',
    value: 'www.test.edu',
    icon: 'website'
  }
];

// Form fields configuration
export const formFields = [
  {
    id: 'name',
    name: 'name',
    placeholder: 'YOURNAME...*',
    type: 'text',
    required: true,
    fullWidth: false
  },
  {
    id: 'email',
    name: 'email',
    placeholder: 'YOUR EMAIL...',
    type: 'email',
    required: false,
    fullWidth: false
  },
  {
    id: 'subject',
    name: 'subject',
    placeholder: 'SUBJECT...*',
    type: 'text',
    required: true,
    fullWidth: false
  },
  {
    id: 'message',
    name: 'message',
    placeholder: 'YOUR MESSAGE...',
    type: 'textarea',
    required: false,
    fullWidth: true
  }
];