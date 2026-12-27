export const site = {
  name: 'Ahmed Mohy Eldin Abdrabbo',
  shortName: 'Ahmed Mohy',
  title: 'Ahmed Mohy Eldin Abdrabbo | Senior Full-Stack Developer & UI/UX Engineer',
  description:
    'Senior full-stack web developer and lead UI/UX engineer building high-performance websites, AI-powered products, e-commerce platforms and thoughtful digital experiences.',
  url: 'https://ahmedmohyeldinabdrabbo.online',
  email: 'Ahmed171684@gmail.com',
  phone: '01555498449',
  phoneInternational: '+201555498449',
  phoneHref: 'tel:+201555498449',
  whatsapp: 'https://wa.me/201555498449',
  linkedin: 'https://www.linkedin.com/in/ahmed-mohy-83b447220/',
  github: 'https://github.com/AhmedMohy99',
  instagram: 'https://www.instagram.com/ahmed.abdrabboo/',
  linktree: 'https://linktr.ee/Ahmed.Mohyeldin',
  // Configure a real scheduler in Vercel/hosting when ready.
  // WhatsApp stays as the fallback so the CTA always works.
  booking:
    process.env.NEXT_PUBLIC_BOOKING_URL?.trim() ||
    'https://wa.me/201555498449?text=Hi%20Ahmed%2C%20I%27d%20like%20to%20arrange%20a%20call%20to%20discuss%20a%20project.',
} as const;
