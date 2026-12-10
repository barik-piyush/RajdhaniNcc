import { ACTIVITIES_ARCHIVE } from '../data/activities';
import { CADET_DIRECTORY } from '../data/cadetDirectory';
import {
  CAREER_PLACEMENTS,
  CERTIFICATE_RESULTS,
  ROLL_OF_HONOUR,
} from '../data/cadetsAndHonours';
import { CAMPS_ARCHIVE } from '../data/camps';

export interface CadetProfileMatch {
  id: string;
  name: string;
  rank: string;
  batch: string;
  division: 'SD' | 'SW' | 'Unknown';
  reportYears: number[];
  camps: {
    title: string;
    date?: string;
    location?: string;
  }[];
  honours: string[];
  certificates: string[];
  career?: {
    organization: string;
    designation: string;
    dateOfJoining: string;
  };
  activities: string[];
}

function norm(s: string): string {
  return s.toLowerCase().replace(/[^a-z]/g, '');
}

// Handles minor phonetic spelling differences in records (e.g. Choudhury vs Chaudhury)
function phoneticNorm(s: string): string {
  return norm(s)
    .replace(/au/g, 'o')
    .replace(/ou/g, 'o')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/sh/g, 's');
}

function nameMatches(a: string, b: string): boolean {
  const na = norm(a);
  const nb = norm(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  if (phoneticNorm(a) === phoneticNorm(b)) return true;
  return (na.length >= 6 && nb.includes(na)) || (nb.length >= 6 && na.includes(nb));
}

export function searchCadetProfiles(rawQuery: string): CadetProfileMatch[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);

  const matchedRoster = CADET_DIRECTORY.filter((entry) => {
    const full = `${entry.rank} ${entry.name} ${entry.batch}`.toLowerCase();
    return tokens.every((t) => full.includes(t) || phoneticNorm(full).includes(phoneticNorm(t)));
  });

  const results: CadetProfileMatch[] = matchedRoster.map((entry) => {
    const campMap = new Map<string, { title: string; date?: string; location?: string }>();

    for (const cStr of entry.camps) {
      campMap.set(cStr.toLowerCase(), { title: cStr });
    }

    for (const c of [...CAMPS_ARCHIVE].sort((a, b) => b.year - a.year)) {
      if (c.participants?.some((p) => nameMatches(p, entry.name))) {
        campMap.set(c.name.toLowerCase(), {
          title: c.name,
          date: c.dateRange,
          location: c.location,
        });
      }
    }

    const honours = [...ROLL_OF_HONOUR]
      .sort((a, b) => (b.yearTag ?? 0) - (a.yearTag ?? 0) || b.slNo - a.slNo)
      .filter((h) => nameMatches(h.name, entry.name))
      .map((h) => `${h.rank ? `${h.rank} ` : ''}${h.remark}`);

    const certificates: string[] = [];
    for (const exam of [...CERTIFICATE_RESULTS].sort((a, b) => b.year - a.year)) {
      for (const cand of exam.candidates) {
        if (nameMatches(cand.name, entry.name)) {
          certificates.push(`‘${exam.certificateType}’ Certificate (${exam.year}): ${cand.status}`);
        }
      }
    }

    const careerHit = [...CAREER_PLACEMENTS]
      .sort((a, b) => b.reportYear - a.reportYear)
      .find((car) => nameMatches(car.name, entry.name));

    const activities = [...ACTIVITIES_ARCHIVE]
      .sort((a, b) => b.year - a.year)
      .filter((act) => act.description.toLowerCase().includes(entry.name.toLowerCase()))
      .map((act) => `${act.title} (${act.year})`);

    return {
      id: entry.id,
      name: entry.name,
      rank: entry.rank,
      batch: entry.batch,
      division: entry.division,
      reportYears: entry.reportYears,
      camps: Array.from(campMap.values()),
      honours,
      certificates,
      career: careerHit
        ? {
            organization: careerHit.organization,
            designation: careerHit.designation,
            dateOfJoining: careerHit.dateOfJoining,
          }
        : undefined,
      activities,
    };
  });

  // Include alumni from Roll of Honour (2003-2015) if not already in roster
  for (const h of ROLL_OF_HONOUR) {
    if (h.name.toLowerCase() === 'rajdhani college') continue;
    const full = `${h.rank ?? ''} ${h.name} ${h.remark}`.toLowerCase();
    if (!tokens.every((t) => full.includes(t) || phoneticNorm(full).includes(phoneticNorm(t)))) continue;
    if (results.some((r) => nameMatches(r.name, h.name))) continue;

    const careerHit = CAREER_PLACEMENTS.find((car) => nameMatches(car.name, h.name));
    results.push({
      id: `hon-${h.slNo}`,
      name: h.name,
      rank: h.rank ?? 'CDT',
      batch: careerHit?.nccBatch ?? (h.yearTag ? `${h.yearTag} Cohort` : 'NA'),
      division: 'SD',
      reportYears: h.yearTag ? [h.yearTag] : [],
      camps: [],
      honours: [h.remark],
      certificates: [],
      career: careerHit
        ? {
            organization: careerHit.organization,
            designation: careerHit.designation,
            dateOfJoining: careerHit.dateOfJoining,
          }
        : undefined,
      activities: [],
    });
  }

  // Include alumni from Career Placements if not already matched
  for (const car of CAREER_PLACEMENTS) {
    const full = `${car.name} ${car.organization} ${car.designation} ${car.nccBatch}`.toLowerCase();
    if (!tokens.every((t) => full.includes(t) || phoneticNorm(full).includes(phoneticNorm(t)))) continue;
    if (results.some((r) => nameMatches(r.name, car.name))) continue;

    results.push({
      id: car.id,
      name: car.name,
      rank: 'Alumni',
      batch: car.nccBatch && car.nccBatch !== 'Not stated' ? car.nccBatch : 'NA',
      division: 'Unknown',
      reportYears: [car.reportYear],
      camps: [],
      honours: [],
      certificates: [],
      career: {
        organization: car.organization,
        designation: car.designation,
        dateOfJoining: car.dateOfJoining,
      },
      activities: [],
    });
  }

  return results
    .sort((a, b) => {
      const maxA = a.reportYears.length ? Math.max(...a.reportYears) : 0;
      const maxB = b.reportYears.length ? Math.max(...b.reportYears) : 0;
      if (maxB !== maxA) return maxB - maxA;
      return b.batch.localeCompare(a.batch);
    })
    .slice(0, 20);
}
