import type { Metadata, Viewport } from 'next';
import './styles/tokens.css';
import './styles/hygie.css';
import './styles/refonte.css';
import './styles/formes.css';
import { texte, titre } from './fonts';
import { Audience } from '@/components/Audience';
import { BarreMobile } from '@/components/BarreMobile';
import { Entree } from '@/components/Entree';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Mouvement } from '@/components/Mouvement';
import { RevealObserver } from '@/components/RevealObserver';
import { CentreProvider } from '@/context/CentreContext';
import { imagePartage, photos } from '@/content/images';
import { actionPrincipale, menu, menuCentre } from '@/content/navigation';
import { cheminSoin, soinsDu, type Pole } from '@/content/soins';
import { site } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Hygie Sport Santé et Performance · Avon (77)',
    /* Pages sans titre complet (journal, tous les soins) ; les autres pages donnent leur titre complet (textes du site) */
    template: '%s · Hygie',
  },
  description: site.description,
  applicationName: site.nom,
  formatDetection: { telephone: false },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: site.nom,
    images: [imagePartage(photos.depart)],
  },
  twitter: { card: 'summary_large_image', images: [imagePartage(photos.depart).url] },
  alternates: { canonical: '/' },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: '#EEEFE9',
  colorScheme: 'light',
};

/* Chaque pôle du menu affiche ses soins */
const poleDe: Record<string, Pole> = { '/sante': 'sante', '/sport': 'sport', '/recuperation': 'recuperation', '/bilans': 'bilans' };
const menuAvecSoins = menu.map((l) => ({ ...l, enfants: soinsDu(poleDe[l.href]).map((s) => ({ label: s.carte.titre ?? s.nom, href: cheminSoin(s) })) }));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`} suppressHydrationWarning>
      <body>
        {/* Rideau d'entrée déjà vu pendant cette visite : masqué avant le premier affichage (voir Entree.tsx) */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('hygie:entree-vue')==='1')document.documentElement.dataset.entree='vue'}catch(e){}",
          }}
        />
        <CentreProvider>
          {/* En tête du document : le rideau couvre la page dès le premier affichage */}
          <Entree />
          {/* Forme à encoche des cartes photo (accueil, scènes, sections) */}
          <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
            <clipPath id="encoche" clipPathUnits="objectBoundingBox">
              <path
                transform="scale(.0033333 .0025)"
                d="M30 0H196Q226 0 226 30V32Q226 58 252 58H270Q300 58 300 88V370Q300 400 270 400H106Q76 400 76 370V368Q76 342 50 342H30Q0 342 0 312V30Q0 0 30 0Z"
              />
            </clipPath>
          </svg>
          <a className="skip-link" href="#contenu">
            Aller au contenu
          </a>
          <Header
            links={menuAvecSoins}
            centre={menuCentre}
            cta={actionPrincipale}
            telephone={{ affichage: site.telephone.affichage, lien: site.telephone.lien }}
          />
          <div className="page">
            <main id="contenu" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </div>
          <BarreMobile />
          <RevealObserver />
          <Mouvement />
          <Audience />
        </CentreProvider>
      </body>
    </html>
  );
}
