// ======================================================
//  Academy details - CHANGE THESE to the real ones
// ======================================================
export const ACADEMY = {
  name: 'Aspirant Academy',
  tagline: 'Learn • Grow • Achieve',
  whatsapp: '923000000000',          // international format, no + or spaces
  phoneDisplay: '+92 300 0000000',
  email: 'info@aspirantacademy.pk',
  whatsappChannel: 'https://whatsapp.com/channel/your-channel-link',
  address: 'Islamabad, Pakistan',
  years: 10,
  social: {
    facebook: '#',
    youtube: '#',
    instagram: '#',
  },
};

export const waLink = (text = 'Assalam o Alaikum! I want information about tuition at Aspirant Academy.') =>
  `https://wa.me/${ACADEMY.whatsapp}?text=${encodeURIComponent(text)}`;

export const LEVELS = ['9th Class', '10th Class', '1st Year', '2nd Year', 'O Levels', 'A Levels', 'IGCSE'];

export const TYPE_LABELS = {
  notes: 'Notes',
  'test-series': 'Test Series',
  mcqs: 'MCQs',
  'important-questions': 'Important Questions',
  'past-papers': 'Past Papers',
  other: 'Other Material',
};
