export const SITE = {
  name: 'AxioPilot',
  url: 'https://axiopilot.com',
  title: {
    fr: 'AxioPilot · Automatisation pour sociétés de gestion immobilière',
    en: 'AxioPilot · Automation for property management companies',
  },
  description: {
    fr: "AxioPilot aide les sociétés de gestion immobilière à éliminer les tâches manuelles et les ruptures de processus entre leurs logiciels, leurs équipes, leurs locataires et leurs prestataires.",
    en: 'AxioPilot helps property management companies eliminate manual work between their existing software, teams, tenants and vendors.',
  },
  email: 'kevin@axiopilot.com',
  linkedin: '', // à compléter : URL de la page LinkedIn
  // Lien de l'agenda de réservation Google Agenda. Tant qu'il est vide, les boutons ouvrent un courriel.
  bookingUrl: 'https://calendar.app.google/36aPX9WEMsn4uUhh9',
  postal: '01 BP 8080 Cotonou, Bénin',
};

export const bookingHref = SITE.bookingUrl
  || `mailto:${SITE.email}?subject=${encodeURIComponent('Appel découverte AxioPilot')}`;
