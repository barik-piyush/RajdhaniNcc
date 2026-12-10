import siteContent from './siteContent.json';

export const SITE_CONTENT = siteContent;

export const UNIT_IDENTITY = {
  unitTitle: siteContent.unitIdentity.unitTitle,
  institutionName: siteContent.unitIdentity.institutionName,
  locationShort: siteContent.unitIdentity.locationShort,
  affiliation: siteContent.unitIdentity.affiliation,
  groupAffiliation: siteContent.unitIdentity.groupAffiliation,
  establishedYear: siteContent.unitIdentity.establishedYear,
  collegeEveningStartYear: siteContent.unitIdentity.collegeEveningStartYear,
  motto: siteContent.unitIdentity.motto,
  heroEyebrow: siteContent.unitIdentity.heroEyebrow,
  heroHeadline: siteContent.unitIdentity.heroHeadline,
  heroSubheadline: siteContent.unitIdentity.heroSubheadline,
  aboutHeading: siteContent.unitIdentity.aboutHeading,
  aboutIntroLead: siteContent.unitIdentity.aboutIntroLead,
  aboutBody: siteContent.unitIdentity.aboutBody,
  coCurricularUnits: ['NCC (Army)', 'Red Cross', 'NSS'],
  disclaimer: siteContent.unitIdentity.footerDisclaimer,
  privacyNotice:
    'Personal cadet regimental numbers and cadet contact details are kept private and excluded from public cadet records.',
  anoContact: {
    rank: siteContent.anoContact.rank,
    name: siteContent.anoContact.name,
    designation: siteContent.anoContact.designation,
    phones: siteContent.anoContact.phones,
    institution: siteContent.unitIdentity.locationShort,
  },
  verifiedContact: {
    officeTitle: siteContent.anoContact.officeTitle,
    college: siteContent.anoContact.college,
    cityStatePin: siteContent.anoContact.cityStatePin,
    battalion: siteContent.anoContact.battalion,
    unitCampusMapUrl: siteContent.anoContact.unitCampusMapUrl,
    battalionHqMapUrl: siteContent.anoContact.battalionHqMapUrl,
  },
} as const;
