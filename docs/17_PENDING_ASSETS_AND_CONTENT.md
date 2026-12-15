# 17 — Pending Assets & Content Dependencies

All items below were intentionally marked as pending confirmation (`null` / honest disclosure notices) rather than fabricated from assumptions. Supplying these materials will allow immediate replacement without structural or layout rework.

## 1. Pending Contact & External Form Dependencies (`src/data/siteConfig.ts`)

| Dependency | Current Implementation Status | Source Gap | Action Needed |
|---|---|---|---|
| **Official Trust Reception Phone** | `trustPhone: null` (clearly notes pending Trust confirmation while showing verified Academy `+91 8956712240`, SPAN Nikah `+91 80874 44364`, and MCCI `+91 8421031687` desk lines) | Not specified in Draft/Report as a central Trust landline | Confirm primary Trust reception landline/mobile number |
| **Official Trust Email Address** | `trustEmail: null` (displays institutional portal emails `muslimchambers@gmail.com`, `frontdesk@siaindia.com`, `info@spannikah.com`) | Draft left central Trust inbox blank | Confirm canonical Trust email (e.g., `office@...` or Gmail) & connect form backend |
| **Trust General Office Visiting Hours** | Displays `Darul Qaza: Thursdays 9:30 AM – 12:30 PM` (`SWCT Report Slide 7`) + confirmation notice for general hours | Draft had `[Placeholder]` | Confirm Market Yard general Trust reception hours |
| **Volunteer Registration Google Form URL** | `volunteerFormUrl: null` (`VolunteerPage` renders role guide & office enquiry CTA cleanly) | URL not supplied in workspace files | Supply official Google Form URL |
| **Canonical Production Website Domain** | `robots.txt` & `sitemap.xml` use relative `/` paths | Final live domain not yet confirmed | Confirm target production domain (`spanwelfare.org` / etc.) |

## 2. Pending Photography & Archival Media (`src/data/trustees.ts`, `src/data/timeline.ts`)

1. **Board of Trustees Portraits (5 Pending):**
   - `Mr. Nadeem Masood Shaikh` (President)
   - `Mr. Javed Shamsuddin Syed` (Secretary)
   - `Ms. Reshma Bashir Ansari` (Joint Secretary)
   - `Mr. Suhail Masood Shaikh` (Treasurer)
   - `Mr. Suhail Bashir Ahmad Ansari` (Trustee — currently initials block; Academy documentary contains video frames if a cropped still is approved, or supply high-res headshot)
2. **Historical Timeline Archival Photography (`src/data/timeline.ts`):**
   - **1988 & 1991 Milestones:** Original Market Yard flat / bungalow porch archival photographs or 1991 Trust Charter scan (presently `1991` displays clean archival year typography block).
   - **2011 Darul Qaza Photograph:** Original Qaza consultation photograph (presently paired with MCCI 2022 forum photo with clear archival caption).
   - **2018 Construction Photograph:** Pisoli campus construction progress photo (presently displays clean archival `2018` construction typography block).
   - **Meezan Counselling & Community Welfare Dedicated Photos:** Dedicated authentic photographs if approved for public display (currently paired with verified non-identifiable consultation space / Academy leadership photos).

## 3. Pending Audited Factual Details

- **Meezan Family Counselling Schedule & Qualifications:** `Mr. Suhail Shaikh (Meezan)` confirmed; awaiting approved consultation timings and formal qualification/title text if desired for public display.
- **Scholarship Cycle Dates & Checklist:** Exact opening/closing dates, grade eligibility scope, award bands, and document checklist awaiting current academic-cycle approval.
- **Audited Cumulative Impact Totals:** Exact audited counts of cumulative scholarships awarded, families assisted since 1991, and annual medical relief totals (`ImpactPage` & Homepage Impact section purposefully publish only verified 1988/1991/2020/7-trustee figures and note cumulative welfare totals await audit).
- **Latest Approved News / Circulars:** Current three entries are accurate operational notices; supply additional verified circulars, dates, and event photographs when ready.
