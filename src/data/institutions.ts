import { SITE_CONFIG } from './siteConfig';

export interface InstitutionPillar {
  id: 'mcci' | 'academy' | 'darul-qaza' | 'span-nikah';
  index: number;
  name: string;
  subtitle: string;
  shortDesc: string;
  route: string;
  heroCtaLabel: string;
  externalUrl?: string;
  externalLabel?: string;
  logo: string;
  logoAlt: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  photoNote?: string;
}

export const INSTITUTION_PILLARS: InstitutionPillar[] = [
  {
    id: 'mcci',
    index: 0,
    name: 'MCCI',
    subtitle: 'Muslim Chamber of Commerce & Industries',
    shortDesc:
      'Uniting trade, commerce, and industry in Pune to foster entrepreneurship, ethical enterprise, and community economic resilience.',
    route: '/initiatives/mcci',
    heroCtaLabel: 'Explore MCCI',
    externalUrl: SITE_CONFIG.externalPortals.mcci,
    externalLabel: 'Visit MCCI Website',
    logo: SITE_CONFIG.logos.mcci,
    logoAlt: 'Official MCCI Logo',
    photo: '/assets/institutions/mcci-hero.webp',
    photoAlt: 'Muslim Chamber of Commerce and Industries (MCCI) Pune Business Summit',
    photoPosition: 'object-top',
  },
  {
    id: 'academy',
    index: 1,
    name: 'SPAN International Academy',
    subtitle: 'Est. 2012 · Pearson Edexcel IGCSE',
    shortDesc:
      'Nursery to Grade 10 academy in Pune integrating international IGCSE academic standards with moral values and character formation.',
    route: '/initiatives/span-international-academy',
    heroCtaLabel: 'Explore Academy',
    externalUrl: SITE_CONFIG.externalPortals.academy,
    externalLabel: 'Visit Academy Website',
    logo: SITE_CONFIG.logos.academy,
    logoAlt: 'Official SPAN International Academy Logo',
    photo: '/assets/institutions/academy-hero.webp',
    photoAlt: 'Students at SPAN International Academy, Pune',
    photoPosition: 'object-[50%_38%]',
  },
  {
    id: 'darul-qaza',
    index: 2,
    name: 'Darul Qaza',
    subtitle: 'Marriage & Property Dispute Resolution Centre',
    shortDesc:
      'Established in November 2011 and approved by the All India Muslim Personal Law Board for respectful religious and personal-law guidance in Pune.',
    route: '/initiatives/darul-qaza',
    heroCtaLabel: 'Explore Darul Qaza',
    logo: SITE_CONFIG.logos.darulQaza,
    logoAlt: 'Official Darul Qaza — SPAN Welfare Charitable Trust Logo',
    photo: '/assets/institutions/darul-qaza-hero.webp',
    photoAlt: 'Calm sunlit community reading and guidance room representing Darul Qaza',
    photoNote: 'Representative setting · Replaceable with supplied Darul Qaza photograph',
  },
  {
    id: 'span-nikah',
    index: 3,
    name: 'SPAN Nikah',
    subtitle: 'Community Marriage Information Service',
    shortDesc:
      'A free, volunteer-run matrimonial information service serving families since 1988 with dignity, structure, and privacy.',
    route: '/initiatives/span-nikah',
    heroCtaLabel: 'Explore SPAN Nikah',
    externalUrl: SITE_CONFIG.externalPortals.spanNikah,
    externalLabel: 'Visit SPAN Nikah Website',
    logo: SITE_CONFIG.logos.spanNikah,
    logoAlt: 'Official SPAN Nikah Logo',
    photo: '/assets/institutions/span-nikah-hero.webp',
    photoAlt: 'Welcoming community consultation lounge representing SPAN Nikah office support',
    photoNote: 'Representative setting · Replaceable with supplied SPAN Nikah office photograph',
  },
];

export interface CommunityInitiative {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  route: string;
  ctaLabel: string;
  photo: string;
  photoAlt: string;
}

export const COMMUNITY_INITIATIVES: CommunityInitiative[] = [
  {
    id: 'meezan',
    eyebrow: 'Family Guidance',
    title: 'Meezan Family Counselling',
    description:
      'Respectful family counselling and guided household dialogue by Suhail Shaikh (Meezan), complementing SPAN’s broader support for families.',
    route: '/initiatives/meezan',
    ctaLabel: 'Explore',
    photo: '/assets/institutions/span-nikah-hero.webp',
    photoAlt: 'Quiet family consultation lounge for Meezan Family Counselling',
  },
  {
    id: 'scholarships',
    eyebrow: 'Academic Support',
    title: 'Education Scholarships',
    description:
      'Need-based tuition, book, and uniform assistance funded through Zakat and community contributions to help deserving students continue learning.',
    route: '/initiatives/scholarships',
    ctaLabel: 'Explore',
    photo: '/assets/institutions/academy-classroom.webp',
    photoAlt: 'Students in science laboratory supported by educational initiatives in Pune',
  },
  {
    id: 'community-welfare',
    eyebrow: 'Direct Relief',
    title: 'Community Welfare',
    description:
      'Medical emergency aid, employment referrals, and community publications extending practical support to deserving families in Pune.',
    route: '/initiatives/community-welfare',
    ctaLabel: 'Explore',
    photo: '/assets/institutions/academy-gathering.webp',
    photoAlt: 'Community and student engagement under SPAN Welfare Charitable Trust',
  },
];

export interface VisitorPathway {
  title: string;
  description: string;
  to: string;
  external?: boolean;
}

export const VISITOR_PATHWAYS: VisitorPathway[] = [
  {
    title: 'Matrimonial Assistance',
    description: 'Free marriage information service and bio-data registration via SPAN Nikah.',
    to: '/initiatives/span-nikah',
  },
  {
    title: 'Family Guidance',
    description: 'Meezan Family Counselling and Thursday Darul Qaza personal-law guidance.',
    to: '/initiatives/darul-qaza',
  },
  {
    title: 'Educational Opportunities',
    description: 'Pre-Primary through Grade 10 IGCSE schooling at SPAN International Academy.',
    to: '/initiatives/span-international-academy',
  },
  {
    title: 'Scholarships',
    description: 'Educational fee, book, and uniform support for deserving students.',
    to: '/initiatives/scholarships',
  },
  {
    title: 'Business Networking',
    description: 'Enterprise development and chamber connections via MCCI Pune.',
    to: '/initiatives/mcci',
  },
  {
    title: 'Community Assistance & Volunteering',
    description: 'Medical relief enquiries, Trust office support, and volunteer opportunities.',
    to: '/volunteer',
  },
];
