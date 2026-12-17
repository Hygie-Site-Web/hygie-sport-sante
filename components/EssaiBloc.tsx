import { Button } from '@/components/ui/Button';
import { site } from '@/content/site';
import { LIEN_ESSAI } from '@/content/valeurs';

/* La séance d'essai, en bloc à part sur les pages de sport : elle vient après le sujet de la page, comme la suite du récit.
   Ce qu'elle contient (validé par Hygie) : une heure, offerte et sans engagement, pour faire connaissance,
   parler de vos objectifs et tester la méthode. Réservation sur Moovexis : le site n'envoie rien lui-même. */

export const FAITS_ESSAI = [
  { fort: 'Une heure', detail: 'au centre, à Avon' },
  { fort: 'Offerte', detail: 'et sans engagement' },
  { fort: 'En ligne', detail: 'vous choisissez votre créneau' },
];

export const CONTENU_ESSAI = 'Une heure pour faire connaissance, parler de vos objectifs et tester la méthode.';

export function EssaiBloc({ titre, texte, id = 'seance-essai' }: { titre: string; texte: string; id?: string }) {
  return (
    <section className="essai" aria-labelledby={id} id="essai">
      <p className="essai__sur">La séance d’essai</p>
      <h2 id={id} className="essai__titre">
        {titre}
      </h2>
      <p className="essai__texte">{texte}</p>
      <div className="essai__faits">
        {FAITS_ESSAI.map((f) => (
          <div key={f.fort}>
            <strong>{f.fort}</strong>
            <span>{f.detail}</span>
          </div>
        ))}
      </div>
      <p className="essai__contenu">{CONTENU_ESSAI}</p>
      <div className="essai__action">
        <Button href={LIEN_ESSAI} variant="jaune">
          Réserver ma séance d’essai
        </Button>
        <a className="essai__tel" href={site.telephone.lien}>
          ou appelez le {site.telephone.affichage}
        </a>
      </div>
    </section>
  );
}
