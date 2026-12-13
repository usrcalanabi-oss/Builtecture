export const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '';
export const site = {
  name: 'Builtecture Projects',
  phone: '+919447699566',
  phoneDisplay: '+91 94476 99566',
  whatsapp: '919447699566',
  city: 'Malappuram, Kerala',
  tagline: 'Building the future, one project at a time.',
  callLink: 'tel:+919447699566',
  whatsappLink: 'https://wa.me/919447699566?text=Hello%20Builtecture%20Projects%2C%20I%20would%20like%20to%20enquire%20about%20a%20project.',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  workingHours: process.env.NEXT_PUBLIC_WORKING_HOURS || '',
  instagramUrl: INSTAGRAM_URL,
  mapQuery: process.env.NEXT_PUBLIC_MAP_QUERY || 'Malappuram, Kerala',
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://builtecture-projects.vercel.app',
};
export const SHOW_TESTIMONIALS = false;