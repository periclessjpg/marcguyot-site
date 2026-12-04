/**
 * Informations générales du site, utilisées partout (en-tête, pied de page,
 * référencement…). Modifier ici met à jour tout le site d'un coup.
 */
export const site = {
  name: "Marc Guyot",
  url: "https://marcguyot.net",
  /** Liens vers les réseaux sociaux : laisser vide ("") pour masquer un lien. */
  social: {
    facebook: "",
    instagram: "",
  },
} as const;

/** Les pages du menu principal, dans l'ordre d'affichage. */
export const navigation = [
  { href: "/", key: "home" },
  { href: "/galerie", key: "gallery" },
  { href: "/artiste", key: "artist" },
  { href: "/contact", key: "contact" },
] as const;
