export const SITE_FAVICON = "/favicon.png";
export const SITE_LOGO = "/bee_logo_dark_transparent.webp";
export const SITE_TITLE = "Thomas Bolteau";
export const SITE_URL = "https://hexadecilab.com";
export const LANGUAGES = ["en", "fr"];
export const DEFAULT_LANGUAGE = "en";
interface WorkExperienceEntry {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
}

// Nav is built in src/i18n/ui.ts (getMenus) since it needs the UI dictionary,
// which itself imports LANGUAGES/DEFAULT_LANGUAGE from this file — keeping
// the dictionary out of config.ts avoids a circular import.

// Base URL for the R2 (or any S3-compatible) bucket serving public media.
// Point this at your custom domain in front of the bucket, e.g.
// "https://media.hexadecilab.com". Film entries normally use `videoWebUrl`
// (default playback) plus an optional `videoOriginalUrl` (explicit opt-in only).
// Set PUBLIC_MEDIA_BASE_URL in your .env to override for local/staging use.
export const MEDIA_BASE_URL = import.meta.env.PUBLIC_MEDIA_BASE_URL || "https://media.hexadecilab.com";

export const CONTACTS = {
  linkedIn: "https://www.linkedin.com/in/thomas-bolteau",
  github: "https://github.com/B33low",
  email: "mailto:thomas.bolteau50@gmail.com",
  linkoftrust: "https://mainnet.linkoftrust.org/explore?user=HyzNSD8EyQKPr85H7j8mLSs27gsDm9AXpyo47HRD8rq8",
};

export const WORK_EXPERIENCE: WorkExperienceEntry[] = [
  //   {
  //     company: "ENGIE GEMS",
  //     position: "VIE - Software Engineer",
  //     startDate: "2023",
  //     endDate: "2025",
  //   },
  //   {
  //     company: "NxP Semiconductors",
  //     position: "DevOps Intern",
  //     startDate: "2021",
  //     endDate: "2021",
  //   },
  //   {
  //     company: "Université Catholique de Louvain",
  //     position: "MASTER - Electrical Engineering",
  //     startDate: "2021",
  //     endDate: "2023",
  //   },
  //   {
  //     company: "Centrale Nantes",
  //     position: "ENGINEER DEGREE/MASTER - Embedded Systems Engineering",
  //     startDate: "2019",
  //     endDate: "2023",
  //   },
  //   {
  //     company: "CPGE Lycée Clemenceau",
  //     position: "PSI - Preparatory Classes - 296th/3200+ Concours Centrale-Supélec",
  //     startDate: "2017",
  //     endDate: "2019",
  //   },
];

