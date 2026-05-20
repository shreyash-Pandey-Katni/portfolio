// ============================================================
// SITE CONTENT - Business Portfolio
// English + Kannada bilingual
// ============================================================

export const siteMeta = {
  name: 'Shreyash Pandey',
  businessName: 'Shreyash · Digital Services',
  tagline: 'Websites · WhatsApp Automation · Google Business',
  taglineKn: 'ವೆಬ್‌ಸೈಟ್ · WhatsApp ಆಟೊಮೇಷನ್ · Google Business',
  description:
    'Bengaluru-based freelancer helping local businesses get online with websites, WhatsApp automation, and Google Business Profile setup.',
  url: 'https://work.shreyash.co.in',
  email: 'shreyash.pandey.katni@gmail.com',
  // Replace with your WhatsApp number: 91XXXXXXXXXX
  whatsapp: 'https://wa.me/918319717414?text=Hi%20Shreyash%2C%20I%20want%20to%20know%20more%20about%20your%20digital%20services',
  location: 'Bengaluru, Karnataka',
};

export const hero = {
  eyebrow: 'Clinics · Salons · Restaurants · Diagnostic Labs - Bengaluru · ಬೆಂಗಳೂರಿನ ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಗಳಿಗೆ',
  headline: 'Your Business, Online.',
  headlineAccent: 'Done Right.',
  headlineKn: 'ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಡಿಜಿಟಲ್ ಆಗಿ ಮಾಡೋಣ',
  lede: 'I build websites, set up WhatsApp pipelines, and get your Google Business listing ranking - so customers find you before they find your competitor.',
  ledeKn: 'ಗ್ರಾಹಕರು ನಿಮ್ಮ ಪ್ರತಿಸ್ಪರ್ಧಿಯ ಬದಲಿಗೆ ನಿಮ್ಮನ್ನು ಕಂಡುಕೊಳ್ಳಲಿ.',
  stats: [
    { value: '5 yrs', label: 'building production software systems' },
    { value: '₹9,000', label: 'starting price for a full website' },
    { value: '14 days', label: 'max. delivery for a full website' },
    { value: '100%', label: 'built & delivered by me - no outsourcing' },
  ],
  ctas: [
    { label: 'WhatsApp ↗', labelKn: 'ಸಂಪರ್ಕಿಸಿ', href: 'whatsapp', variant: 'wa' },
    { label: 'See Pricing', labelKn: 'ಬೆಲೆ ನೋಡಿ', href: '#pricing', variant: 'outline' },
  ],
};

export const services = [
  {
    icon: '🌐',
    title: 'Business Website',
    titleKn: 'ವೆಬ್‌ಸೈಟ್',
    desc: 'Fast, mobile-first websites that load in under 2 seconds. Built for local SEO from day one.',
    from: '₹9,000',
    days: '5–7 days',
    anchor: '#pricing-web',
  },
  {
    icon: '💬',
    title: 'WhatsApp Automation',
    titleKn: 'WhatsApp ಆಟೊಮೇಷನ್',
    desc: 'Appointment reminders, review collection, and lead follow-ups - running automatically on WhatsApp.',
    from: '₹6,500',
    days: '2–3 days',
    anchor: '#pricing-wa',
  },
  {
    icon: '📍',
    title: 'Google Business Profile',
    titleKn: 'Google ಬಿಸಿನೆಸ್ ಪ್ರೊಫೈಲ್',
    desc: 'Get listed on Google Maps with the right photos, keywords, and posts so nearby customers find you first.',
    from: '₹3,500',
    days: '2–3 days',
    anchor: '#pricing-gbp',
  },
  {
    icon: '📱',
    title: 'Social Media Setup',
    titleKn: 'ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಸೆಟಪ್',
    desc: 'Instagram, Facebook, and LinkedIn business pages set up with branding, bio, and first 5 posts.',
    from: 'Get a quote',
    days: 'Varies',
    anchor: '#contact',
  },
  {
    icon: '🤖',
    title: 'AI Chatbot',
    titleKn: 'AI ಚಾಟ್‌ಬಾಟ್',
    desc: 'A trained chatbot for your website that answers FAQs, collects leads, and books appointments 24/7.',
    from: 'Get a quote',
    days: 'Varies',
    anchor: '#contact',
  },
  {
    icon: '🔧',
    title: 'Monthly Maintenance',
    titleKn: 'ಮಾಸಿಕ ನಿರ್ವಹಣೆ',
    desc: 'Ongoing updates, Google posts, review responses, and performance reports. Never worry again.',
    from: '₹2,500/mo',
    days: 'Ongoing',
    anchor: '#pricing-gbp',
  },
];

