export const languages = [
  { id: "fr", title: "Français" },
  { id: "en", title: "Anglais" },
] as const;

export type Language = (typeof languages)[number]["id"];

/** Types ayant un document par langue */
export const translatedTypes = ["post", "resource", "legalPage"];

/** Documents uniques : ni création, ni suppression */
export const singletonTypes = ["siteSettings", "homePage", "aboutPage"];
