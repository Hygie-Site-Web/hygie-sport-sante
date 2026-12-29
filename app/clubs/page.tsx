import type { Metadata } from 'next';
import { Joindre } from '@/components/Joindre';
import { PhotoImg } from '@/components/Photo';
import { ContactGabarit } from '@/components/templates/ContactGabarit';
import { Button } from '@/components/ui/Button';
import { photos } from '@/content/images';
import { aRenseigner } from '@/content/valeurs';

/* Textes : « Hygie — Textes du site, page par page » (25 septembre 2026), page Clubs.
   Titre ramené à 60 caractères : sans « · Hygie ». */
export const metadata: Metadata = {
  title: { absolute: 'Clubs sportifs : bilans de saison et préparation physique' },
  description: 'Bilans de pré-saison et de mi-saison, stages sur mesure et préparation physique de l’effectif au centre Hygie d’Avon (77). Devis sur demande.',
  alternates: { canonical: '/clubs' },
};

/* Nombre de bilans inclus dans les 290 € : la précision n'apparaît qu'une fois renseignée (content/valeurs.ts) */
const nombreBilans = aRenseigner.clubs.nombreBilans;

export default function Clubs() {
  return (
    <>
      <ContactGabarit
        id="clubs"
        titre="Préparez votre saison"
        infos={
          <>
            <p>Bilans physiologiques, préparation physique et stages : nous accompagnons vos joueuses et vos joueurs toute l’année, au centre d’Avon.</p>
          </>
        }
        colonne4={
          <Joindre
            titre="Demander un devis"
            texte="Présentez-nous votre club, vos catégories et votre calendrier : nous revenons vers vous avec une proposition."
            sujet="Club : demande de devis"
          />
        }
      />

      {/* Bilans de saison : l'effectif en grand, l'offre et le prix dessous */}
      <section className="f-club" aria-labelledby="titre-bilans-saison">
        <div className="f-club__photo">
          <PhotoImg photo={photos.football} sizes="98vw" />
        </div>
        <div className="f-club__texte">
          <h2 id="titre-bilans-saison">Bilans de saison</h2>
          <p>
            Nous testons tout l’effectif en pré-saison, puis en cours de saison pour suivre l’évolution : force et asymétries, sauts et réactivité, mobilité,
            sprint si besoin. Chaque sportif repart avec ses priorités ; le staff reçoit un tableau de bord de l’effectif pour repérer les profils à risque.
          </p>
          <div className="f-club__prix">
            <p>
              <span>À partir de</span>
              <strong>290 €</strong>
              <span>par sportif pour la saison{nombreBilans ? `, soit ${nombreBilans} bilans` : ''}</span>
            </p>
            <Button href="/bilans">Voir les bilans</Button>
          </div>
        </div>
      </section>

      {/* Stages et préparation : deux blocs inégaux, côte à côte */}
      <div className="f-club-duo">
        <section className="f-bloc f-blanc" aria-labelledby="titre-stages">
          <h2 id="titre-stages">Stages sur mesure</h2>
          <p>Pré-saison, trêve internationale, vacances scolaires, trêve hivernale : des stages adaptés à votre calendrier. Devis sur demande.</p>
        </section>
        <section className="f-club-duo__photo" aria-labelledby="titre-prepa">
          <PhotoImg photo={photos.dribble} sizes="(max-width: 1023px) 96vw, 60vw" />
          <div>
            <h2 id="titre-prepa">Préparation physique</h2>
            <p>
              Du bilan à la préparation physique de l’effectif, nos préparateurs suivent vos sportifs avec des données objectives et s’adaptent à votre
              calendrier de matchs.
            </p>
          </div>
        </section>
      </div>

      {/* Jeunes : du texte, en grand, sans carte */}
      <section className="f-bloc f-nu f-jeunes" aria-labelledby="titre-jeunes">
        <h2 id="titre-jeunes">Jeunes et centres de formation</h2>
        <div>
          <p>
            Pour les catégories jeunes, nous estimons la maturité biologique de chaque joueur (pic de croissance) pour adapter les charges et prévenir les
            blessures de croissance.
          </p>
          <Button href="#formulaire" variant="solid">
            Demander un devis
          </Button>
        </div>
      </section>
    </>
  );
}