export const pricingWeb = {
  id: 'pricing-web',
  eyebrow: 'Service 01 · Website Development',
  eyebrowKn: 'ವೆಬ್‌ಸೈಟ್ ಡೆವೆಲಪ್‌ಮೆಂಟ್',
  note: 'Domain + hosting paid separately (approx. ₹3,000–8,000/year). I help you set it up.',
  tiers: [
    {
      name: 'Starter',
      price: '₹9,000',
      days: '5–7 days',
      highlight: false,
      features: [
        '4–5 pages',
        'Mobile-first responsive design',
        'Contact form',
        'Basic on-page SEO',
        'WhatsApp button',
        '1 revision round',
      ],
    },
    {
      name: 'Standard',
      price: '₹18,000',
      days: '10–14 days',
      highlight: true,
      badge: 'Most Popular',
      features: [
        '6–8 pages',
        'Everything in Starter',
        'Full SEO setup',
        'WhatsApp chat button',
        'Google Maps embed',
        'Google Analytics',
        '2 revision rounds',
      ],
    },
    {
      name: 'Premium',
      price: '₹32,000',
      days: '18–22 days',
      highlight: false,
      features: [
        '8–10 pages',
        'Everything in Standard',
        'Blog / news section',
        'Analytics dashboard',
        'Speed optimisation',
        'Priority support for 30 days',
        '3 revision rounds',
      ],
    },
  ],
};

export const pricingWA = {
  id: 'pricing-wa',
  eyebrow: 'Service 02 · WhatsApp Business Integration',
  eyebrowKn: 'WhatsApp ಬಿಸಿನೆಸ್ ಇಂಟಿಗ್ರೇಷನ್',
  note: 'API setup requires a working website first. Platform subscription (₹1,500–3,200/month) is paid directly by you to Meta - separate from my fee.',
  tiers: [
    {
      name: 'Business Launchpad',
      price: '₹6,500',
      days: '2–3 days',
      highlight: false,
      features: [
        'WhatsApp Business App setup',
        'Profile, hours & catalogue',
        'Quick replies configured',
        'No automation - manual replies',
        'Best for shops just getting started',
      ],
    },
    {
      name: 'API Starter',
      price: '₹10,000',
      days: '10–14 working days',
      highlight: true,
      badge: 'Best Value',
      features: [
        'Meta Business verification',
        'WhatsApp Cloud API connected',
        '1 automation flow of your choice',
        'Google Sheets integration',
        'Test + handover included',
      ],
    },
    {
      name: 'API Standard',
      price: '₹18,000',
      days: '18–25 working days',
      highlight: false,
      features: [
        'Everything in API Starter',
        '3 automation flows',
        'Google Sheets integration',
        'Appointment + review flows',
        'Ongoing support for 14 days',
      ],
    },
  ],
  popularFlows: [
    {
      name: 'Flow 2 - Appointment Reminder',
      price: '₹7,000',
      desc: 'Sends reminders before the appointment, patient confirms or cancels, Google Review link goes out after the visit automatically.',
      example: 'Popular with: dental clinics, salons, coaching centres',
    },
    {
      name: 'Flow 4 - Post-Visit Review Request',
      price: '₹2,500',
      desc: 'Sends a review link a few hours after every visit. Negative replies go to your inbox privately - protecting your public rating.',
      example: 'Popular with: restaurants, clinics, service businesses',
    },
  ],
  flowNote: 'Add-on prices apply when booked alongside an API Starter or API Standard plan. Flow-only setup starts at ₹12,000.',
};

export const pricingGBP = {
  id: 'pricing-gbp',
  eyebrow: 'Service 03 · Google Business Profile',
  eyebrowKn: 'Google ಬಿಸಿನೆಸ್ ಪ್ರೊಫೈಲ್',
  freeAudit: 'Free 1-page audit of your current listing before any paid work. Shows exactly what\'s missing. No commitment needed.',
  tiers: [
    {
      name: 'Starter',
      price: '₹3,500',
      days: '2–3 days',
      highlight: false,
      features: [
        'Claim / verify your listing',
        'All fields filled correctly',
        'On Google Maps',
        'Basic category & keywords',
      ],
    },
    {
      name: 'Standard',
      price: '₹6,500',
      days: '3–5 days',
      highlight: true,
      badge: 'Recommended',
      features: [
        'Everything in Starter',
        'Professional photos uploaded',
        'SEO-optimised description',
        'Services list with prices',
        '5 keyword-rich posts',
        'Q&A section filled',
      ],
    },
    {
      name: 'Premium',
      price: '₹9,500 + ₹2,500/mo',
      days: 'Ongoing',
      highlight: false,
      features: [
        'Everything in Standard',
        'Monthly keyword posts',
        'Review response management',
        'Monthly performance report',
        'Rank tracking',
      ],
    },
  ],
};

export const bundle = {
  name: 'Digital Launchpad Bundle',
  nameKn: 'ಡಿಜಿಟಲ್ ಲಾಂಚ್‌ಪ್ಯಾಡ್ ಬಂಡಲ್',
  price: '₹28,000',
  originalPrice: '₹33,500',
  savings: 'Save ₹5,500',
  days: '14–18 days',
  includes: [
    'Website Standard (₹18,000)',
    'WhatsApp API Starter (₹10,000)',
    'Google Business Standard (₹6,500)',
  ],
  tagline: 'Everything a local business needs to be found, trusted, and contacted - in under 3 weeks.',
  taglineKn: 'ಒಂದೇ ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಡಿಜಿಟಲ್ ಉಪಸ್ಥಿತಿ.',
  deliveryNote: 'Services run in parallel: Google Business first (days 1-5), website and WhatsApp together (days 3-18).',
};

