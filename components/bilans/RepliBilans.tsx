'use client';

import { useEffect } from 'react';

/* Bilans, sur téléphone : les fiches détaillées sont repliées (code, nom et bouton « + ») ; on touche une fiche pour l'ouvrir.
   Un lien vers #fiche-… (« Quel bilan choisir ? ») ouvre la fiche visée. Sur ordinateur, tout reste ouvert. Sans script, tout est ouvert. */
export function RepliBilans() {
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const fiches = Array.from(document.querySelectorAll<HTMLElement>('.ft-fiche'));
    const regler = (f: HTMLElement, ouverte: boolean) => {
      f.toggleAttribute('data-replie', !ouverte);
      f.querySelector('.ft-fiche__ouvrir')?.setAttribute('aria-expanded', String(ouverte));
    };
    const appliquer = () => {
      const cible = window.location.hash.slice(1);
      fiches.forEach((f) => regler(f, !mq.matches || f.id === cible));
    };
    const surClic = (e: Event) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.ft-fiche__ouvrir');
      const f = b?.closest<HTMLElement>('.ft-fiche');
      if (f) regler(f, f.hasAttribute('data-replie'));
    };
    const surAncre = () => {
      const f = document.getElementById(window.location.hash.slice(1));
      if (f?.classList.contains('ft-fiche')) regler(f, true);
    };
    appliquer();
    mq.addEventListener('change', appliquer);
    document.addEventListener('click', surClic);
    window.addEventListener('hashchange', surAncre);
    return () => {
      mq.removeEventListener('change', appliquer);
      document.removeEventListener('click', surClic);
      window.removeEventListener('hashchange', surAncre);
    };
  }, []);
  return null;
}
