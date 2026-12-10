import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFile } from 'node:child_process';

const ROOT = process.cwd();
const PORT = 5179;
const DATA_DIR = path.join(ROOT, 'src', 'data');
const SITE_CONTENT_PATH = path.join(DATA_DIR, 'siteContent.json');
const GALLERY_TS_PATH = path.join(DATA_DIR, 'gallery.ts');
const CADET_DIR_TS_PATH = path.join(DATA_DIR, 'cadetDirectory.ts');
const OFFICERS_TS_PATH = path.join(DATA_DIR, 'officers.ts');
const CAMPS_TS_PATH = path.join(DATA_DIR, 'camps.ts');
const ACTIVITIES_TS_PATH = path.join(DATA_DIR, 'activities.ts');
const CATALOG_PATH = path.join(ROOT, 'tools', 'photo-catalog.json');
const PUBLIC_IMAGES_DIR = path.join(ROOT, 'public', 'images');

function evalTsExports(filePath, exportNames) {
  let code = fs.readFileSync(filePath, 'utf8');
  code = code.replace(/^\s*import\s+[\s\S]*?;\s*$/gm, '');
  code = code.replace(/export\s+interface\s+\w+\s*\{[\s\S]*?\}\s*/g, '');
  for (const name of exportNames) {
    const re = new RegExp(`export\\s+const\\s+${name}(?:\\s*:\\s*[^=]+)?\\s*=`, 'g');
    code = code.replace(re, `globalThis.${name} =`);
  }
  const ctx = vm.createContext({});
  vm.runInContext(code, ctx);
  const out = {};
  for (const name of exportNames) {
    out[name] = ctx[name] ?? [];
  }
  return out;
}

function readSiteContent() {
  return JSON.parse(fs.readFileSync(SITE_CONTENT_PATH, 'utf8'));
}

function writeSiteContent(data) {
  fs.writeFileSync(SITE_CONTENT_PATH, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function readGalleryItems() {
  const { GALLERY_PHOTOS } = evalTsExports(GALLERY_TS_PATH, ['GALLERY_PHOTOS']);
  return GALLERY_PHOTOS || [];
}

function ensureCatalog() {
  const activeItems = readGalleryItems();
  let catalog = [];
  if (fs.existsSync(CATALOG_PATH)) {
    catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  } else {
    catalog = activeItems;
    fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2), 'utf8');
  }
  const activeIds = new Set(activeItems.map((x) => x.id));
  return { catalog, activeIds };
}

function writeGalleryTs(selectedItems) {
  const sorted = [...selectedItems].sort((a, b) => b.year - a.year || (a.pdfPage || 0) - (b.pdfPage || 0));
  const content =
    `import type { GalleryPhoto } from '../types/archive';\n\n` +
    `export const GALLERY_PHOTOS: GalleryPhoto[] = ${JSON.stringify(sorted, null, 2)};\n`;
  fs.writeFileSync(GALLERY_TS_PATH, content, 'utf8');
}

function readCadetDirectory() {
  const { CADET_DIRECTORY } = evalTsExports(CADET_DIR_TS_PATH, ['CADET_DIRECTORY']);
  return CADET_DIRECTORY || [];
}

function writeCadetDirectory(entries) {
  const header =
    `export interface CadetDirectoryEntry {\n` +
    `  id: string;\n` +
    `  name: string;\n` +
    `  rank: string;\n` +
    `  batch: string;\n` +
    `  division: 'SD' | 'SW' | 'Unknown';\n` +
    `  reportYears: number[];\n` +
    `  camps: string[];\n` +
    `}\n\n`;
  const content = header + `export const CADET_DIRECTORY: CadetDirectoryEntry[] = ${JSON.stringify(entries, null, 2)};\n`;
  fs.writeFileSync(CADET_DIR_TS_PATH, content, 'utf8');
}

function readOfficers() {
  return evalTsExports(OFFICERS_TS_PATH, ['OFFICER_SUCCESSION', 'DOCUMENTED_INSTITUTIONAL_LEADERS']);
}

function writeOfficersTs(officers, leaders) {
  const content =
    `import type { OfficerRecord } from '../types/archive';\n\n` +
    `export const OFFICER_SUCCESSION: OfficerRecord[] = ${JSON.stringify(officers, null, 2)};\n\n` +
    `export const DOCUMENTED_INSTITUTIONAL_LEADERS = ${JSON.stringify(leaders, null, 2)};\n`;
  fs.writeFileSync(OFFICERS_TS_PATH, content, 'utf8');
}

function readCamps() {
  const { CAMPS_ARCHIVE } = evalTsExports(CAMPS_TS_PATH, ['CAMPS_ARCHIVE']);
  return CAMPS_ARCHIVE || [];
}

function writeCampsTs(camps) {
  const content =
    `import type { CampRecord } from '../types/archive';\n\n` +
    `export const CAMPS_ARCHIVE: CampRecord[] = ${JSON.stringify(camps, null, 2)};\n`;
  fs.writeFileSync(CAMPS_TS_PATH, content, 'utf8');
}

