import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { site } from '@/content/site';
import { LIBELLE_ESSAI, LIEN_ESSAI } from '@/content/valeurs';

/* Coordonnées d'Hygie en carte : téléphone et e-mail en grand, la séance d'essai en option.
   Le site n'a aucun formulaire et n'envoie rien : le lien e-mail ouvre la messagerie du visiteur. */

const fleche = (
  <span className="rond rond--vide" aria-hidden="true">
    <svg viewBox="0 0 16 16">
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  </span>
);

export function lienEmail(sujet?: string) {
  return `mailto:${site.email}${sujet ? `?subject=${encodeURIComponent(sujet)}` : ''}`;
}

export function Joindre({
  titre,
  texte,
  sujet,
  essai,
  children,
}: {
  titre?: string;
  texte?: ReactNode;
  /** Objet pré-rempli de l'e-mail */
  sujet?: string;
  /** Ajoute la séance d'essai sous les coordonnées */
  essai?: boolean;
  children?: ReactNode;
}) {
  const horaires = site.horairesPhrase.charAt(0).toUpperCase() + site.horairesPhrase.slice(1);
  return (
    <div className="joindre">
      {titre ? <p className="joindre__titre">{titre}</p> : null}
      {texte ? <p className="joindre__texte">{texte}</p> : null}
      <a className="joindre__ligne" href={site.telephone.lien}>
        <span>
          <small>Par téléphone</small>
          <strong>{site.telephone.affichage}</strong>
          <small>{horaires}.</small>
        </span>
        {fleche}
      </a>
      <a className="joindre__ligne" href={lienEmail(sujet)}>
        <span>
          <small>Par e-mail</small>
          <strong className="joindre__email">{site.email}</strong>
        </span>
        {fleche}
      </a>
      {essai ? (
        <div className="joindre__essai">
          <p>Envie de commencer le sport chez Hygie ? Tout commence par une séance d’essai, une heure offerte.</p>
          <Button href={LIEN_ESSAI} variant="solid">
            {LIBELLE_ESSAI}
          </Button>
        </div>
      ) : null}
      {children}
    </div>
  );
}
