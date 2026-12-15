# 05. Asset Inventory

All source assets in `C:\Span Trust Website\Assets\` have been inspected and preserved untouched.

## 1. Branding & Logo Assets (Verified in `Assets/`)

| Original Filename | Asset Type | Dimensions | Format | Alpha / Transparency | Visual Summary | Intended Usage | Production Processing Plan |
|---|---|---|---|---|---|---|---|
| `01-span-symbol-only.jpg` | Brand Mark | 720 x 450 | JPEG (`24bppRgb`) | Opaque white `#FFFFFF` background | Blue/cyan intertwined S-shaped ribbon symbol | Central source node in Four-Pillar River Ecosystem | Generate transparent-background PNG/WebP derivative in `public/assets/logos/` without altering geometry/colors |
| `02-span-horizontal-lockup.jpg` | Primary Lockup | 745 x 450 | JPEG (`24bppRgb`) | Opaque white `#FFFFFF` background | S-shaped symbol left + bold dark-blue `SPAN` wordmark right | Global navigation header & stationary Hero bottom-left branding | Generate transparent-background PNG/WebP derivative + white-on-dark/light contrast handling |
| `03-span-stacked-lockup.jpg` | Stacked Lockup | 720 x 515 | JPEG (`24bppRgb`) | Opaque white `#FFFFFF` background | S-shaped symbol above bold dark-blue `SPAN` wordmark | Footer / institutional panels where vertical lockup fits | Generate transparent-background PNG/WebP derivative |
| `04-span-name-panel.jpg` | Panel Lockup | 745 x 515 | JPEG (`24bppRgb`) | Opaque white `#FFFFFF` background | S-shaped symbol above rounded blue rectangle with white `SPAN` text | Hero / footer / brand anchor panel as matched in Stitch | Generate transparent-background PNG/WebP derivative |
| `darul_qaza_logo.jpeg` | Institutional Logo | 1376 x 768 | JPEG (`24bppRgb`) | Opaque white `#FFFFFF` background | Cyan arch + open blue book + crescent sweep + `SPAN` badge + `DARUL QAZA / Span Welfare Charitable Trust` | Darul Qaza hero slide, river ecosystem, Initiatives, Darul Qaza page | Preserve exact supplied artwork; generate transparent-background WebP/PNG derivative (do NOT regenerate) |
| `MCCI LOGO.png` | Institutional Logo | 150 x 130 | PNG (`32bppArgb`) | Transparent alpha channel | Wheat stalk + gear wheel + green/blue swoosh arrows + `MCCI` | MCCI hero slide, river ecosystem, Initiatives, MCCI page | Copy and optimize (WebP + PNG fallback) preserving alpha; avoid upscaling beyond crisp display size |
| `Span Academy name logo.png` | Institutional Logo | 510 x 149 | PNG (`32bppArgb`) | Transparent alpha channel | Stylized figure reaching toward blue star + `SPAN INTERNATIONAL ACADEMY` | Academy hero slide, river ecosystem, Initiatives, Academy page | Copy and optimize (WebP + PNG fallback) preserving alpha |
| `Span nikah logo.png` | Institutional Logo | 245 x 75 | PNG (`32bppArgb`) | Transparent alpha channel | Blue S-symbol + `SPAN` badge + `SPAN NIKAH / Span Welfare Charitable Trust` | SPAN Nikah hero slide, river ecosystem, Initiatives, SPAN Nikah page | Copy and optimize (WebP + PNG fallback) preserving alpha |

## 2. Source Documents (Keep Outside `public/`)

- `SPAN yt transcribe.txt` (16,337 bytes)
- `Website Draft MCCI _ Span Trust (1).docx` (1,764,955 bytes — 0 embedded images)
- `R.M.Shaikh (1).doc` (34,816 bytes — 0 embedded images)
- `SWCT - Report (1).pptx` (82,605 bytes — 0 embedded images)

## 3. Missing Photographic & Media Assets (Pending Dependency)

No institutional, campus, archival, founder, or trustee photographs are embedded inside `Assets/` documents. Once Stitch screens are imported, inspect which photography assets exist inside the Stitch project vs. which require authentic replacements from management (or `https://span-edu.in/about-us/` if authorized):
- Hero & pillar photographs (MCCI, SPAN International Academy, Darul Qaza, SPAN Nikah)
- Founder portrait (Mr. Ross Masood Shaikh)
- Board of Trustees portraits (7 trustees)
- Archival timeline photographs (1988 porch/flat, 1991 Trust, 2011 Darul Qaza, 2012 NIBM bungalow, 2013 Kausarbaugh, 2016 Pisoli land, 2021 Pisoli campus)
