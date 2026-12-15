# 18 — Prioritized Final Actionables for Management Review

## Priority 1 — Essential Content & Configuration Before Go-Live

1. **Confirm Central Trust Contact Details:** Provide official Trust reception phone number, Trust email address, and weekly Market Yard reception hours to update `src/data/siteConfig.ts`.
2. **Confirm Enquiry Form Delivery Endpoint:** Approve whether `GeneralEnquiryForm` (`src/components/forms/GeneralEnquiryForm.tsx`) should connect to Formspree/EmailJS, a Trust mail webhook, or remain an office-visit/email preparation guide until backend hosting is selected.
3. **Supply Volunteer Google Form Link:** Provide the approved Google Form URL for `SITE_CONFIG.contact.volunteerFormUrl` so the Volunteer CTA on Homepage, `/contact`, and `/volunteer` opens directly.
4. **Approve Canonical Domain & Sitemap Base:** Confirm the production domain to populate `public/robots.txt`, `public/sitemap.xml`, and canonical meta links in `index.html`.

## Priority 2 — Pending Visual Assets & Verification

5. **Supply Remaining Trustee Headshots:** Provide high-resolution portrait photographs for Mr. Nadeem Masood Shaikh, Mr. Javed Shamsuddin Syed, Ms. Reshma Bashir Ansari, Mr. Suhail Masood Shaikh, and Mr. Suhail Bashir Ahmad Ansari (drop into `public/assets/trustees/` and link inside `src/data/trustees.ts`).
6. **Review Architectural Photos Used for Darul Qaza & SPAN Nikah:** Confirm whether management approves keeping the calm, non-identifiable Pune consultation interior illustrations (`darul-qaza-hero.webp`, `span-nikah-hero.webp`) or wishes to replace them with actual interior room photographs from the Al-Ameen Society Market Yard office.
7. **Supply Historical Archival Scans (Optional Enhancement):** Add scanned photographs for `1991` (Charter/Founders) and `2018` (Pisoli campus construction) inside `src/data/timeline.ts`.

## Priority 3 — Institutional Programme Specifics

8. **Ratify Scholarship & Meezan Details:** Confirm annual Scholarship cycle dates, award criteria, and Meezan Family Counselling weekly consultation hours.
9. **Sign Off Verified Cumulative Impact Numbers:** Approve audited beneficiary/scholarship statistics if management wishes to display cumulative totals on the Impact band.
10. **Verify Source Discrepancy Note (`03_SOURCE_DOCUMENT_ANALYSIS.md`):** Confirm founder engineering Alma Mater preference (`University of Madras` per `R.M.Shaikh (1).doc` — already implemented — vs informal spoken mention in YT transcript) and confirm whether SPAN Nikah office hours from `spannikah.com` (`Fri/Sat/Sun` vs weekday office) should be published explicitly on `/initiatives/span-nikah`.
