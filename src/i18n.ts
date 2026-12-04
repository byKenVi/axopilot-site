// Routage bilingue : le français est à la racine, l'anglais sous /en/.
// Chaque clé de page a son chemin dans les deux langues ; le sélecteur de langue
// et les balises hreflang s'en servent pour pointer vers la page équivalente.
export type Lang = 'fr' | 'en';

export const routes = {
  home: { fr: '/', en: '/en/' },
  pm: { fr: '/gestion-immobiliere/', en: '/en/property-management/' },
  crm: { fr: '/automatisation-crm/', en: '/en/crm-automation/' },
  how: { fr: '/comment-ca-marche/', en: '/en/how-it-works/' },
  book: { fr: '/reserver-un-appel/', en: '/en/book-a-call/' },
  about: { fr: '/a-propos/', en: '/en/about/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  thanks: { fr: '/merci/', en: '/en/thank-you/' },
  legal: { fr: '/mentions-legales/', en: '/en/legal-notice/' },
  privacy: { fr: '/politique-de-confidentialite/', en: '/en/privacy-policy/' },
  blog: { fr: '/blogue/', en: '/blogue/' },
} as const;
export type PageKey = keyof typeof routes;

export const ui = {
  fr: {
    locale: 'fr-CA',
    og: 'fr_CA',
    home: 'Accueil',
    nav: { pm: 'Gestion immobilière', crm: 'Automatisation CRM', how: 'Méthode', about: 'À propos', contact: 'Contact' },
    cta: 'Réserver un appel',
    switchLabel: 'English',
    switchAria: 'Read this page in English',
    menu: 'Menu',
    footer: {
      tagline: "Automatisation des tâches manuelles pour les sociétés de gestion immobilière, en complément de vos logiciels actuels.",
      contact: 'Contact', site: 'Site', legal: 'Légal',
      blog: 'Blogue', legalNotice: 'Mentions légales', privacy: 'Politique de confidentialité',
      hours: 'Français et anglais · 9 h à 17 h, heure de Montréal',
    },
    illustrative: 'Exemple illustratif · données fictives',
  },
  en: {
    locale: 'en-CA',
    og: 'en_CA',
    home: 'Home',
    nav: { pm: 'Property management', crm: 'CRM automation', how: 'Method', about: 'About', contact: 'Contact' },
    cta: 'Book a call',
    switchLabel: 'Français',
    switchAria: 'Lire cette page en français',
    menu: 'Menu',
    footer: {
      tagline: 'Automation of manual work for property management companies, alongside the software you already use.',
      contact: 'Contact', site: 'Site', legal: 'Legal',
      blog: 'Blog (French)', legalNotice: 'Legal notice', privacy: 'Privacy policy',
      hours: 'English and French · 9 am to 5 pm Eastern Time',
    },
    illustrative: 'Illustrative example · fictional data',
  },
} as const;

export const href = (key: PageKey, lang: Lang) => routes[key][lang];