export const howItWorks = [
  {
    step: '01',
    title: 'Free Audit',
    titleKn: 'ಉಚಿತ ಆಡಿಟ್',
    desc: 'I review your current online presence and send you a 1-page report. No charge, no commitment.',
  },
  {
    step: '02',
    title: 'We Build',
    titleKn: 'ನಾವು ನಿರ್ಮಿಸುತ್ತೇವೆ',
    desc: 'You approve the scope and price. I build everything, keep you updated, and hand it over clean.',
  },
  {
    step: '03',
    title: 'You Grow',
    titleKn: 'ನೀವು ಬೆಳೆಯುತ್ತೀರಿ',
    desc: 'More customers find you on Google and WhatsApp. You focus on running your business.',
  },
];

export const whyMe = [
  { value: 'SDE 2', label: 'Day job - Software Engineer at IBM' },
  { value: '5 yrs', label: 'building production software at scale' },
  { value: '14 days', label: 'Max website delivery - guaranteed' },
  { value: 'Zero', label: 'Outsourcing - you work directly with me' },
];

export const faqs = [
  {
    q: 'Do you work with businesses outside Bengaluru?',
    a: 'Yes - 100% of the work is done remotely. I work with businesses anywhere in Karnataka and across India.',
  },
  {
    q: 'I don\'t have a domain or hosting. Do I need to buy them first?',
    a: 'No. We start building first. Once the site is ready and approved, I guide you through buying a domain and hosting (₹3,000–8,000/year) and deploy it for you.',
  },
  {
    q: 'How does the WhatsApp automation actually work?',
    a: 'It runs on the official WhatsApp Cloud API (approved by Meta). Your customers message your WhatsApp number and get automatic replies based on the flows we set up - appointment reminders, review requests, etc.',
  },
  {
    q: 'What\'s the free audit you offer for Google Business?',
    a: 'I review your current Google listing and send you a 1-page PDF showing what\'s missing - photos, keywords, categories, Q&A, posts. No charge, no pressure to proceed.',
  },
  {
    q: 'Can I pay in instalments?',
    a: 'Yes. For projects above ₹10,000, I take 50% upfront and 50% on delivery. We agree on this before work starts.',
  },
  {
    q: 'Who maintains the website after it\'s built?',
    a: 'You get a full handover - you own everything. For ongoing updates, you can use my Monthly Maintenance plan (₹2,500/month) or I can do one-off changes at an hourly rate.',
  },
];

export const portfolio = {
  eyebrow: "Sample Work · ನಮೂನೆ ಕೆಲಸ",
  title: "Here's what I can build.",
  sub: 'Demo sites built for real Bengaluru healthcare businesses - to show exactly what your business can look like online. Still in talks with some of these.',
  subKn: 'ಬೆಂಗಳೂರಿನ ನಿಜವಾದ ವ್ಯಾಪಾರಗಳಿಗಾಗಿ ನಿರ್ಮಿಸಿದ ಡೆಮೋ ಸೈಟ್‌ಗಳು - ನಿಮ್ಮ ವ್ಯಾಪಾರ ಹೇಗೆ ಕಾಣಬಹುದು ಎಂದು ತೋರಿಸಲು.',
  items: [
    {
      name: 'Swara Smilez Dental Clinic',
      type: 'Dental Clinic',
      location: 'Kumaraswamy Layout, Bengaluru',
      url: 'https://swara-smilez.netlify.app',
      badge: 'In talks',
      built: [
        'Multilingual: English + Kannada + Hindi + Tamil',
        'Services pages + photo gallery',
        'WhatsApp booking integration',
        'Local SEO from day one',
      ],
      icon: '🦷',
    },
    {
      name: 'Samved Family Dental Care',
      type: 'Multi-Specialty Dental Clinic',
      location: 'Jayanagar 4th T Block, Bengaluru',
      url: 'https://samved-family-dental-clinic.netlify.app',
      badge: 'Demo',
      built: [
        '6-doctor team profiles',
        'Before/after gallery',
        'Cost estimator tool',
        'WhatsApp appointment booking',
      ],
      icon: '🏥',
    },
    {
      name: 'DMC Polyclinic',
      type: 'Multi-Specialty Polyclinic',
      location: 'Kumaraswamy Layout, Bengaluru',
      url: 'https://dmc-polyclinic.netlify.app',
      badge: 'Demo',
      built: [
        '6 departments listed',
        'Online appointment booking',
        'Trilingual: English + Kannada + Hindi',
        'Google Maps integration',
      ],
      icon: '🩺',
    },
    {
      name: 'MedCheck Diagnostic & Clinic',
      type: 'Diagnostic Lab',
      location: 'Kumaraswamy Layout, Bengaluru',
      url: 'https://medcheck-diagnostic.netlify.app',
      badge: 'Demo',
      built: [
        '200+ test catalogue',
        'Home collection booking',
        'Health package pricing page',
        'Interactive test finder',
      ],
      icon: '🔬',
    },
  ],
};
