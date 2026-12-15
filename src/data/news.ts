export interface NewsUpdate {
  slug: string;
  dateLabel: string;
  category: 'Education' | 'Welfare' | 'Community Service' | 'Trust Notice';
  title: string;
  excerpt: string;
  body: string[];
  photo?: string;
  photoAlt?: string;
  externalUrl?: string;
  externalLabel?: string;
  internalRoute?: string;
  internalLabel?: string;
}

// Verified ongoing service notices and institutional portals (no fabricated articles)
export const NEWS_UPDATES: NewsUpdate[] = [
  {
    slug: 'span-international-academy-admissions-and-campus',
    dateLabel: 'Ongoing · Academic Year',
    category: 'Education',
    title: 'SPAN International Academy — Admissions & Campus Enquiries',
    excerpt:
      'Parents seeking Pre-Primary (SPAN Stars, NIBM Road) or Nursery to Grade 10 Pearson Edexcel IGCSE schooling (Pisoli) may visit the official Academy portal.',
    body: [
      'SPAN International Academy, managed by SPAN Welfare Charitable Trust, offers a holistic English-medium Pearson Edexcel IGCSE curriculum integrated with Quran, Arabic, and Islamic moral values.',
      'Pre-Primary (SPAN Stars) operates on NIBM Road (Kumar Pushpak, Opposite Bramha Majestic, Pune 411048), while Nursery to Grade 10 operates at the Pisoli campus (Survey # 15/10, Opposite Brick Group of Institutes, Jagdamba Road, Pune 411060).',
      'For current admissions windows, curriculum guides, and school timings (Mon–Sat, 8:00 AM–3:00 PM), please consult the official Academy website directly.',
    ],
    photo: '/assets/institutions/academy-hero.webp',
    photoAlt: 'Students of SPAN International Academy in Pune',
    externalUrl: 'https://span-edu.in/admission/',
    externalLabel: 'Visit Academy Admissions',
    internalRoute: '/initiatives/span-international-academy',
    internalLabel: 'About the Academy',
  },
  {
    slug: 'education-scholarships-and-medical-relief-desk',
    dateLabel: 'Trust Office · Pune',
    category: 'Welfare',
    title: 'Education Scholarships & Medical Aid Enquiries',
    excerpt:
      'Need-based student support (tuition fees, books, uniforms) and medical emergency assistance enquiries are received at the SPAN Trust office in Market Yard.',
    body: [
      'Since 1991, SPAN Welfare Charitable Trust has supported deserving students and vulnerable households through Zakat and community contributions.',
      'Students or families seeking scholarship guidance should prepare academic mark sheets, institutional fee statements, and identity records before contacting the Trust office for current cycle availability.',
    ],
    photo: '/assets/institutions/academy-classroom.webp',
    photoAlt: 'Students participating in science education in Pune',
    internalRoute: '/initiatives/scholarships',
    internalLabel: 'View Scholarship Details',
  },
  {
    slug: 'darul-qaza-thursday-consultation-notice',
    dateLabel: 'Every Thursday',
    category: 'Community Service',
    title: 'Darul Qaza — Weekly Thursday Guidance Sessions',
    excerpt:
      'Approved by the All India Muslim Personal Law Board, Darul Qaza offers peaceful religious guidance on marriage and inheritance matters at the SPAN Trust office.',
    body: [
      'Established in November 2011, Darul Qaza provides an economical, respectful, and timely forum for resolving marital and property questions in accordance with Islamic personal law.',
      'Per Trust records, the Qazi Sahib is available on Thursdays between 9:30 AM and 12:30 PM at the Market Yard office (nominal administrative fee applies). Visitors are advised to confirm availability with the office before visiting.',
      'Note: Darul Qaza provides religious and community guidance only and is distinct from statutory courts of law.',
    ],
    photo: '/assets/institutions/darul-qaza-hero.webp',
    photoAlt: 'Calm reading and consultation room for Darul Qaza guidance',
    internalRoute: '/initiatives/darul-qaza',
    internalLabel: 'View Consultation Guide',
  },
];
