import { PhotoImg } from '@/components/Photo';
import { Button } from '@/components/ui/Button';
import { photos } from '@/content/images';
import { LIEN_ESSAI } from '@/content/valeurs';

/* La séance d'essai, sur l'accueil et à la fin des fiches de sport, après le sujet de la page.
   Une photo sans rien dessus et, à côté, un panneau jaune : une phrase, un texte, un bouton. Rien d'autre.
   Contenu validé par Hygie : une heure, offerte et sans engagement, pour faire connaissance, parler de vos objectifs
   et tester la méthode. Réservation sur Moovexis : le site n'envoie rien lui-même. */
const CONTENU = 'Une heure, offerte et sans engagement, pour faire connaissance, parler de vos objectifs et tester la méthode.';

export function EssaiBloc({ titre, texte }: { titre: string; texte?: string }) {
  return (
    <section className="essai" aria-labelledby="titre-essai" id="essai">
      <div className="essai__photo">
        <PhotoImg photo={photos.essaiEchange} sizes="(max-width: 1023px) 96vw, 58vw" />
      </div>
      <div className="essai__panneau">
        <h2 id="titre-essai">{titre}</h2>
        <div>
          {texte ? <p>{texte}</p> : null}
          <p>{CONTENU}</p>
          <Button href={LIEN_ESSAI} variant="solid">
            Réserver ma séance d’essai
          </Button>
        </div>
      </div>
    </section>
  );
}
