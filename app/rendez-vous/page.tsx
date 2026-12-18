import type { Metadata } from 'next';
import Link from 'next/link';
import { ChoixPraticien } from '@/components/ChoixPraticien';
import { Joindre } from '@/components/Joindre';
import { ListeTarifs } from '@/components/Lists';
import { PhotoImg } from '@/components/Photo';
import { Reservation } from '@/components/Reservation';
import { Button } from '@/components/ui/Button';
import { lignesTarifsBilans } from '@/content/bilans';
import { photos } from '@/content/images';
import { LIEN_ESSAI } from '@/content/valeurs';

/* Page Prendre rendez-vous. Le site ne prend aucune réservation lui-même : il oriente vers les outils de réservation.
   Le titre sur toute la largeur, les trois choix, puis un seul panneau ouvert à la fois (ancres #essai, #bilans, #praticiens) :
   1. La séance d'essai de sport, ouverte par défaut : une photo sans rien dessus et, à côté, les repères et le lien Moovexis.
   2. Les bilans : l'agenda en ligne de chaque bilan (Calendly), ou l'accueil.
   3. Les praticiens, filtrés par métier et par spécialité : leur propre agenda (Doctolib, Calendly) ou l'accueil.
   Puis les coordonnées : le numéro du centre n'est écrit qu'à cet endroit (le pied de page le masque ici, voir refonte.css). */
export const metadata: Metadata = {
  title: { absolute: 'Rendez-vous : séance d’essai, bilans, praticiens · Hygie' },
  description:
    'Réservez en ligne votre séance d’essai de sport au centre Hygie d’Avon, un bilan ou un rendez-vous avec un praticien de santé.',
  alternates: { canonical: '/rendez-vous' },
};

const reperes = [
  ['Pour qui', 'Coaching, cross training, sport-santé'],
  ['Durée', 'Une heure'],
  ['Prix', 'Offerte, sans engagement'],
  ['Lieu', '9, rue de la Petite Vitesse, Avon'],
  ['Confirmation', 'Par SMS ou par e-mail'],
];

export default function RendezVous() {
  const panneaux = {
    essai: (
      <section className="rdv4-essai" aria-labelledby="essai-titre">
        <div className="rdv4-essai__photo">
          <PhotoImg photo={photos.traineau} preload quality={85} sizes="(max-width: 1023px) 100vw, 64vw" />
        </div>
        <div className="rdv4-essai__corps">
          <h2 id="essai-titre">Une séance d’essai pour faire connaissance, parler de vos objectifs et tester la méthode.</h2>
          <dl>
            {reperes.map(([nom, valeur]) => (
              <div key={nom}>
                <dt>{nom}</dt>
                <dd>{valeur}</dd>
              </div>
            ))}
          </dl>
          <Button href={LIEN_ESSAI} variant="jaune">
            Choisir mon créneau
          </Button>
        </div>
      </section>
    ),
    bilans: (
      <section className="rdv3-bloc" aria-labelledby="bilans-titre">
        <div className="rdv3-bloc__tete">
          <h2 id="bilans-titre">Les bilans</h2>
          <p>
            Un doute sur le bilan à choisir ? <a href="#contact">Appelez-nous</a>, nous vous orientons.
          </p>
          <Link className="plus" href="/bilans">
            Comparer les bilans
          </Link>
        </div>
        <div className="rdv3-bloc__corps rdv4-bilans">
          <ListeTarifs fluide items={lignesTarifsBilans()} />
        </div>
      </section>
    ),
    praticiens: <ChoixPraticien />,
  };

  return (
    <>
      <h1 className="rdv4__titre">
        Prendre <span>rendez-vous</span>
      </h1>
      <Reservation
        initial="essai"
        choix={[
          { id: 'essai', label: 'Séance d’essai', panneau: panneaux.essai },
          { id: 'bilans', label: 'Bilans', panneau: panneaux.bilans },
          { id: 'praticiens', label: 'Praticiens', panneau: panneaux.praticiens },
        ]}
      />

      <div className="rdv3 rdv4__contact">
        <section className="rdv3-bloc" id="contact" aria-labelledby="contact-titre">
          <div className="rdv3-bloc__tete">
            <h2 id="contact-titre">Une autre demande</h2>
            <p>Entreprises, clubs, questions : appelez-nous ou écrivez-nous.</p>
          </div>
          <div className="rdv3-bloc__corps">
            <Joindre />
          </div>
        </section>
      </div>
    </>
  );
}
