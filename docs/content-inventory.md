# Content Inventory — Structured Mapping for Website Modules

## 1. Summary Metrics Across Corpus (2016–2026)
- **Source PDF:** `2016-1-merged.pdf` (477 pages, 11 annual reports).
- **Institutional Timeline Span:** 1972 (College evening origin) → **1979** (Independent college at Baramunda & NCC 1/3 COY establishment) → **2003–2023** (Roll of Honour board) → **2016–2026** (Annual report archive).
- **Documented Officers (1979–Present):** 8 named officers on the *Success List of NCC Officers* board; `Lt. Dr. B.B. Mohapatra` (from 02.04.16) additionally documented in PRCN Training (OTA Kamptee 2018–19), ANO/CTO Conference (2017), and Swachh Bharat Internship (2019). Also documented: `Lt. Col. R K Patro` (Adm Officer, 6 Odisha Bn NCC Puri, 2019) and `Mr. Lalatendu Das` (Principal, Rajdhani College, 2018).
- **Roll of Honour Entries:** 39 verified entries (2003–2023) transcribed directly from the unit office board (`PDF p. 452`).
- **Certificate Results Documented:** 4 years (`2016`, `2017`, `2018`, `2019`). Years `2020–2026` omitted in source documents.
- **Post-Training Career Records Documented:** 22 records across `2016` (15), `2017` (2 overlapping), `2018` (5), `2019` (2). Years `2020–2026` omitted in source documents.
- **Training Syllabus:** Complete SD/SW (Army) Common Subjects (11 subjects: 66 / 72 / 72 periods) and Specialised Subjects (6 subjects: 24 / 33 / 33 periods) = 300 total training periods across 3 years.
- **Camps & Activities:**
  - **Camps:** 80+ documented camp entries across 2016, 2017, 2018, 2019, 2020, 2023, 2024, 2025, 2026 (2021 copies 2020; 2022 has no camp entries).
  - **Outreach & Community Events:** 90+ distinct documented activities spanning Swachh Bharat, Yoga Day, Blood Donation, Tree Plantation, Republic/Independence Day Parades, NCC Day, COVID-19 Yogdan essays & awareness, Road Safety, Sports Volunteering (Asian Athletics, Hockey, Marathons), Vigilance Awareness, and Har Ghar Tiranga.

## 2. Privacy & Media Policy Applied to Inventory
- **Redacted Fields:** All cadet regimental/enrollment numbers (`Reg. No` / `Regn. No` / `Regtl. No`) are excluded from web datasets and UI tables. Zero personal phone numbers or home addresses exist in the corpus.
- **Authentic Photography Extraction Plan (`public/images/`):**
  - Extract authentic photographs directly from `2016-1-merged.pdf` (using bounding boxes) and/or `.docx` media for:
    - Unit Office, Achievers' Gallery, Uniform Gallery, Success List of NCC Officers board, Roll of Honour Cadets board, Store Room.
    - Institutional Training & Drill photos.
    - Camps (Parade shields, TSC, RDC, EBSB, AAC, NIM Uttarkashi, NIMAS Dirang, CATC, Trekking).
    - Community Outreach & Events (2016–2026).
    - PRCN Training OTA Kamptee (2018–19).
  - **Note on Individual Cadet Passport Photos:** Rather than publishing 500+ raw individual passport headshots without explicit individual consent, the **Cadet Corner** displays verified aggregate batch counts (SD/SW), cadet rank-holders, Roll of Honour achievers, certificate statistics, and documented alumni career milestones (with an explicit institutional privacy notice). Authentic group activity/parade/camp/board photos are featured in the Gallery, Activities, Camps, Leadership, and Archive sections.

## 3. Data Module Mapping (`src/data/`)
| Data File | Purpose | Source Coverage |
|---|---|---|
| `unitInfo.ts` | Institutional profile, 1972/1979 history, affiliations, verified contact info | PDF Intro pages (2016–2026) |
| `officers.ts` | 8 NCC Officers (1979–present), PRCN training log, Battalion/College officials | Board photo (p. 452) + 2017/2018/2019 text |
| `cadetsAndHonours.ts` | Year-wise SD/SW strengths (2016–2026), 39 Roll of Honour entries, B/C Cert stats (2016–2019), 22 Career placements | Cadet rosters, Boards (p. 452), Results & Career tables |
| `syllabus.ts` | 11 Common Subjects & 6 Specialised Subjects with year-wise hours & topic breakdowns | Syllabus tables (verified across 2016–2026) |
| `camps.ts` | Categorized camp archive (CATC/ATC, RDC/TSC/IGC, National/EBSB/Trek/NIM/NIMAS, AAC, ALC/BLC) | Camp logs (2016–2020, 2023–2026) |
| `activities.ts` | Searchable, categorized community service, outreach, parades & special events (2016–2026) | Outreach sections (2016–2026) |
| `reports.ts` | Metadata, coverage badges, verified anomalies & PDF paths for all 11 annual reports | `2016-1-merged.pdf` split into `public/documents/report-YYYY.pdf` |
| `gallery.ts` | Curated authentic image manifest with captions, years, categories, and PDF page citations | Extracted images from `2016-1-merged.pdf` |
| `timeline.ts` | Verified milestones from 1972/1979 to 2026 | Combined verified records |
