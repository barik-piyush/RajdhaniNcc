# Rajdhani College — NCC Army Wing (1/3 COY) Digital Archive

Institutional digital presence and historical archive (**2016–2026**) for the **National Cadet Corps (Army) 1/3 COY**, Rajdhani College, Bhubaneswar, Odisha (established **1979**, sub-unit of **6th Odisha Battalion, NCC, Puri** under **Berhampur Group**).

> **Disclaimer:** This is an institutional digital archive for the NCC (Army) Unit of Rajdhani College, Bhubaneswar. It is **not** an official portal of NCC Headquarters, Odisha Directorate, or any Central/State Defence organisation.

---

## Project Structure

```text
NCC/
├── docs/                          # Archival analysis, verification logs & original source files
│   ├── 2016-1-merged.pdf          # Complete 477-page merged historical report corpus (2016–2026)
│   ├── source-docx/               # Original annual report Word documents (2016.docx – 2024.docx)
│   ├── project-analysis.md        # Institutional scope, corpus boundaries & archival insights
│   ├── year-wise-records.md       # Chronological extraction across all 11 report years (2016–2026)
│   ├── content-inventory.md       # Structured dataset mapping & privacy policy
│   ├── data-verification.md       # Flagged discrepancies, duplicates & omissions
│   └── website-sitemap.md         # Route hierarchy & technical architecture
├── public/
│   ├── documents/                 # Losslessly split annual PDFs (report-2016.pdf – report-2026.pdf)
│   ├── images/                    # 387 curated documentary photographs organized by year (2016–2026)
│   └── _redirects                 # SPA routing rule for Netlify / Cloudflare Pages
├── src/
│   ├── components/
│   │   ├── 3d/                    # Three.js / R3F tactical topographic hero & WebGL fallback
│   │   ├── common/                # NCC crest SVG, PageHeader, PdfViewerModal, Search, Badges
│   │   ├── gallery/               # Accessible keyboard-navigable photo LightboxModal
│   │   ├── layout/                # Institutional Footer
│   │   └── navigation/            # Responsive Navbar & mobile drawer
│   ├── data/                      # Typed archival datasets (officers, cadets, camps, syllabus, etc.)
│   ├── hooks/                     # Media capability & reduced-motion hooks
│   ├── layouts/                   # MainLayout wrapper
│   ├── pages/                     # 12 functional route pages + 404 fallback
│   ├── styles/                    # Design tokens, tactical global CSS & layout styles
│   └── types/                     # TypeScript interfaces for archival entities
├── dist/                          # Production build output
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json                    # SPA rewrite rules for Vercel
└── vite.config.ts
```

---

## Development & Build Commands

On Windows PowerShell (if script execution policy restricts `npm.ps1`), use `npm.cmd`:

```powershell
# Install dependencies
npm.cmd install

# Start local development server (http://localhost:5173)
npm.cmd run dev

# Type-check and build production bundle into dist/
npm.cmd run build

# Preview production build locally (http://localhost:4173)
npm.cmd run preview
```

---

## Privacy & Archival Standards

- **Privacy Redaction:** Cadet regimental/enrollment numbers from the source reports are redacted across all web views; no personal phone numbers or residential addresses appear in the corpus or website.
- **Verification Transparency:** Source discrepancies (such as out-of-order PDF compilation, stale `"2016 session"` boilerplate, duplicated 2020/2021 sections, and omitted post-2019 exam/career tables) are preserved faithfully and documented in [docs/data-verification.md](docs/data-verification.md).
