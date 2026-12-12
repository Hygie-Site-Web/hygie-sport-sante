/* Page Bilans en fiche technique : pour chaque bilan, son code, l'outil et ce qui est mesuré, avec l'unité.
   Les mesures reprennent les fiches de content/soins.ts ; aucune valeur chiffrée n'est inventée,
   seules les unités de mesure sont indiquées. « observation » : critère évalué par le praticien, sans unité. */

export type Mesure = { mesure: string; unite: string };

export type FicheBilan = {
  /** slug de la fiche dans content/soins.ts */
  slug: string;
  code: string;
  outil: string;
  mesures: Mesure[];
};

export const fichesBilans: FicheBilan[] = [
  {
    slug: 'isocinetique',
    code: 'ISO',
    outil: 'Dynamomètre isocinétique',
    mesures: [
      { mesure: 'Pic de force de chaque muscle, à vitesse lente et rapide', unite: 'N·m' },
      { mesure: 'Endurance musculaire sur une série prolongée', unite: 'J' },
      { mesure: 'Ratio ischio-jambiers / quadriceps', unite: '%' },
      { mesure: 'Déficit entre côté fort et côté faible', unite: '%' },
    ],
  },
  {
    slug: 'forces-musculaires',
    code: 'FOR',
    outil: 'Capteurs VALD et KINVENT',
    mesures: [
      { mesure: 'Force isométrique : hanches, cuisses, ischio-jambiers, mollets, épaules', unite: 'N' },
      { mesure: 'Force de préhension', unite: 'kg' },
      { mesure: 'Écart gauche-droite', unite: '%' },
      { mesure: 'Écart entre muscles opposés', unite: '%' },
    ],
  },
  {
    slug: 'fonctionnel',
    code: 'FON',
    outil: 'Capteurs de force et tests cliniques',
    mesures: [
      { mesure: 'Amplitudes articulaires : hanches, chevilles, épaules, colonne', unite: '°' },
      { mesure: 'Force isométrique des chaînes musculaires', unite: 'N' },
      { mesure: 'Contrôle moteur : squat bras tendus, fentes, rotations d’épaules', unite: 'observation' },
      { mesure: 'Équilibre, sur une jambe puis l’autre', unite: 'observation' },
    ],
  },
  {
    slug: 'sauts-force-vitesse',
    code: 'SAU',
    outil: 'Plateformes de force',
    mesures: [
      { mesure: 'Hauteur du saut avec contre-mouvement', unite: 'cm' },
      { mesure: 'Puissance produite au sol', unite: 'W' },
      { mesure: 'Asymétrie entre les jambes, en sauts unipodaux', unite: '%' },
      { mesure: 'Indice de force réactive (drop jump)', unite: 'RSI' },
      { mesure: 'Profil force-vitesse, sous charges croissantes', unite: 'N/kg · m/s' },
    ],
  },
  {
    slug: 'aerobie',
    code: 'AER',
    outil: 'Analyseur métabolique PNOE',
    mesures: [
      { mesure: 'Consommation d’oxygène', unite: 'ml/kg/min' },
      { mesure: 'Seuils ventilatoires', unite: 'bpm · km/h' },
      { mesure: 'Zones de fréquence cardiaque et d’allure', unite: 'bpm · km/h' },
      { mesure: 'Utilisation des graisses et des glucides selon l’intensité', unite: '%' },
    ],
  },
];
