import type { Metadata } from 'next';
import Link from 'next/link';
import { CartesPraticiens } from '@/components/CartesPraticiens';
import { Joindre } from '@/components/Joindre';
import { ListeTarifs } from '@/components/Lists';
import { TitreLignes } from '@/components/scenes/Entete';
import { Button } from '@/components/ui/Button';
import type { CSSProperties, ReactNode } from 'react';
import { lignesTarifsBilans } from '@/content/bilans';
import { disciplines, type Discipline } from '@/content/praticiens';
import { site } from '@/content/site';
import { LIEN_ESSAI } from '@/content/valeurs';

/* Page Prendre rendez-vous. Le site ne prend aucune réservation lui-même : il oriente vers les outils de réservation,
   dans l'ordre voulu par Hygie.
   1. La séance d'essai, porte d'entrée de toute la clientèle : Moovexis (choix du créneau, confirmations SMS et e-mail).
   2. Les bilans : l'agenda en ligne de chaque bilan (Calendly) ; sans agenda, la séance d'essai.
   3. Les praticiens de santé : leur propre agenda (Doctolib, Calendly) ou leur téléphone.
   Puis les coordonnées pour toute autre demande. Aucun formulaire, aucun envoi d'e-mail. */
export const metadata: Metadata = {
  title: { absolute: 'Rendez-vous : séance d’essai, bilans, praticiens · Hygie' },
  description:
    'Réservez votre séance d’essai au centre Hygie d’Avon en choisissant votre horaire en ligne. Bilans et praticiens de santé se réservent aussi en ligne.',
  alternates: { canonical: '/rendez-vous' },
};

const fleche = (
  <svg viewBox="0 0 16 16">
    <path d="M4 12 12 4M5 4h7v7" />
  </svg>
);

/* Un panneau : le titre et sa note à gauche, le contenu à droite */
function Panneau({
  id,
  titre,
  note,
  lien,
  children,
}: {
  id: string;
  titre: string;
  note: ReactNode;
  lien?: { label: string; href: string };
  children: ReactNode;
}) {
  return (
    <section className="rdv3-bloc" id={id} aria-labelledby={`${id}-titre`}>
      <div className="rdv3-bloc__tete">
        <h2 id={`${id}-titre`}>{titre}</h2>
        <p>{note}</p>
        {lien ? (
          <Link className="plus" href={lien.href}>
            {lien.label}
            {fleche}
          </Link>
        ) : null}
      </div>
      <div className="rdv3-bloc__corps">{children}</div>
    </section>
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
  {
    titre: 'Nous faisons le point ensemble',
    texte: 'Vos objectifs, vos douleurs éventuelles, vos antécédents : nous vous proposons ensuite le suivi qui vous correspond.',
  },
];

export default function RendezVous() {
  return (
    <>
      <section className="rdv2__tete accueil" aria-labelledby="rendez-vous-titre">
        <h1 id="rendez-vous-titre">
          <TitreLignes texte="Prendre rendez-vous" max={10} />
        </h1>
        <p className="rdv2__intro monte" style={{ '--n': 3 } as CSSProperties}>
          Chez Hygie, tout commence par une séance d’essai : nous faisons le point avec vous avant de vous proposer quoi que ce soit. Les bilans et les
          praticiens de santé se réservent aussi en ligne.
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

      <div className="rdv3">
        {/* 1. La séance d'essai, mise en avant */}
        <section className="rdv3-essai" id="essai" aria-labelledby="essai-titre">
          <div className="rdv3-essai__texte">
            <p className="rdv3-essai__sur">Pour commencer</p>
            <h2 id="essai-titre">La séance d’essai</h2>
            <p className="rdv3-essai__chapo">
              Une heure au centre pour faire connaissance et découvrir la méthode. C’est la première étape pour toutes nos séances : coaching individuel,
              cross training, sport-santé, récupération. Offerte et sans engagement.
            </p>
            <Button href={LIEN_ESSAI} variant="solid" className="rdv3-essai__bouton">
              Réserver ma séance d’essai
            </Button>
            <p className="rdv3-essai__note">Vous choisissez votre créneau sur Moovexis, notre outil de réservation.</p>
          </div>
          <div className="rdv3-essai__deroule">
            <p className="rdv3-essai__titre-etapes">Comment ça se passe</p>
            <ol className="rdv3-etapes">
              {etapes.map((e) => (
                <li key={e.titre}>
                  <strong>{e.titre}</strong>
                  <span>{e.texte}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 2. Les bilans */}
        <Panneau
          id="bilans"
          titre="Les bilans"
          note="Choisissez votre bilan et votre créneau directement en ligne. Un doute sur le bilan à choisir ? Appelez-nous, nous vous orientons."
          lien={{ label: 'Comparer les bilans', href: '/bilans' }}
        >
          <ListeTarifs fluide items={lignesTarifsBilans()} />
        </Panneau>

        {/* 3. Les praticiens de santé */}
        <Panneau id="praticiens" titre="Les praticiens" note="Chaque praticien gère son agenda : réservez directement sur sa page en ligne, ou par téléphone.">
          <GroupeDiscipline discipline="kinesitherapie" />
          <GroupeDiscipline discipline="etiopathie" />
          <GroupeDiscipline discipline="orthoptie" />
          <GroupeDiscipline discipline="bien-etre" />
        </Panneau>

        {/* Toute autre demande */}
        <Panneau id="contact" titre="Une autre demande" note="Entreprises, clubs, questions : appelez-nous ou écrivez-nous, nous vous répondons rapidement.">
          <Joindre />
        </Panneau>
      </div>
    </>
  );
}
