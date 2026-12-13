import localFont from 'next/font/local';

/* Deux familles seulement, tirées du logo :
   - Quicksand pour les titres : géométrique, trait constant, bouts arrondis, G rond à barre, comme les lettres HYGIE ;
   - Source Sans 3 pour le texte : linéale humaniste, cousine libre de celle du slogan « Sport . Santé . Performance ». */
export const titre = localFont({
  src: './fonts/quicksand-latin-wght-normal.woff2',
  weight: '300 700',
  style: 'normal',
  variable: '--font-quicksand',
  display: 'swap',
  fallback: ['Avenir Next Rounded', 'Avenir Next', 'Helvetica Neue', 'Arial', 'sans-serif'],
});

export const texte = localFont({
  src: './fonts/source-sans-3-latin-wght-normal.woff2',
  weight: '200 900',
  style: 'normal',
  variable: '--font-source',
  display: 'swap',
  fallback: ['Myriad Pro', 'Helvetica Neue', 'Arial', 'sans-serif'],
});
