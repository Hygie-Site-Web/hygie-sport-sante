import type { Metadata } from 'next';
import Link from 'next/link';
import { PlanAcces } from '@/components/PlanAcces';
import { ContactGabarit } from '@/components/templates/ContactGabarit';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Primitives';
import { site } from '@/content/site';
import { LIBELLE_ESSAI, LIEN_ESSAI } from '@/content/valeurs';

/* Textes : « Hygie — Textes du site, page par page » (25 septembre 2026), page Contact. */
export const metadata: Metadata = {
  title: { absolute: 'Contact et accès : 9, rue de la Petite Vitesse, Avon · Hygie' },
  description:
    'Hygie, 9 rue de la Petite Vitesse, 77210 Avon, à deux pas de la gare Fontainebleau-Avon. 01 84 74 34 20. Lundi-vendredi 8 h-20 h, samedi 9 h-13 h.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <ContactGabarit
        id="contact"
        titre="Nous trouver"
        infos={
          <>
            <p>
              <span className="etiquette">Adresse</span>
              <br />
              {site.adresse.rue}
              <br />
              {site.adresse.codePostal} {site.adresse.ville}
              <br />
              <a className="lien" href={site.itineraire} target="_blank" rel="noopener noreferrer">
                Itinéraire<span className="sr-only"> (nouvel onglet)</span>
              </a>
            </p>
            <p>
              <span className="etiquette">Téléphone</span>
              <br />
              <a href={site.telephone.lien}>{site.telephone.affichage}</a>
            </p>
            <p>
              <span className="etiquette">E-mail</span>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <span className="etiquette">Horaires</span>
              <br />
              {site.horairesPhrase.charAt(0).toUpperCase() + site.horairesPhrase.slice(1)}
            </p>
          </>
        }
        colonne4={
          <div className="orienter">
            <p className="orienter__titre">Prendre rendez-vous</p>
            <div className="orienter__essai">
              <p>Coaching, cross training, sport-santé : commencez par une séance d’essai, une heure offerte pour faire connaissance.</p>
              <Button href={LIEN_ESSAI} variant="solid">
                {LIBELLE_ESSAI}
              </Button>
            </div>
            <Link className="orienter__ligne" href="/rendez-vous#bilans">
              <span>
                <strong>Bilans physiologiques</strong>
                <small>Choisissez votre créneau en ligne</small>
              </span>
              <span className="rond rond--vide" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5 4h7v7" />
                </svg>
              </span>
            </Link>
            <Link className="orienter__ligne" href="/rendez-vous#praticiens">
              <span>
                <strong>Praticiens de santé</strong>
                <small>Kinésithérapeutes, étiopathe, orthoptiste, massages</small>
              </span>
              <span className="rond rond--vide" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5 4h7v7" />
                </svg>
              </span>
            </Link>
          </div>
        }
      />

      {/* Plan d'accès : titre, adresse, carte */}
      <Section titre="Plan d’accès" titreId="titre-plan">
        <Reveal as="p" className="courant texte-colonne">
          {site.acces}
        </Reveal>
        <PlanAcces />
      </Section>

    </>
  );
}
