# Website Sitemap & Technical Architecture

## 1. Sitemap & Route Structure
| Route | Page Title | Core Contents & Interactive Features |
|---|---|---|
| `/` | Home | Cinematic 3D topographic hero (`DISCIPLINE. LEADERSHIP. SERVICE.`), unit introduction (Est. 1979), legacy timeline preview (1972–2026), featured verified activities, training & camps preview, Roll of Honour & achievements highlights, 2016–2026 Annual Report archive strip, authentic photo gallery preview, institutional footer. |
| `/about` | About the Unit | Rajdhani College origin (1972) & Baramunda campus (1979), NCC 1/3 COY establishment (1979), historical affiliation (6th Odisha Battalion NCC Puri, Berhampur Group), co-curricular ecosystem (NCC, Red Cross, NSS), Unit Office & Uniform Gallery showcase, authentic disclaimer. |
| `/history` | History & Timeline | Interactive chronological timeline from 1972/1979 through 2026 with expandable year milestones, source citations, and verified verification badges distinguishing text records vs physical board records vs copied/missing sections. |
| `/leadership` | Leadership & Officers | Historical succession of 8 NCC Officers (1979–present) transcribed from the unit's physical board, `Lt. Dr. B.B. Mohapatra` PRCN Training (OTA Kamptee 2018–19) showcase, Battalion/College leadership documented in reports. |
| `/cadets` | Cadet Corner | Privacy-first cohort analytics (2016–2026 SD/SW enrollment trends), Cadet Rank-Holders documented per year, 39-entry Roll of Honour (2003–2023), Academic `'B'` & `'C'` Certificate Exam Results (2016–2019 verified tables + missing-data notice for 2020–2026), Post-Training Career placements (22 documented alumni). |
| `/training` | Training & Syllabus | Complete SD/SW (Army) 3-year Block & Detailed Syllabus (Common Subjects: 66/72/72 periods; Specialised Subjects: 24/33/33 periods), expandable topic breakdowns (`N-1` to `OT-1`, `AF-1` to `C-5`), institutional parade & BN-level training highlights. |
| `/camps` | Camps Archive | Filterable & searchable archive of National, State/Group/Battalion (CATC/ATC/Pre-RDC/TSC), Leadership (ALC/BLC), and Army Attachment (AAC) camps across 2016–2026 with participants, venues, dates, and authentic camp photos. |
| `/activities` | Activities & Outreach | Searchable archive of community development, social outreach, national celebrations, COVID-19 response, sports volunteering, and environmental drives with year & category filters. |
| `/achievements` | Achievements | Institutional awards (Best Institution by 6(O) Bn Puri, State RDC Parade Champion Shields 2015/2016/2017/2023, DDG Appreciation), National selections (RDC, TSC, YEP Singapore, DG Medallion, IMA, OTA Kamptee), Officer honours, and Certificate milestones. |
| `/gallery` | Photo Gallery | Responsive masonry/grid visual archive of extracted authentic photographs from 2016–2026 filtered by Year and Category (Office & Boards, Camps, Parades, Training, Community Service, Achievements), with keyboard-accessible Lightbox. |
| `/reports` | Annual Reports (2016–2026) | Dedicated 11-year historical repository (`report-2016.pdf` through `report-2026.pdf`), year/status filter, metadata cards (PDF page span in merged archive, completeness status, verification flags), inline PDF viewer modal/panel, and direct PDF download. |
| `/contact` | Institutional Information | Verified unit & college address (`Rajdhani College, Baramunda, Bhubaneswar – 751003, Odisha`), Battalion affiliation (`6th Odisha Battalion, NCC, Puri`), explicit notice on unverified/unpublished phone/email channels, and archival verification contact guidance. |

## 2. Frontend Architecture (`src/`)
- **Stack:** React 19 + TypeScript + Vite + React Router (`HashRouter` or `BrowserRouter`) + Three.js / `@react-three/fiber` / `@react-three/drei` + GSAP (`ScrollTrigger`) + Lucide React.
- **Design System:** Deep charcoal (`#121413`), graphite (`#1B1E1C`), muted olive (`#556249` / `#6F7D61`), warm neutral (`#D8D3C8`), off-white (`#F4F1EA`), restrained antique brass/gold (`#B89B5E`). Typography: `Space Grotesk`, `Manrope`, `Inter`, `DM Sans` (loaded cleanly with system fallbacks).
- **3D Visual Direction (Original & Performant):**
  - Hero 3D scene (`HeroTopographyCanvas.tsx`): Procedural topographic relief mesh & contour rings + subtle rotating brass/olive geometric compass/astrolabe rings (no fake military emblems or unauthorised NCC logos), wrapped in `React.Suspense` with static SVG/CSS fallback, `prefers-reduced-motion` detection, and lighter mobile DPR/geometry.
  - Legacy/Archive 3D interactive accent (`ArchiveOrbCanvas.tsx` or subtle depth canvas) lazy-loaded only where supported.
- **Zero Non-Functional Controls:** Every button, filter, search box, modal, lightbox, PDF preview, and download triggers a real action with proper loading, empty, and error states.
