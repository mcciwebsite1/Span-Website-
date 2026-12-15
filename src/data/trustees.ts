export interface TrusteeMember {
  id: string;
  name: string;
  designation: string;
  group: 'office-bearer' | 'trustee';
  initials: string;
  portrait?: string;
  portraitAlt?: string;
  note?: string;
}

// Verified per Website Draft ("Nadeem Feedback" — management-approved trustee list)
export const CURRENT_TRUSTEES: TrusteeMember[] = [
  {
    id: 'nadeem-shaikh',
    name: 'Mr. Nadeem Masood Shaikh',
    designation: 'President',
    group: 'office-bearer',
    initials: 'NS',
  },
  {
    id: 'javed-syed',
    name: 'Mr. Javed Shamsuddin Syed',
    designation: 'Secretary',
    group: 'office-bearer',
    initials: 'JS',
  },
  {
    id: 'reshma-ansari',
    name: 'Ms. Reshma Bashir Ansari',
    designation: 'Joint Secretary',
    group: 'office-bearer',
    initials: 'RA',
  },
  {
    id: 'suhail-shaikh',
    name: 'Mr. Suhail Masood Shaikh',
    designation: 'Treasurer',
    group: 'office-bearer',
    initials: 'SS',
  },
  {
    id: 'suhail-ansari',
    name: 'Mr. Suhail Bashir Ahmad Ansari',
    designation: 'Trustee',
    group: 'trustee',
    initials: 'SA',
    note: 'Also serves as Chairman, SPAN International Academy (honorary)',
  },
  {
    id: 'sameera-shaikh',
    name: 'Ms. Sameera Nadeem Shaikh',
    designation: 'Trustee',
    group: 'trustee',
    initials: 'SS',
    portrait: '/assets/trustees/sameera-nadeem-shaikh.webp',
    portraitAlt: 'Ms. Sameera Nadeem Shaikh, Trustee and Principal of SPAN International Academy',
    note: 'Co-Founder, Director Academics & Principal, SPAN International Academy',
  },
  {
    id: 'ross-masood-shaikh',
    name: 'Mr. Ross Masood Shaikh',
    designation: 'Trustee & Founder',
    group: 'trustee',
    initials: 'RS',
    portrait: '/assets/founder/ross-masood-shaikh.webp',
    portraitAlt: 'Mr. Ross Masood Shaikh, Founder and Trustee of SPAN Welfare Charitable Trust',
    note: 'Founder of SPAN Welfare Charitable Trust (1991)',
  },
];

export const FOUNDING_TRUSTEES_1991 = [
  { name: 'Mr. Ross Masood Shaikh', qualification: 'B.E. Mechanical' },
  { name: 'Dr. Javed A. Shaikh', qualification: 'B.V.Sc.' },
  { name: 'Mr. Kafeel A. Shaikh', qualification: 'M.Sc. Agri., D.F.O.' },
  { name: 'Mr. M. Zubair Shaikh', qualification: 'B.E. Electrical' },
];
