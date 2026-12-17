import type { Metadata } from 'next';
import Link from 'next/link';
import { CartesPraticiens } from '@/components/CartesPraticiens';
import { FAITS_ESSAI } from '@/components/EssaiBloc';
import { Joindre } from '@/components/Joindre';
import { ListeTarifs } from '@/components/Lists';
import { Reservation } from '@/components/Reservation';
import { TitreLignes } from '@/components/scenes/Entete';
import { Button } from '@/components/ui/Button';
import type { CSSProperties, ReactNode } from 'react';
import { lignesTarifsBilans } from '@/content/bilans';
import { disciplines, type Discipline } from '@/content/praticiens';
import { site } from '@/content/site';
import { LIEN_ESSAI } from '@/content/valeurs';

/* Page Prendre rendez-vous. Le site ne prend aucune réservation lui-même : il oriente vers les outils de réservation.
   Trois choix bien séparés, un seul panneau ouvert à la fois (ancres #essai, #bilans, #praticiens) :
   1. La séance d'essai de sport, ouverte par défaut : Moovexis (choix du créneau, confirmations SMS et e-mail).
   2. Les bilans : l'agenda en ligne de chaque bilan (Calendly), ou l'accueil.
   3. Les praticiens : leur propre agenda (Doctolib, Calendly) ou leur téléphone.
   Puis les coordonnées pour toute autre demande. Aucun formulaire, aucun envoi d'e-mail. */
export const metadata: Metadata = {
  title: { absolute: 'Rendez-vous : séance d’essai, bilans, praticiens · Hygie' },
  description:
    'Réservez en ligne votre séance d’essai de sport au centre Hygie d’Avon, un bilan ou un rendez-vous avec un praticien de santé.',
  alternates: { canonical: '/rendez-vous' },
};

const fleche = (
  <svg viewBox="0 0 16 16">
    <path d="M4 12 12 4M5 4h7v7" />
  </svg>
);

/* Un bloc de panneau : le titre et sa note, puis le contenu */
function Bloc({ titre, note, lien, children }: { titre: string; note?: ReactNode; lien?: { label: string; href: string }; children: ReactNode }) {
  return (
    <div className="rdv2-bloc">
      <div className="rdv2-bloc__tete">
        <h2>{titre}</h2>
        {note ? <p>{note}</p> : null}
        {lien ? (
          <Link className="plus" href={lien.href}>
            {lien.label}
          </Link>
        ) : null}
      </div>
      <div className="rdv2-bloc__corps">{children}</div>
    </div>
  );
}

function GroupeDiscipline({ discipline }: { discipline: Discipline }) {
  const d = disciplines[discipline];
  return (
    <div className="rdv2-bloc">
      <div className="rdv2-bloc__tete">
        <h3>{d.nom}</h3>
        {d.note ? <p>{d.note}</p> : null}
        {d.fiche ? (
          <Link className="plus" href={d.fiche}>
            En savoir plus
          </Link>
        ) : null}
      </div>
      <div className="rdv2-bloc__corps">
        <CartesPraticiens discipline={discipline} compacte />
      </div>
    </div>
  );
}

const etapes = [
  { titre: 'Vous choisissez votre jour et votre horaire', texte: 'En ligne, parmi les créneaux disponibles du centre.' },
  { titre: 'Vous recevez votre confirmation', texte: 'Par SMS ou par e-mail, dès la réservation.' },
  { titre: 'Nous nous rencontrons au centre', texte: 'Pour faire connaissance, parler de vos objectifs et tester la méthode.' },
];

export default function RendezVous() {
  const panneaux = {
    essai: (
      <div className="rdv-essai">
        <p className="essai__sur">Pour commencer le sport chez Hygie</p>
        <h2 className="rdv-essai__titre">Votre première séance est offerte</h2>
        <p className="rdv-essai__texte">
          Coaching individuel, cross training, sport-santé : avant de vous proposer un programme, nous prenons le temps de vous rencontrer.
        </p>
        <div className="essai__faits">
          {FAITS_ESSAI.map((f) => (
            <div key={f.fort}>
              <strong>{f.fort}</strong>
              <span>{f.detail}</span>
            </div>
          ))}
        </div>
        <ol className="rdv-etapes">
          {etapes.map((e) => (
            <li key={e.titre}>
              <strong>{e.titre}</strong>
              <span>{e.texte}</span>
            </li>
          ))}
        </ol>
        <div className="essai__action">
          <Button href={LIEN_ESSAI} variant="jaune" className="rdv-essai__bouton">
            Réserver ma séance d’essai
          </Button>
          <span className="rdv-essai__note">Sur Moovexis, notre outil de réservation.</span>
        </div>
      </div>
    ),
    bilans: (
      <Bloc
        titre="Les bilans"
        note="Choisissez votre bilan et votre créneau directement en ligne. Un doute sur le bilan à choisir ? Appelez-nous, nous vous orientons."
        lien={{ label: 'Comparer les bilans', href: '/bilans' }}
      >
        <ListeTarifs fluide items={lignesTarifsBilans()} />
      </Bloc>
    ),
    praticiens: (
      <>
        <GroupeDiscipline discipline="kinesitherapie" />
        <GroupeDiscipline discipline="etiopathie" />
        <GroupeDiscipline discipline="orthoptie" />
        <GroupeDiscipline discipline="bien-etre" />
      </>
    ),
  };

  return (
    <>
      <section className="rdv2__tete accueil" aria-labelledby="rendez-vous-titre">
        <h1 id="rendez-vous-titre">
          <TitreLignes texte="Prendre rendez-vous" max={10} />
        </h1>
        <p className="rdv2__intro monte" style={{ '--n': 3 } as CSSProperties}>
          Séance d’essai pour le sport, bilans, praticiens de santé : choisissez ce que vous souhaitez réserver. Chaque rendez-vous se prend en ligne, sur
          l’agenda de celui qui vous reçoit.
        </p>
        <a className="rdv2__tel monte" style={{ '--n': 4 } as CSSProperties} href={site.telephone.lien}>
          <span>
            <small>Par téléphone</small>
            <strong>{site.telephone.affichage}</strong>
            <small>{site.horairesPhrase.charAt(0).toUpperCase() + site.horairesPhrase.slice(1)}.</small>
          </span>
          <span className="rond" aria-hidden="true">
            {fleche}
          </span>
        </a>
      </section>

      <Reservation
        initial="essai"
        choix={[
          { id: 'essai', label: 'Séance d’essai', detail: 'Sport : une heure offerte' },
          { id: 'bilans', label: 'Bilans', detail: 'Réservation en ligne' },
          { id: 'praticiens', label: 'Praticiens', detail: 'Kinés, étiopathe, orthoptiste, massages' },
        ]}
        panneaux={panneaux}
      />

      <div className="rdv3">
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
