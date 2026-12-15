export interface TimelineMilestone {
  id: string;
  year: string;
  category: string;
  title: string;
  story: string;
  sourceNote: string;
  photo?: string;
  photoAlt: string;
  photoCaption: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: '1988',
    year: '1988',
    category: 'Founding Roots',
    title: 'Early community service and matrimonial assistance',
    story:
      'Mr. Ross Masood Shaikh and Mrs. Nadera Masood Shaikh began assisting Pune families with marriage alliances on Sundays from their bungalow porch, later dedicating a ground-floor flat so families could meet with privacy.',
    sourceNote: 'SWCT Report Slide 5 & SPAN Transcript',
    photo: '/assets/institutions/span-nikah-hero.webp',
    photoAlt: 'Quiet family consultation lounge representing early 1988 Pune hospitality',
    photoCaption: 'Representative scene · Replaceable with verified 1988 archival photograph',
  },
  {
    id: '1991',
    year: '1991',
    category: 'Charter & Trust',
    title: 'Establishment of SPAN Welfare Charitable Trust',
    story:
      'Registered on 30 April 1991 in Pune by Mr. Ross Masood Shaikh with founding trustees Dr. Javed A. Shaikh, Mr. Kafeel A. Shaikh, and Mr. M. Zubair Shaikh—expanding into student scholarships, medical aid, and employment referrals.',
    sourceNote: 'SWCT Report Slides 1 & 6',
    photoAlt: '1991 Trust Charter milestone slot',
    photoCaption: 'Archival slot · Replaceable with verified 1991 Trust founding record',
  },
  {
    id: '2011',
    year: '2011',
    category: 'Institutional Growth',
    title: 'Darul Qaza and MCCI established in Pune',
    story:
      'In November 2011, SPAN established Darul Qaza (approved by the All India Muslim Personal Law Board) for economical marriage and property dispute resolution, alongside the Muslim Chamber of Commerce and Industries (MCCI, 2011–12) growing out of SPAN’s employment service.',
    sourceNote: 'SWCT Report Slides 6–7 & R.M. Shaikh (1).doc',
    photo: '/assets/institutions/mcci-hero.webp',
    photoAlt: 'MCCI Pune Business Summit gathering',
    photoCaption: 'MCCI Pune institutional forum · Darul Qaza archival photo pending',
  },
  {
    id: '2012-2013',
    year: '2012–13',
    category: 'Education',
    title: 'SPAN International Academy begins and grows',
    story:
      'Responding to parents seeking an English-medium school grounded in Islamic values, SPAN International Academy opened in a rented NIBM bungalow with 50 students (Nursery–Grade II) before shifting to Kausarbaugh in 2013 with 165 students.',
    sourceNote: 'SWCT Report Slides 8–9 & R.M. Shaikh (1).doc',
    photo: '/assets/institutions/academy-classroom.webp',
    photoAlt: 'SPAN International Academy students in laboratory session',
    photoCaption: 'SPAN International Academy learning environment',
  },
  {
    id: '2016',
    year: '2016',
    category: 'Campus Land',
    title: '2.25-acre campus land acquired in Pisoli',
    story:
      'Following a four-year search to satisfy state land norms, the Trust purchased approx. 90,000 sq.ft. (2.25 acres) in Pisoli through the sale of Ross Enterprises office flats, trustee donations, and community Qarz-e-Hasna.',
    sourceNote: 'SWCT Report Slide 10 & SPAN Transcript',
    photo: '/assets/institutions/academy-trophy.webp',
    photoAlt: 'Founder Mr. Ross Masood Shaikh with SPAN International Academy students',
    photoCaption: 'Founder Mr. Ross Masood Shaikh with Academy students (Pisoli campus photo pending)',
  },
  {
    id: '2018',
    year: '2018',
    category: 'Construction',
    title: '480 students and Pisoli campus construction',
    story:
      'By 2018, student strength reached approximately 480 in Kausarbaugh while building construction commenced in mid-2018 at Pisoli after carving an approach road through hilly terrain.',
    sourceNote: 'SWCT Report Slides 9 & 11 & SPAN Transcript',
    photoAlt: '2018 Pisoli construction milestone slot',
    photoCaption: 'Archival slot · Replaceable with verified 2018 construction photograph',
  },
  {
    id: '2020',
    year: '2020',
    category: 'Academic Milestone',
    title: 'First Grade X IGCSE batch achieves 100% results',
    story:
      'SPAN International Academy’s inaugural cohort of 14 Grade X students completed their Pearson Edexcel IGCSE board examinations with a 100% pass result.',
    sourceNote: 'R.M. Shaikh (1).doc Line 49',
    photo: '/assets/institutions/academy-gathering.webp',
    photoAlt: 'Mr. Ross Masood Shaikh and Principal Ms. Sameera Shaikh with senior Academy students',
    photoCaption: 'Academy leadership with senior students in Pune',
  },
  {
    id: '2021',
    year: '2021',
    category: 'New Campus',
    title: 'Shift to permanent Pisoli campus & SPAN Stars',
    story:
      'In June 2021 (AY 2021–22), the main school shifted into the permanent Pisoli campus while retaining the SPAN Stars pre-primary branch in Kausarbaugh.',
    sourceNote: 'R.M. Shaikh (1).doc Line 58 & SPAN Transcript',
    photo: '/assets/institutions/academy-hero.webp',
    photoAlt: 'SPAN International Academy students holding school banner',
    photoCaption: 'SPAN International Academy students in Pune',
  },
  {
    id: 'present',
    year: 'Present Day',
    category: 'Continuity',
    title: 'Continuing institutional and community service',
    story:
      'Guided by a seven-member Board of Trustees, SPAN Welfare Charitable Trust continues to steward MCCI, SPAN International Academy & SPAN Stars, Darul Qaza, SPAN Nikah, Meezan Family Counselling, scholarships, and medical relief.',
    sourceNote: 'Website Draft (Nadeem Feedback)',
    photo: '/assets/institutions/mcci-dialogue.webp',
    photoAlt: 'Community and business leaders gathered in Pune',
    photoCaption: 'Ongoing institutional dialogue in Pune',
  },
];
