/**
 * Tous les textes de l'interface, en français.
 * Pour ajouter l'anglais plus tard : copier ce fichier en `en.ts`
 * et traduire les valeurs (sans toucher aux clés à gauche des « : »).
 */
export const fr = {
  locale: "fr",
  site: {
    tagline: "Peintre de la Camargue",
    description:
      "Marc Guyot, peintre né à Nîmes en 1957, vit et travaille à Marsillargues. Paysages de Camargue, chevaux, taureaux et fêtes du Sud, entre impressionnisme et abstraction.",
  },
  nav: {
    home: "Accueil",
    gallery: "Galerie",
    artist: "L'artiste",
    contact: "Contact",
    legal: "Mentions légales",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    skipToContent: "Aller au contenu",
  },
  home: {
    intro:
      "La lumière de la Camargue, les chevaux, les taureaux et la fête : une peinture vibrante, entre impressionnisme et abstraction.",
    cta: "Découvrir la galerie",
    secondaryCta: "Rencontrer l'artiste",
  },
  gallery: {
    title: "Galerie",
    intro: "Les tableaux de Marc Guyot, du plus récent au plus ancien.",
    empty: "Les tableaux arrivent bientôt.",
    back: "Galerie",
    previous: "Tableau précédent",
    next: "Tableau suivant",
    paintingDescription: (title: string, year: number) =>
      `« ${title} », tableau de Marc Guyot peint en ${year}. Peinture de Camargue, entre impressionnisme et abstraction.`,
  },
  artist: {
    title: "L'artiste",
    intro: "Né à Nîmes en 1957, Marc Guyot vit et travaille à Marsillargues, aux portes de la Camargue.",
  },
  contact: {
    title: "Contact",
    intro: "Une question sur un tableau, une exposition ou une commande ? Écrivez-moi.",
  },
  legal: {
    title: "Mentions légales",
    intro: "Informations légales relatives au site marcguyot.net.",
  },
  notFound: {
    title: "Page introuvable",
    text: "La page que vous cherchez n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
  footer: {
    rights: "Tous droits réservés.",
    location: "Marsillargues, Camargue",
  },
  common: {
    comingSoon: "Contenu à venir.",
  },
} as const;

export type Dictionary = typeof fr;
