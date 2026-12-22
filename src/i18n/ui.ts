import { DEFAULT_LANGUAGE, LANGUAGES } from "../config";

export type Lang = "en" | "fr";

// All the text of the interface lives here. Titles and captions stay in the
// content files.
export const UI = {
  en: {
    description: "Videos, photos and watercolours by Thomas Bolteau.",
    about: "About",
    otherLanguage: "Français",
    articles: "Articles",
    back: "Back",
    play: "Play the video",
    original: "Open the full-size picture",
    me: {
      title: "About",
      bio: [
        "I'm Thomas, a French electronics engineer who works on embedded systems and video.",
        "The rest of the time I dive, learn to kitesurf, paint watercolours and crochet a little.",
        "I keep the things I like here, so I don't forget them.",
      ],
    },
    lightbox: {
      label: "Picture viewer",
      close: "Close",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      reset: "Reset zoom",
      previous: "Previous picture",
      next: "Next picture",
    },
    player: {
      quality: "Video quality",
      web: "Standard",
      original: "Original 4K",
      webNote: "Light version, made for streaming.",
      originalNote: "File straight from the camera. Needs a fast connection.",
      warningTitle: "This one is heavy",
      warning: (size: string, perMinute: string) =>
        `The original file is ${size ? `about ${size}` : "very large"}${perMinute ? `, or ${perMinute} per minute` : ""}. Avoid it on mobile data.`,
      confirm: "Play the original",
      cancel: "Stay on standard",
      error: "This browser can't play the original file. Back to the standard version.",
      unsupported: "Your browser can't play this video.",
      open: "Open the file",
    },
  },
  fr: {
    description: "Vidéos, photos et aquarelles de Thomas Bolteau.",
    about: "À propos",
    otherLanguage: "English",
    articles: "Articles",
    back: "Retour",
    play: "Lire la vidéo",
    original: "Ouvrir l'image en grand",
    me: {
      title: "À propos",
      bio: [
        "Je m'appelle Thomas, je suis électronicien et je travaille sur des systèmes embarqués et de la vidéo.",
        "À côté, je plonge, j'apprends le kite, je fais de l'aquarelle et un peu de crochet.",
        "Je garde ici ce qui me plaît, pour ne pas l'oublier.",
      ],
    },
    lightbox: {
      label: "Image en grand",
      close: "Fermer",
      zoomIn: "Zoomer",
      zoomOut: "Dézoomer",
      reset: "Taille normale",
      previous: "Image précédente",
      next: "Image suivante",
    },
    player: {
      quality: "Qualité de la vidéo",
      web: "Standard",
      original: "Original 4K",
      webNote: "Version légère, faite pour le streaming.",
      originalNote: "Fichier brut de la caméra. Il faut une connexion rapide.",
      warningTitle: "Celle-ci est lourde",
      warning: (size: string, perMinute: string) =>
        `Le fichier original pèse ${size ? `environ ${size}` : "très lourd"}${perMinute ? `, soit ${perMinute} par minute` : ""}. À éviter en 4G.`,
      confirm: "Lire l'original",
      cancel: "Rester en standard",
      error: "Ce navigateur ne sait pas lire le fichier original. Retour à la version standard.",
      unsupported: "Ton navigateur ne sait pas lire cette vidéo.",
      open: "Ouvrir le fichier",
    },
  },
} as const;

export function resolveLang(lang?: string | null): Lang {
  return (LANGUAGES as readonly string[]).includes(lang ?? "") ? (lang as Lang) : (DEFAULT_LANGUAGE as Lang);
}

export function t(lang?: string | null) {
  return UI[resolveLang(lang)];
}

// Content texts are either one string, or { fr, en }.
export type Localized = string | Record<Lang, string>;
export const pick = (value: Localized | undefined, lang?: string | null): string =>
  value === undefined ? "" : typeof value === "string" ? value : value[resolveLang(lang)];

export const formatDate = (date: string | Date, lang?: string | null, day = false) =>
  new Intl.DateTimeFormat(resolveLang(lang), {
    year: "numeric",
    month: "long",
    ...(day ? { day: "numeric" } : {}),
  }).format(new Date(date));

// Same page in the other language: swap the /en/ or /fr/ prefix. Pages without
// a prefix have no translation. Articles compute their own altUrls instead.
export function defaultAltUrls(pathname: string): Record<string, string> {
  const parts = pathname.split("/").filter(Boolean);
  if (!(LANGUAGES as readonly string[]).includes(parts[0] ?? "")) return {};
  return Object.fromEntries(LANGUAGES.map((l) => [l, "/" + [l, ...parts.slice(1)].join("/")]));
}
