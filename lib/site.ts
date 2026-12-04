/**
 * Informations générales du site, utilisées partout (en-tête, pied de page,
 * référencement, mentions légales…). Modifier ici met à jour tout le site d'un coup.
 */
export const site = {
  name: "Marc Guyot",
  url: "https://marcguyot.net",
  /** Liens vers les réseaux sociaux : laisser vide ("") pour masquer un lien. */
  social: {
    facebook: "https://www.facebook.com/marcguyotpeintre",
    instagram: "https://www.instagram.com/marcguyotpeintre/",
  },
  /** Informations des mentions légales. */
  legal: {
    owner: "Marc Guyot",
    siret: "879 039 550 00014",
    city: "Marsillargues (Hérault)",
    host: {
      name: "Vercel Inc.",
      address: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
      url: "https://vercel.com",
    },
  },
} as const;

/** Les pages du menu principal, dans l'ordre d'affichage. */
export const navigation = [
  { href: "/", key: "home" },
  { href: "/galerie", key: "gallery" },
  { href: "/artiste", key: "artist" },
  { href: "/contact", key: "contact" },
] as const;
