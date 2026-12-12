export type Lien = { label: string; href: string; enfants?: Lien[] };

/* Menu, en deux familles claires :
   - les soins (les quatre pôles) : dans la barre du haut et en tête du menu, chacun avec ses soins ;
   - le centre : tout le reste, au même niveau. */
export const menu: Lien[] = [
  { label: 'Santé', href: '/sante' },
  { label: 'Sport', href: '/sport' },
  { label: 'Récupération', href: '/recuperation' },
  { label: 'Bilans', href: '/bilans' },
];

export const menuCentre: Lien[] = [
  { label: 'La méthode', href: '/methodologie' },
  { label: 'Entreprises', href: '/entreprises' },
  { label: 'Clubs', href: '/clubs' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

export const actionPrincipale: Lien = { label: 'Prendre rendez-vous', href: '/rendez-vous' };

/* Pied de page */
export const navigationPied: Lien[] = [
  { label: 'La méthode Hygie', href: '/methodologie' },
  { label: 'Santé', href: '/sante' },
  { label: 'Sport', href: '/sport' },
  { label: 'Récupération & bien-être', href: '/recuperation' },
  { label: 'Bilans', href: '/bilans' },
  { label: 'Entreprises & QVCT', href: '/entreprises' },
  { label: 'FAQ Entreprises', href: '/entreprises/questions' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

export const liensLegaux: Lien[] = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/confidentialite' },
];
