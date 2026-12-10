# Data Verification & Anomaly Log

> In accordance with archival integrity rules, no historical records have been silently rewritten or fabricated. Every discrepancy, duplicate section, omission, and typo observed in `2016-1-merged.pdf` is documented here and flagged transparently in the website's archive metadata.

## 1. Corpus-Wide Structural Issues
1. **Non-Chronological PDF Compilation:** `2016-1-merged.pdf` orders reports as: `2016 (pp.1-39)`, `2017 (pp.40-72)`, `2021 (pp.73-151)`, `2023 (pp.152-180)`, `2018 (pp.181-225)`, `2019 (pp.226-260)`, `2020 (pp.261-340)`, `2022 (pp.341-367)`, `2024 (pp.368-409)`, `2025 (pp.410-448)`, `2026 (pp.449-477)`. Also, workspace `.docx` filenames `2020.docx` and `2021.docx` are swapped relative to their internal report titles (`REPORT - 2021` and `REPORT - 2020`).
2. **Stale `"2016 session"` Boilerplate in Introduction:** Reports **2020, 2021, 2022, 2023, 2024, 2025, and 2026** all retain the verbatim sentence: *"The report of 2016 session is prepared for the record keeping purpose..."* (Only 2017 updated it to *"2017 session"*, while 2018 and 2019 have blank Introduction body pages).
3. **Table of Contents (TOC) Mismatches & Phantom Sections:**
   - **2020–2026** TOCs list Section 6 (`Academic Course result 'B' & 'C' Certificate`, p. 36) and Section 7 (`Post Training Career of Cadets`, pp. 37–38), but **none of these reports actually contain B/C Certificate results or Post-Training Career tables**.
   - TOC page numbers in 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, and 2026 diverge from actual report page numbers.
   - 2025 and 2026 TOCs contain garbled text (`Institutional Train`, `iiimmunity Developm`, `Outreach progra`, `ABBRIVIATIONS`).
4. **Syllabus Arithmetic & Typo Artifacts (Propagated 2016–2026):**
   - `AD-2` is duplicated in Drill with Arms (`AD-1` omitted).
   - `SA-14` row is blank across reports (in 2016/2017, the `PDL` Total row `10/15/20` was misplaced under `SA-14`).
   - `Military History (MH)` Block Syllabus lists `03 / 05 / 05` periods while Detailed Syllabus totals print `03 / 06 / 04`. `Communication (C)` Block Syllabus lists `03 / 05 / 03` while Detailed Syllabus totals print `03 / 04 / 04` (2nd year items sum to `05`).
   - Section numbering jumps from `10` to `12. OBSTCLE TRAINING (OT)` in 2020–2026, and `NI-7` is missing in 2022 and 2024.
   - `2022` truncates Specialised Syllabus mid-way through `MH-4` and omits `Communication (C)`.

## 2. Year-Specific Flags Requiring Verification

| Report Year | Issue / Discrepancy | Source Location | Website Handling |
|---|---|---|---|
| **2016** | `ASIAN GAMES 2016 (5–16 Feb 2016)` likely refers to the 2016 South Asian Games; Post-Training Career table includes 2017 joining dates (`04/06/2017`, `1/11/2017`); `NIC Burla` listed as 2 days (`15–16 Dec 2016`). | PDF pp. 27, 31, 37–38 | Preserved verbatim with verification note. |
| **2017** | `POST TRAINING CAREER` rows (`Sl. 5 & 13`, duplicated from 2016) are interleaved between `'C' CERTIFICATE 2017` heading and its table; Jan–May 2017 events appear in a `June 2017–April 2018` report; Yoga Day counted in both Camps and Community Dev. | PDF pp. 63–69, 72 | Preserved with flag; duplicate career rows noted. |
| **2018** | Blank `INTRODUCTION` (p. 182) & blank final page (p. 225); 2nd Yr batch labelled `2017-18` instead of `2017-20`; 1st Yr (`2018–21`) carries senior ranks retroactively and repeats `Sl. 2`; `'C' Cert` table assigns `/15/` batch codes to 2014 re-sitters; `World Cancer Day (4 Feb 2018)` predates June 2018 session. | PDF pp. 182, 191, 194, 214, 223–225 | Preserved verbatim with verification badge. |
| **2019** | Cover states `(Session – June 2018 to April 2019)` and footer `2020`, duplicating the 2018 camp list (`Jan 2018–Jan 2019`), while Community Dev events run `Jun–Oct 2019`; blank `INTRODUCTION`; `Subhamchit Swain` (2018 batch) appears in `'C' Cert 2019`; `11` of `18` passed `'B'` and `1` of `7` passed `'C'`. | PDF pp. 226–227, 250–259 | Flagged for session overlap & exam anomaly. |
| **2020** | `CDT Madhusmita Behera` appears in Yoga Day & essays (`OD/18/SW/`) but is absent from 3rd Yr roster; 13 COVID-19 essays largely reproduce national press reports (HP, Delhi, TN/Puducherry) with OCR artifacts; `'B' & 'C'` and Career sections omitted. | PDF pp. 267–269, 286–326 | Flagged as COVID-era compilation; essays summarized accurately. |
| **2021** | **Major Duplication:** After the updated 2021–24 cadet roster (`pp. 79–84`, where 1st Yr Sl. 1–11 lack regn nos), **all remaining pages (`pp. 85–151`) copy `REPORT - 2020` verbatim** (2020 camps, 74th Independence Day, 2020 essays). | PDF pp. 73–151 | Explicitly flagged as *2021 Roster Only; Camps/Outreach Copied from 2020*; 2021 honours sourced from Roll of Honour board (`p. 452`). |
| **2022** | Short 27-page report; 2nd Yr roster skips Sl. 2, 10, 14, 15; 1st Yr roster carries future senior ranks (`JUO`, `CQMS`, `SUO`); Camps, Results, and Careers absent; outreach exists only as photo captions without dates. | PDF pp. 341–367 | Marked *Partial Record*; 2022 RDC honours sourced from Roll of Honour board (`p. 452`). |
| **2023** | Includes early-2024 dates (`28 Jan 2024`, `2 Feb 2024`); section numbering skips 4, 7, 8; `CATC-1` lists `Rakesh Panigrahi` (absent from rosters); Results & Careers omitted. | PDF pp. 152–180 | Flagged with date-span & numbering notes. |
| **2024** | Syllabus precedes Cadets (swapped vs TOC); `ATC-2 (29 May–7 Jun 2024)` precedes `June 2024` session start; 2 uncaptioned photo pages (`pp. 403, 408`); camp numbering jumps `3–10` and `11–23`; Results & Careers omitted. | PDF pp. 368–409 | Flagged in report metadata. |
| **2025** | Covers through May 2026; `"Horn Visit at Kalinga Stadium"` (`20 Jan 2026`, Hockey match); `"Sunday On Cycle (14th May 2026)"` fell on a Thursday; `International Day for Older Persons` dated `31 Oct 2025`; `Air Vice Marshal` visit lists `"Speech by Air Chief Marshal"`; Results & Careers omitted. | PDF pp. 410–448 | Preserved verbatim with verification notes. |
| **2026** | Covers Jun–Nov 2026; **no State Camps section**; 1st Yr (`2026–29`) has no photos and Sl. 19 lacks regimental number; `Har Ghar Tiranga` dated `15/07/2026`; `Nonviolence Week` dated `02/08/2026`; `Unity Day` dated `01/11/2026`; Results & Careers omitted. | PDF pp. 449–477 | Preserved verbatim with date verification flags. |
