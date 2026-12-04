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
    scroll: "Découvrir",
    recent: "Œuvres récentes",
    recentIntro: "Les derniers tableaux sortis de l'atelier de Marsillargues.",
    seeAll: "Voir toute la galerie",
    artistTeaser: "Né à Nîmes, installé à Marsillargues, Marc Guyot peint la Camargue de l'intérieur : sa lumière, ses chevaux, ses taureaux et ses fêtes.",
    artistLink: "Découvrir l'artiste",
  },
  gallery: {
    title: "Galerie",
    intro: "Les tableaux de Marc Guyot, du plus récent au plus ancien.",
    empty: "Les tableaux arrivent bientôt.",
    back: "Galerie",
    previous: "Tableau précédent",
    next: "Tableau suivant",
    hintMouse: "Survolez le tableau pour voir la matière, cliquez pour le voir en grand.",
    hintTouch: "Touchez le tableau pour le voir en grand.",
    zoomHint: "Cliquez ou touchez pour revenir",
    close: "Fermer",
    paintingDescription: (title: string, year: number, details: string) =>
      `« ${title} », tableau de Marc Guyot peint en ${year}${details ? ` (${details.toLowerCase()})` : ""}. Peinture de Camargue, entre impressionnisme et abstraction.`,
  },
  artist: {
    title: "L'artiste",
    intro: "Né à Nîmes en 1957, Marc Guyot vit et travaille à Marsillargues, aux portes de la Camargue.",
    // Textes repris du site d'origine (pages Accueil et L'artiste).
    bio: [
      "Marc Guyot est un peintre dont l'œuvre est profondément marquée par la lumière, le mouvement, les couleurs et les traditions de sa région natale. Né en 1957 à Nîmes, il puise son inspiration dans les paysages, les chevaux, les taureaux, l'ambiance festive du Sud de la France et particulièrement de la Camargue.",
      "Son travail se distingue par une peinture expressive et lumineuse, portée par une touche libre et vivante. À la frontière de l'impressionnisme et de l'abstraction, il privilégie l'émotion et l'atmosphère, jouant avec les contrastes et les couleurs pour restituer toute l'intensité des scènes qu'il représente.",
    ],
    quote:
      "C'est un privilège pour un plasticien d'être né et de créer en Camargue, terre du Sud, de passions et de traditions.",
    bio2: [
      "Chevaux, taureaux, environnement festif sont autant de motifs d'inspiration. Au contraire des peintres venus du Nord pour se colleter avec la lumière du Midi, Marc Guyot garde pour lui, bien enfoui sous son pinceau, le soleil du dehors, la chaleur métallique de l'été. Il possède cette lumière comme une brûlure de naissance : elle le réchauffe et irradie ses toiles.",
      "Excellent dessinateur, il traduit parfaitement l'énergie du mouvement. Coloriste de talent, il joue sur les nuances infinies d'une palette habile. C'est à une touche puissante et lumineuse qu'il confie, pour notre plus grand bonheur, son propre message d'émotions.",
    ],
    artboxy: {
      title: "Diffusion internationale",
      text: "Marc Guyot a été approché par ArtBoxy, une entreprise suisse qui diffuse des œuvres d'art dans un réseau de galeries à l'international : les œuvres sélectionnées y sont présentées sur des écrans numériques, pour rapprocher artistes, amateurs d'art et galeristes. ArtBoxy a découvert son travail grâce aux réseaux sociaux et à son site Internet, une belle occasion de faire découvrir la Camargue et sa culture dans d'autres pays.",
      link: "Découvrir ArtBoxy",
    },
    follow: "Suivre l'actualité du peintre",
    featured: "Tableau récent",
    seeGallery: "Voir tous les tableaux",
  },
  contact: {
    title: "Contact",
    intro: "Une question sur un tableau, une exposition ou une commande ? Écrivez-moi, je vous répondrai avec plaisir.",
    form: {
      name: "Votre nom",
      email: "Votre e-mail",
      reference: "Référence du tableau",
      referenceHint: "Facultatif : commencez à taper le titre",
      message: "Votre message",
      send: "Envoyer le message",
      sending: "Envoi en cours…",
      success: "Merci ! Votre message a bien été envoyé. Je vous répondrai dès que possible.",
      error: "Le message n'a pas pu être envoyé. Merci de réessayer dans quelques instants.",
      notConfigured: "Le formulaire n'est pas encore activé. En attendant, vous pouvez me contacter via Facebook ou Instagram.",
      privacy: "Vos informations servent uniquement à vous répondre. Voir les mentions légales.",
      subject: "Nouveau message depuis marcguyot.net",
    },
    elsewhere: "Retrouvez-moi aussi sur",
    workshop: "Atelier à Marsillargues, en Camargue",
    aboutPainting: "Ce tableau vous intéresse ?",
    aboutPaintingLink: "Me contacter à son sujet",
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
