import type { Metadata } from 'next';
import { site } from '@/content/site';
import { nomOutilAudience } from '@/components/Audience';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Comment Hygie Sport Santé et Performance collecte et protège vos données personnelles.',
  alternates: { canonical: '/confidentialite' },
};

const outil = nomOutilAudience();

/* Avis Google affichés sur l'accueil : mêmes variables que le bloc d'avis (components/AvisGoogle.tsx) */
const avisGoogle = Boolean(process.env.GOOGLE_PLACES_API_KEY && process.env.GOOGLE_PLACE_ID);

export default function Confidentialite() {
  return (
    <div className="legal courant">
      <h1 className="titre-section">Confidentialité</h1>
      <p style={{ marginTop: 20 }}>Dernière mise à jour : {site.confidentialiteMiseAJour}.</p>

      <h2>Responsable du traitement</h2>
      <p>
        {site.mentions.raisonSociale}, exploitant {site.nom}, {site.adresse.rue}, {site.adresse.codePostal} {site.adresse.ville}. Contact :{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Données collectées</h2>
      <p>
        Ce site ne comporte aucun formulaire : il ne vous demande aucune donnée personnelle. Lorsque vous nous appelez ou nous écrivez, nous utilisons les
        coordonnées que vous nous transmettez pour vous répondre.
      </p>
      <p>N’indiquez pas d’informations médicales dans un e-mail : elles seront échangées directement avec le praticien.</p>

      <h2>Finalités et base légale</h2>
      <p>
        Répondre à votre demande, organiser vos séances, établir un devis. Base légale : mesures précontractuelles prises à votre demande (article 6.1.b du
        RGPD) ; pour les demandes d’entreprises, notre intérêt légitime à répondre aux sollicitations professionnelles (article 6.1.f).
      </p>

      <h2>Destinataires</h2>
      <p>L’équipe d’Hygie. Vos données ne sont ni vendues, ni louées, ni cédées. Prestataires techniques :</p>
      <ul>
        <li>Hébergement du site : Vercel Inc. (États-Unis)</li>
      </ul>
      <p>Transferts hors UE encadrés par les clauses contractuelles types de la Commission européenne ou le cadre de protection des données UE-États-Unis.</p>

      <h2>Durée de conservation</h2>
      <p>
        Les demandes restées sans suite sont conservées trois ans après le dernier contact. Les données de nos clients sont conservées pendant la relation, puis
        archivées le temps des obligations légales.
      </p>

      <h2>Services de réservation</h2>
      <p>
        La séance d’essai se réserve sur Moovexis, les bilans sur Calendly, et les rendez-vous avec les praticiens sur Doctolib ou Calendly. En suivant ces liens, vous quittez notre site : ces services
        traitent vos données selon leur propre politique de confidentialité.
      </p>

      <h2>Cookies et mesure d’audience</h2>
      <p>Ce site ne dépose aucun cookie de mesure d’audience ni de publicité. Aucun bandeau de consentement n’est donc nécessaire.</p>
      {outil ? (
        <p>
          La fréquentation du site est mesurée avec {outil}, un outil sans cookie qui ne conserve aucune donnée permettant de vous identifier ni de vous suivre
          d’un site à l’autre : seules des statistiques agrégées (pages vues, provenance, type d’appareil) sont produites.
        </p>
      ) : null}
      <p>
        {avisGoogle
          ? 'Le plan d’accès de la page Contact est fourni par OpenStreetMap, sans cookie ; les avis affichés sur l’accueil sont lus depuis Google par notre serveur, sans script ni cookie chez vous.'
          : 'Le plan d’accès de la page Contact est fourni par OpenStreetMap, sans cookie.'}
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données, ainsi que du droit de
        définir des directives sur leur sort après votre décès. Écrivez-nous à <a href={`mailto:${site.email}`}>{site.email}</a> ; nous répondons sous un mois.
      </p>
      <p>
        Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL :{' '}
        <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
          www.cnil.fr
        </a>
        .
      </p>

      <h2>Sécurité</h2>
      <p>
        Le site est servi en HTTPS. Les données que vous nous transmettez ne sont accessibles qu’aux personnes qui en ont besoin.
      </p>
    </div>
  );
}