function readActivities() {
  const { ACTIVITIES_ARCHIVE } = evalTsExports(ACTIVITIES_TS_PATH, ['ACTIVITIES_ARCHIVE']);
  return ACTIVITIES_ARCHIVE || [];
}

function writeActivitiesTs(activities) {
  const content =
    `import type { ActivityRecord } from '../types/archive';\n\n` +
    `export const ACTIVITIES_ARCHIVE: ActivityRecord[] = ${JSON.stringify(activities, null, 2)};\n`;
  fs.writeFileSync(ACTIVITIES_TS_PATH, content, 'utf8');
}

function execNodeScript(scriptRelPath, args) {
  return new Promise((resolve, reject) => {
    const absScript = path.join(ROOT, scriptRelPath);
    execFile(process.execPath, [absScript, ...args], { cwd: ROOT }, (err, stdout, stderr) => {
      if (err) reject(new Error(stderr || stdout || err.message));
      else resolve(stdout);
    });
  });
}

async function runBuild() {
  await execNodeScript('node_modules/typescript/bin/tsc', ['-b']);
  return execNodeScript('node_modules/vite/bin/vite.js', ['build']);
}

const STUDIO_HTML = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NCC 1/3 COY · Live Website Studio</title>
  <style>
    * { box-sizing: border-box; }
    :root {
      --bg: #090e09;
      --panel: #111810;
      --panel-2: #182216;
      --border: rgba(143, 173, 118, 0.28);
      --brass: #e2be4a;
      --ink: #f7f4ec;
      --muted: #c8c4b4;
      --danger: #b91c1c;
      --ok: #74b86c;
    }
    body {
      margin: 0;
      font-family: Inter, system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.45;
    }
    header {
      position: sticky;
      top: 0;
      z-index: 60;
      background: rgba(12, 18, 11, 0.96);
      backdrop-filter: blur(12px);
      border-bottom: 2px solid var(--brass);
      padding: 12px 24px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    h1 { margin: 0; font-size: 1.08rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--brass); }
    .sub { font-size: 0.78rem; color: var(--muted); margin-top: 2px; }
    .controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    button, select, input, textarea {
      font: inherit;
      color: var(--ink);
      background: var(--panel-2);
      border: 1px solid var(--border);
      border-radius: 4px;
    }
    button, a.btn {
      padding: 8px 14px;
      cursor: pointer;
      font-size: 0.84rem;
      font-weight: 600;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--panel-2);
      color: var(--ink);
      border: 1px solid var(--border);
      border-radius: 4px;
    }
    button:hover, a.btn:hover { border-color: var(--brass); }
    button.primary { background: var(--brass); color: #111610; border-color: var(--brass); }
    button.primary:hover { background: #f0cf65; }
    button.danger { background: rgba(127, 29, 29, 0.7); border-color: var(--danger); }
    button:disabled { opacity: 0.55; cursor: wait; }
    .tabs {
      max-width: 1360px;
      margin: 0 auto;
      padding: 14px 24px 0;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      border-bottom: 1px solid var(--border);
    }
    .tab {
      padding: 10px 16px;
      border-radius: 5px 5px 0 0;
      border: 1px solid transparent;
      border-bottom: none;
      background: transparent;
      color: var(--muted);
      font-weight: 600;
      font-size: 0.86rem;
    }
    .tab.active {
      background: var(--panel);
      color: var(--brass);
      border-color: var(--border);
    }
    main {
      max-width: 1360px;
      margin: 0 auto;
      padding: 20px 24px 70px;
    }
    .panel {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 20px;
      margin-bottom: 20px;
    }
    .panel h2 {
      margin: 0 0 14px;
      font-size: 1rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--brass);
      border-bottom: 1px solid var(--border);
      padding-bottom: 8px;
    }
    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 14px;
    }
    .field { display: flex; flex-direction: column; gap: 5px; }
    .field.full { grid-column: 1 / -1; }
    .field label {
      font-size: 0.74rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--muted);
      font-weight: 700;
    }
    .field input, .field textarea, .field select {
      padding: 9px 11px;
      font-size: 0.88rem;
      width: 100%;
    }
    .field textarea { min-height: 76px; resize: vertical; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.88rem;
    }
    th, td {
      text-align: left;
      padding: 10px 12px;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    th {
      color: var(--brass);
      font-size: 0.76rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    td input, td select, td textarea {
      padding: 6px 8px;
      font-size: 0.84rem;
      width: 100%;
    }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip {
      padding: 6px 12px;
      border-radius: 4px;
      background: var(--panel);
      border: 1px solid var(--border);
      font-size: 0.82rem;
    }
    .chip.active { background: var(--brass); color: #111610; border-color: var(--brass); }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 14px;
    }
    .card {
      background: var(--panel);
      border: 2px solid var(--border);
      border-radius: 6px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      cursor: pointer;
    }
    .card.selected { border-color: var(--ok); }
    .card:not(.selected) { opacity: 0.48; border-color: var(--danger); }
    .card img { width: 100%; height: 160px; object-fit: cover; background: #000; }
    .card-body {
      padding: 9px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 0.8rem;
    }
    .pill {
      padding: 2px 8px;
      border-radius: 3px;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
    }
    .pill.on { background: rgba(116, 184, 108, 0.24); color: #cff2ca; }
    .pill.off { background: rgba(185, 28, 28, 0.35); color: #fecaca; }
    .star-btn {
      padding: 3px 8px;
      font-size: 0.74rem;
      border-radius: 3px;
    }
    .star-btn.featured { background: var(--brass); color: #111610; border-color: var(--brass); }
    #status { font-size: 0.83rem; color: var(--brass); font-weight: 600; }
    .record-card {
      border: 1px solid var(--border);
      background: rgba(24, 34, 22, 0.55);
      border-radius: 5px;
      padding: 14px;
      margin-bottom: 12px;
    }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>NCC 1/3 COY · Live Website Studio</h1>
      <div class="sub">Edit text, contact info, B &amp; C Certificate results (2016–2025), photos, cadets, officers, camps &amp; activities — then click Save &amp; Publish.</div>
    </div>
    <div class="controls">
      <span id="status">Loading website data...</span>
      <a class="btn" href="http://localhost:4173/" target="_blank" rel="noreferrer">Open Live Website ↗</a>
      <button type="button" id="saveAllBtn" class="primary">Save &amp; Publish Website</button>
    </div>
  </header>

  <nav class="tabs" id="tabs">
    <button type="button" class="tab active" data-tab="site">Site Text &amp; Contact</button>
    <button type="button" class="tab" data-tab="certs">B &amp; C Results (2016–2025)</button>
    <button type="button" class="tab" data-tab="photos">Photo Gallery</button>
    <button type="button" class="tab" data-tab="cadets">Cadets &amp; Alumni</button>
    <button type="button" class="tab" data-tab="officers">Officers</button>
    <button type="button" class="tab" data-tab="ops">Camps &amp; Activities</button>
  </nav>

  <main>
    <!-- TAB 1: SITE TEXT & CONTACT -->
    <section id="tab-site">
      <div class="panel">
        <h2>Unit Identity &amp; Hero Section</h2>
        <div class="form-grid" id="identityForm"></div>
      </div>
      <div class="panel">
        <h2>ANO Contact, Office Address &amp; Map Links</h2>
        <div class="form-grid" id="contactForm"></div>
      </div>
      <div class="panel">
        <h2>Soldier&apos;s Path Creed &amp; Pillars (Homepage)</h2>
        <div class="form-grid" id="soldierForm"></div>
      </div>
    </section>

    <!-- TAB 2: B & C CERTIFICATE PASS RATES -->
    <section id="tab-certs" class="hidden">
      <div class="panel">
        <h2>&lsquo;B&rsquo; &amp; &lsquo;C&rsquo; Certificate Passing Percentages (2016–2025)</h2>
        <p style="font-size:0.84rem;color:var(--muted);margin-top:0;">
          Enter exact percentages (e.g. <code>92.50%</code>) or leave <code>NA</code> where official battalion records are pending. Changes appear live on the Cadets &amp; Alumni page.
        </p>
        <table>
          <thead>
            <tr>
              <th style="width:120px;">Year</th>
              <th>&lsquo;B&rsquo; Certificate Passing %</th>
              <th>&lsquo;C&rsquo; Certificate Passing %</th>
            </tr>
          </thead>
          <tbody id="certTableBody"></tbody>
        </table>
      </div>
    </section>

    <!-- TAB 3: PHOTO GALLERY -->
    <section id="tab-photos" class="hidden">
      <div class="panel">
        <div class="toolbar">
          <div class="chips" id="yearChips"></div>
          <div class="chips">
            <button type="button" class="chip active" data-vis="all">All</button>
            <button type="button" class="chip" data-vis="on">Shown Only</button>
            <button type="button" class="chip" data-vis="off">Hidden Only</button>
            <button type="button" class="chip" data-vis="featured">Home Featured</button>
          </div>
        </div>
        <div class="toolbar">
          <span id="photoStats" style="font-size:0.84rem;color:var(--muted);"></span>
          <div class="chips">
            <button type="button" id="selectYearBtn">Show All in View</button>
            <button type="button" id="deselectYearBtn" class="danger">Hide All in View</button>
          </div>
        </div>
        <div class="grid" id="photoGrid"></div>
      </div>
    </section>

    <!-- TAB 4: CADETS & ALUMNI -->
    <section id="tab-cadets" class="hidden">
      <div class="panel">
        <div class="toolbar">
          <input type="text" id="cadetSearch" placeholder="Search cadets by name, rank, batch, or camp..." style="min-width:280px;padding:8px 12px;" />
          <div class="chips">
            <span id="cadetCount" style="font-size:0.84rem;color:var(--muted);align-self:center;margin-right:8px;"></span>
            <button type="button" id="addCadetBtn" class="primary">+ Add Cadet / Alumni</button>
          </div>
        </div>
        <div id="cadetList"></div>
      </div>
    </section>

    <!-- TAB 5: OFFICERS -->
    <section id="tab-officers" class="hidden">
      <div class="panel">
        <div class="toolbar">
          <h2 style="border:none;margin:0;padding:0;">Unit NCC Officers &amp; CTOs Succession</h2>
          <button type="button" id="addOfficerBtn" class="primary">+ Add Officer</button>
        </div>
        <table>
          <thead>
            <tr>
              <th style="width:70px;">Sl</th>
              <th style="width:110px;">Rank</th>
              <th style="width:220px;">Name</th>
              <th style="width:130px;">From</th>
              <th style="width:150px;">To</th>
              <th style="width:90px;">Serving</th>
              <th>Source / Unit Note</th>
              <th style="width:80px;">Action</th>
            </tr>
          </thead>
          <tbody id="officerTableBody"></tbody>
        </table>
      </div>
    </section>

    <!-- TAB 6: CAMPS & ACTIVITIES -->
    <section id="tab-ops" class="hidden">
      <div class="panel">
        <div class="toolbar">
          <div class="chips">
            <button type="button" class="chip active" data-opmode="camps" id="opCampsBtn">Camps Archive</button>
            <button type="button" class="chip" data-opmode="activities" id="opActsBtn">Activities &amp; Outreach</button>
          </div>
          <div class="chips">
            <input type="text" id="opsSearch" placeholder="Filter by title, year, location..." style="min-width:240px;padding:7px 11px;" />
            <button type="button" id="addOpsBtn" class="primary">+ Add Record</button>
          </div>
        </div>
        <div id="opsList"></div>
      </div>
    </section>
  </main>

  <script>
    let state = {
      siteContent: null,
      catalog: [],
      activePhotoIds: new Set(),
      cadets: [],
      officers: [],
      leaders: [],
      camps: [],
      activities: []
    };

    let currentTab = 'site';
    let photoYear = '2026';
    let photoVis = 'all';
    let opsMode = 'camps';
    let isDirty = false;

    function markDirty(msg) {
      isDirty = true;
      document.getElementById('status').textContent = msg || 'Unsaved changes — click Save & Publish Website';
    }

    function esc(v) {
      return String(v ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    // Tabs
    document.querySelectorAll('#tabs .tab').forEach(btn => {
      btn.onclick = () => {
        currentTab = btn.dataset.tab;
        document.querySelectorAll('#tabs .tab').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('main > section').forEach(sec => {
          sec.classList.toggle('hidden', sec.id !== 'tab-' + currentTab);
        });
      };
    });

    async function loadAll() {
      const res = await fetch('/api/state');
      const data = await res.json();
      state.siteContent = data.siteContent;
      state.catalog = (data.catalog || []).sort((a, b) => b.year - a.year || (a.pdfPage || 0) - (b.pdfPage || 0));
      state.activePhotoIds = new Set(data.activeIds || []);
      state.cadets = data.cadets || [];
      state.officers = data.officers || [];
      state.leaders = data.leaders || [];
      state.camps = data.camps || [];
      state.activities = data.activities || [];
      isDirty = false;
      renderSiteForms();
      renderCertTable();
      renderYearChips();
      renderPhotos();
      renderCadets();
      renderOfficers();
      renderOps();
      document.getElementById('status').textContent = 'Ready · All website records loaded';
    }

    // 1. SITE TEXT & CONTACT
    function addField(parent, label, val, onChange, multiline, full) {
      const wrap = document.createElement('div');
      wrap.className = 'field' + (full ? ' full' : '');
      wrap.innerHTML = '<label>' + esc(label) + '</label>';
      const el = document.createElement(multiline ? 'textarea' : 'input');
      if (!multiline) el.type = 'text';
      el.value = val ?? '';
      el.oninput = () => { onChange(el.value); markDirty(); };
      wrap.appendChild(el);
      parent.appendChild(wrap);
    }

    function renderSiteForms() {
      const sc = state.siteContent;
      const ui = sc.unitIdentity;
      const idEl = document.getElementById('identityForm');
      idEl.innerHTML = '';
      addField(idEl, 'Unit Title', ui.unitTitle, v => ui.unitTitle = v);
      addField(idEl, 'Institution Name', ui.institutionName, v => ui.institutionName = v);
      addField(idEl, 'Location Short', ui.locationShort, v => ui.locationShort = v);
      addField(idEl, 'Battalion Affiliation', ui.affiliation, v => ui.affiliation = v);
      addField(idEl, 'Group Affiliation', ui.groupAffiliation, v => ui.groupAffiliation = v);
      addField(idEl, 'Unit Motto', ui.motto, v => ui.motto = v);
      addField(idEl, 'Hero Eyebrow', ui.heroEyebrow, v => ui.heroEyebrow = v, false, true);
      addField(idEl, 'Hero Headline', ui.heroHeadline, v => ui.heroHeadline = v, false, true);
      addField(idEl, 'Hero Subheadline', ui.heroSubheadline, v => ui.heroSubheadline = v, true, true);
      addField(idEl, 'About Page Heading', ui.aboutHeading, v => ui.aboutHeading = v, false, true);
      addField(idEl, 'About Intro Lead', ui.aboutIntroLead, v => ui.aboutIntroLead = v, true, true);
      addField(idEl, 'About Institutional Body', ui.aboutBody, v => ui.aboutBody = v, true, true);
      addField(idEl, 'Footer Disclaimer', ui.footerDisclaimer, v => ui.footerDisclaimer = v, true, true);

      const ac = sc.anoContact;
      const ctEl = document.getElementById('contactForm');
      ctEl.innerHTML = '';
      addField(ctEl, 'ANO Rank', ac.rank, v => ac.rank = v);
      addField(ctEl, 'ANO Full Name', ac.name, v => ac.name = v);
      addField(ctEl, 'ANO Designation', ac.designation, v => ac.designation = v, false, true);
      addField(ctEl, 'Phones (comma separated)', (ac.phones || []).join(', '), v => {
        ac.phones = v.split(',').map(x => x.trim()).filter(Boolean);
      });
      addField(ctEl, 'Office Title', ac.officeTitle, v => ac.officeTitle = v);
      addField(ctEl, 'College Name', ac.college, v => ac.college = v);
      addField(ctEl, 'City, State & PIN', ac.cityStatePin, v => ac.cityStatePin = v);
      addField(ctEl, 'Battalion Address', ac.battalion, v => ac.battalion = v);
      addField(ctEl, 'Unit Campus Google Maps URL', ac.unitCampusMapUrl, v => ac.unitCampusMapUrl = v, false, true);
      addField(ctEl, 'Battalion HQ Google Maps URL', ac.battalionHqMapUrl, v => ac.battalionHqMapUrl = v, false, true);

      const ss = sc.soldierSection;
      const soEl = document.getElementById('soldierForm');
      soEl.innerHTML = '';
      addField(soEl, 'Section Eyebrow', ss.eyebrow, v => ss.eyebrow = v);
      addField(soEl, 'Section Heading', ss.heading, v => ss.heading = v);
      addField(soEl, 'Creed Eyebrow', ss.creedEyebrow, v => ss.creedEyebrow = v);
      addField(soEl, 'Creed Heading', ss.creedHeading, v => ss.creedHeading = v);
      addField(soEl, 'Creed Statement', ss.creedBody, v => ss.creedBody = v, true, true);
      (ss.pillars || []).forEach((p, idx) => {
        addField(soEl, 'Pillar ' + (idx + 1) + ' Title (' + p.code + ')', p.title, v => p.title = v);
        addField(soEl, 'Pillar ' + (idx + 1) + ' Metric', p.metric, v => p.metric = v);
        addField(soEl, 'Pillar ' + (idx + 1) + ' Description', p.description, v => p.description = v, true, true);
      });
    }

    // 2. B & C CERTIFICATE PASS RATES
    function renderCertTable() {
      const tbody = document.getElementById('certTableBody');
      tbody.innerHTML = '';
      const rows = (state.siteContent.certificatePassRates || []).sort((a, b) => b.year - a.year);
      rows.forEach((row) => {
        const tr = document.createElement('tr');
        const tdYear = document.createElement('td');
        tdYear.innerHTML = '<strong>' + row.year + '</strong>';
        const tdB = document.createElement('td');
        const inB = document.createElement('input');
        inB.value = row.bCertPass || 'NA';
        inB.oninput = () => { row.bCertPass = inB.value.trim() || 'NA'; markDirty(); };
        tdB.appendChild(inB);

        const tdC = document.createElement('td');
        const inC = document.createElement('input');
        inC.value = row.cCertPass || 'NA';
        inC.oninput = () => { row.cCertPass = inC.value.trim() || 'NA'; markDirty(); };
        tdC.appendChild(inC);

        tr.appendChild(tdYear);
        tr.appendChild(tdB);
        tr.appendChild(tdC);
        tbody.appendChild(tr);
      });
    }

    // 3. PHOTO GALLERY
    function renderYearChips() {
      const years = [...new Set(state.catalog.map(p => String(p.year)))].sort((a, b) => Number(b) - Number(a));
      const wrap = document.getElementById('yearChips');
      wrap.innerHTML = '';
      ['All', ...years].forEach(y => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip' + (photoYear === y ? ' active' : '');
        btn.textContent = y === 'All' ? 'All Years (2026–2016)' : y;
        btn.onclick = () => { photoYear = y; renderYearChips(); renderPhotos(); };
        wrap.appendChild(btn);
      });
    }

    document.querySelectorAll('[data-vis]').forEach(btn => {
      btn.onclick = () => {
        photoVis = btn.dataset.vis;
        document.querySelectorAll('[data-vis]').forEach(b => b.classList.toggle('active', b === btn));
        renderPhotos();
      };
    });

    function getFilteredPhotos() {
      const featSet = new Set(state.siteContent.featuredGalleryIds || []);
      return state.catalog.filter(p => {
        if (photoYear !== 'All' && String(p.year) !== photoYear) return false;
        const isOn = state.activePhotoIds.has(p.id);
        if (photoVis === 'on' && !isOn) return false;
        if (photoVis === 'off' && isOn) return false;
        if (photoVis === 'featured' && !featSet.has(p.id)) return false;
        return true;
      });
    }

    function renderPhotos() {
      const featSet = new Set(state.siteContent.featuredGalleryIds || []);
      const items = getFilteredPhotos();
      document.getElementById('photoStats').textContent =
        state.activePhotoIds.size + ' / ' + state.catalog.length + ' photos shown · ' + featSet.size + ' featured on Home';
      const grid = document.getElementById('photoGrid');
      grid.innerHTML = '';
      items.forEach(p => {
        const isOn = state.activePhotoIds.has(p.id);
        const isFeat = featSet.has(p.id);
        const card = document.createElement('div');
        card.className = 'card' + (isOn ? ' selected' : '');
        card.onclick = () => {
          if (state.activePhotoIds.has(p.id)) state.activePhotoIds.delete(p.id);
          else state.activePhotoIds.add(p.id);
          markDirty();
          renderPhotos();
        };

        const starBtn = document.createElement('button');
        starBtn.type = 'button';
        starBtn.className = 'star-btn' + (isFeat ? ' featured' : '');
        starBtn.textContent = isFeat ? '★ Home' : '☆ Home';
        starBtn.onclick = (e) => {
          e.stopPropagation();
          const arr = state.siteContent.featuredGalleryIds || [];
          const idx = arr.indexOf(p.id);
          if (idx >= 0) arr.splice(idx, 1);
          else arr.push(p.id);
          state.siteContent.featuredGalleryIds = arr;
          markDirty();
          renderPhotos();
        };

        card.innerHTML = '<img src="' + esc(p.src) + '" loading="lazy" alt="Year ' + esc(p.year) + '" />';
        const body = document.createElement('div');
        body.className = 'card-body';
        body.innerHTML = '<span>' + p.year + '</span>';
        const right = document.createElement('div');
        right.style.display = 'flex';
        right.style.gap = '6px';
        right.style.alignItems = 'center';
        right.appendChild(starBtn);
        const pill = document.createElement('span');
        pill.className = 'pill ' + (isOn ? 'on' : 'off');
        pill.textContent = isOn ? 'Shown' : 'Hidden';
        right.appendChild(pill);
        body.appendChild(right);
        card.appendChild(body);
        grid.appendChild(card);
      });
    }

    document.getElementById('selectYearBtn').onclick = () => {
      getFilteredPhotos().forEach(p => state.activePhotoIds.add(p.id));
      markDirty();
      renderPhotos();
    };
    document.getElementById('deselectYearBtn').onclick = () => {
      getFilteredPhotos().forEach(p => state.activePhotoIds.delete(p.id));
      markDirty();
      renderPhotos();
    };

    // 4. CADETS & ALUMNI
    document.getElementById('cadetSearch').oninput = renderCadets;
    document.getElementById('addCadetBtn').onclick = () => {
      state.cadets.unshift({
        id: 'cdt-custom-' + Date.now(),
        name: 'New Cadet Name',
        rank: 'CDT',
        batch: '2024–2027',
        division: 'SD',
        reportYears: [2025],
        camps: []
      });
      markDirty();
      renderCadets();
    };

    function renderCadets() {
      const q = document.getElementById('cadetSearch').value.trim().toLowerCase();
      const filtered = state.cadets.filter(c => {
        if (!q) return true;
        return (c.name + ' ' + c.rank + ' ' + c.batch + ' ' + (c.camps || []).join(' ')).toLowerCase().includes(q);
      });
      const shown = filtered.slice(0, 60);
      document.getElementById('cadetCount').textContent =
        'Showing ' + shown.length + ' of ' + filtered.length + ' matching (' + state.cadets.length + ' total)';
      const list = document.getElementById('cadetList');
      list.innerHTML = '';
      shown.forEach(c => {
        const box = document.createElement('div');
        box.className = 'record-card';
        const grid = document.createElement('div');
        grid.className = 'form-grid';

        addField(grid, 'Full Name', c.name, v => c.name = v);
        addField(grid, 'Rank', c.rank, v => c.rank = v);
        addField(grid, 'Batch', c.batch, v => c.batch = v);

        const divWrap = document.createElement('div');
        divWrap.className = 'field';
        divWrap.innerHTML = '<label>Division</label>';
        const sel = document.createElement('select');
        ['SD', 'SW', 'Unknown'].forEach(optVal => {
          const o = document.createElement('option');
          o.value = optVal;
          o.textContent = optVal;
          if (c.division === optVal) o.selected = true;
          sel.appendChild(o);
        });
        sel.onchange = () => { c.division = sel.value; markDirty(); };
        divWrap.appendChild(sel);
        grid.appendChild(divWrap);

        addField(grid, 'Report Years (comma sep)', (c.reportYears || []).join(', '), v => {
          c.reportYears = v.split(',').map(x => parseInt(x.trim(), 10)).filter(n => !isNaN(n));
        });
        addField(grid, 'Attended Camps (semicolon sep)', (c.camps || []).join('; '), v => {
          c.camps = v.split(';').map(x => x.trim()).filter(Boolean);
        }, false, true);

        box.appendChild(grid);
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'danger';
        delBtn.style.marginTop = '10px';
        delBtn.textContent = 'Delete Cadet';
        delBtn.onclick = () => {
          state.cadets = state.cadets.filter(x => x !== c);
          markDirty();
          renderCadets();
        };
        box.appendChild(delBtn);
        list.appendChild(box);
      });
    }

    // 5. OFFICERS
    document.getElementById('addOfficerBtn').onclick = () => {
      state.officers.push({
        slNo: state.officers.length + 1,
        rank: 'Lt.',
        name: 'Officer Name',
        fromDate: '',
        toDate: '',
        isCurrentOnBoard: false,
        sourceNote: ''
      });
      markDirty();
      renderOfficers();
    };

    function renderOfficers() {
      const tbody = document.getElementById('officerTableBody');
      tbody.innerHTML = '';
      state.officers.forEach((o, idx) => {
        const tr = document.createElement('tr');
        const tdSl = document.createElement('td');
        const inSl = document.createElement('input');
        inSl.type = 'number';
        inSl.value = o.slNo;
        inSl.oninput = () => { o.slNo = parseInt(inSl.value, 10) || idx + 1; markDirty(); };
        tdSl.appendChild(inSl);

        const mkCell = (val, setter) => {
          const td = document.createElement('td');
          const inp = document.createElement('input');
          inp.value = val || '';
          inp.oninput = () => { setter(inp.value); markDirty(); };
          td.appendChild(inp);
          return td;
        };

        const tdSrv = document.createElement('td');
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.style.width = 'auto';
        chk.checked = !!o.isCurrentOnBoard;
        chk.onchange = () => { o.isCurrentOnBoard = chk.checked; markDirty(); };
        tdSrv.appendChild(chk);

        const tdAct = document.createElement('td');
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'danger';
        del.textContent = 'Del';
        del.onclick = () => { state.officers.splice(idx, 1); markDirty(); renderOfficers(); };
        tdAct.appendChild(del);

        tr.appendChild(tdSl);
        tr.appendChild(mkCell(o.rank, v => o.rank = v));
        tr.appendChild(mkCell(o.name, v => o.name = v));
        tr.appendChild(mkCell(o.fromDate, v => o.fromDate = v));
        tr.appendChild(mkCell(o.toDate, v => o.toDate = v));
        tr.appendChild(tdSrv);
        tr.appendChild(mkCell(o.sourceNote, v => o.sourceNote = v));
        tr.appendChild(tdAct);
        tbody.appendChild(tr);
      });
    }

    // 6. CAMPS & ACTIVITIES
    document.getElementById('opCampsBtn').onclick = () => {
      opsMode = 'camps';
      document.getElementById('opCampsBtn').classList.add('active');
      document.getElementById('opActsBtn').classList.remove('active');
      renderOps();
    };
    document.getElementById('opActsBtn').onclick = () => {
      opsMode = 'activities';
      document.getElementById('opActsBtn').classList.add('active');
      document.getElementById('opCampsBtn').classList.remove('active');
      renderOps();
    };
    document.getElementById('opsSearch').oninput = renderOps;
    document.getElementById('addOpsBtn').onclick = () => {
      if (opsMode === 'camps') {
        state.camps.unshift({
          id: 'camp-custom-' + Date.now(),
          year: 2026,
          name: 'New Camp Entry',
          category: 'CATC / ATC',
          level: 'State / Group / Battalion',
          dateRange: '',
          location: 'Bhubaneswar',
          participantCountLabel: '',
          sourceCitation: ''
        });
      } else {
        state.activities.unshift({
          id: 'act-custom-' + Date.now(),
          year: 2026,
          title: 'New Activity / Outreach',
          category: 'Awareness & Community Outreach',
          date: '',
          location: 'Rajdhani College, Bhubaneswar',
          participantCount: '',
          description: '',
          sourceCitation: ''
        });
      }
      markDirty();
      renderOps();
    };

    function renderOps() {
      const q = document.getElementById('opsSearch').value.trim().toLowerCase();
      const arr = opsMode === 'camps' ? state.camps : state.activities;
      const sorted = [...arr].sort((a, b) => b.year - a.year).filter(x => {
        if (!q) return true;
        return JSON.stringify(x).toLowerCase().includes(q);
      });
      const list = document.getElementById('opsList');
      list.innerHTML = '';
      sorted.slice(0, 50).forEach(item => {
        const box = document.createElement('div');
        box.className = 'record-card';
        const grid = document.createElement('div');
        grid.className = 'form-grid';

        if (opsMode === 'camps') {
          addField(grid, 'Camp Name', item.name, v => item.name = v);
          addField(grid, 'Year', String(item.year), v => item.year = parseInt(v, 10) || 2026);
          addField(grid, 'Category', item.category, v => item.category = v);
          addField(grid, 'Level', item.level, v => item.level = v);
          addField(grid, 'Date Range', item.dateRange, v => item.dateRange = v);
          addField(grid, 'Location', item.location, v => item.location = v);
          addField(grid, 'Participant Count / Info', item.participantCountLabel, v => item.participantCountLabel = v);
          addField(grid, 'Image Path (optional)', item.image || '', v => { if (v) item.image = v; else delete item.image; });
          addField(grid, 'Description (optional)', item.description || '', v => { if (v) item.description = v; else delete item.description; }, true, true);
        } else {
          addField(grid, 'Activity Title', item.title, v => item.title = v);
          addField(grid, 'Year', String(item.year), v => item.year = parseInt(v, 10) || 2026);
          addField(grid, 'Category', item.category, v => item.category = v);
          addField(grid, 'Date', item.date, v => item.date = v);
          addField(grid, 'Location', item.location, v => item.location = v);
          addField(grid, 'Participant Count', item.participantCount || '', v => item.participantCount = v);
          addField(grid, 'Image Path (optional)', item.image || '', v => { if (v) item.image = v; else delete item.image; });
          addField(grid, 'Description', item.description, v => item.description = v, true, true);
        }

        box.appendChild(grid);
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'danger';
        del.style.marginTop = '10px';
        del.textContent = 'Delete Record';
        del.onclick = () => {
          if (opsMode === 'camps') state.camps = state.camps.filter(x => x !== item);
          else state.activities = state.activities.filter(x => x !== item);
          markDirty();
          renderOps();
        };
        box.appendChild(del);
        list.appendChild(box);
      });
    }

    async function saveAll() {
      const btn = document.getElementById('saveAllBtn');
      btn.disabled = true;
      btn.textContent = 'Saving & Rebuilding...';
      document.getElementById('status').textContent = 'Writing source files & rebuilding live site...';
      try {
        const res = await fetch('/api/save-all', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            siteContent: state.siteContent,
            selectedPhotoIds: Array.from(state.activePhotoIds),
            cadets: state.cadets,
            officers: state.officers,
            leaders: state.leaders,
            camps: state.camps,
            activities: state.activities
          })
        });
        const out = await res.json();
        if (!res.ok || !out.ok) throw new Error(out.message || 'Save failed');
        isDirty = false;
        document.getElementById('status').textContent = out.message;
      } catch (e) {
        document.getElementById('status').textContent = 'Build/Save Error: ' + e.message;
      } finally {
        btn.disabled = false;
        btn.textContent = 'Save & Publish Website';
      }
    }

    document.getElementById('saveAllBtn').onclick = saveAll;
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveAll();
      }
    });

    loadAll();
  </script>
</body>
</html>`;

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && urlPath === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(STUDIO_HTML);
    return;
  }

  if (req.method === 'GET' && urlPath === '/api/state') {
    try {
      const { catalog, activeIds } = ensureCatalog();
      const { OFFICER_SUCCESSION, DOCUMENTED_INSTITUTIONAL_LEADERS } = readOfficers();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          siteContent: readSiteContent(),
          catalog,
          activeIds: Array.from(activeIds),
          cadets: readCadetDirectory(),
          officers: OFFICER_SUCCESSION,
          leaders: DOCUMENTED_INSTITUTIONAL_LEADERS,
          camps: readCamps(),
          activities: readActivities(),
        })
      );
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, message: err.message }));
    }
    return;
  }

  if (req.method === 'POST' && urlPath === '/api/save-all') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', async () => {
      try {
        const payload = JSON.parse(body || '{}');
        if (payload.siteContent) writeSiteContent(payload.siteContent);
        if (Array.isArray(payload.selectedPhotoIds)) {
          const idSet = new Set(payload.selectedPhotoIds);
          const { catalog } = ensureCatalog();
          writeGalleryTs(catalog.filter((item) => idSet.has(item.id)));
        }
        if (Array.isArray(payload.cadets)) writeCadetDirectory(payload.cadets);
        if (Array.isArray(payload.officers)) {
          const current = readOfficers();
          writeOfficersTs(payload.officers, payload.leaders || current.DOCUMENTED_INSTITUTIONAL_LEADERS);
        }
        if (Array.isArray(payload.camps)) writeCampsTs(payload.camps);
        if (Array.isArray(payload.activities)) writeActivitiesTs(payload.activities);

        await runBuild();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, message: 'Published! Website rebuilt & live on port 4173.' }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, message: err.message }));
      }
    });
    return;
  }

  if (req.method === 'GET' && urlPath === '/api/photos') {
    const { catalog, activeIds } = ensureCatalog();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ catalog, activeIds: Array.from(activeIds) }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/api/save') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', async () => {
      try {
        const { selectedIds } = JSON.parse(body || '{}');
        const idSet = new Set(selectedIds || []);
        const { catalog } = ensureCatalog();
        const chosen = catalog.filter((item) => idSet.has(item.id));
        writeGalleryTs(chosen);
        await runBuild();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, message: `Saved ${chosen.length} photos & rebuilt website!` }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, message: err.message }));
      }
    });
    return;
  }

  if (req.method === 'GET' && urlPath.startsWith('/images/')) {
    const safeRel = path.normalize(urlPath.replace(/^\/images\//, '')).replace(/^(\.\.(\/|\\|$))+/, '');
    const filePath = path.join(PUBLIC_IMAGES_DIR, safeRel);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
      res.writeHead(200, { 'Content-Type': mime });
      fs.createReadStream(filePath).pipe(res);
      return;
    }
  }

  res.writeHead(404);
  res.end('Not found');
});

ensureCatalog();
server.listen(PORT, '0.0.0.0', () => {
  console.log(`NCC Live Website Studio running at http://localhost:${PORT}/`);
});
