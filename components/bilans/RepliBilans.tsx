'use client';

import { useEffect } from 'react';

/* Bilans : on lit une fiche à la fois.
   Sur ordinateur, la liste de gauche (IndexBilans) choisit la fiche affichée à droite ; une fiche est toujours ouverte.
   Sur téléphone, les fiches sont repliées (code, nom et bouton « + ») ; on touche une fiche pour l'ouvrir ou la refermer.
   Tout lien vers #fiche-… (tableau, « Quel bilan choisir ? », adresse) ouvre la fiche visée. Sans script, tout est ouvert.
   La fiche ouverte est annoncée à IndexBilans par l'événement « hygie:fiche ». */
export function RepliBilans() {
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const cadre = document.querySelector<HTMLElement>('.ft-fiches');
    const fiches = Array.from(document.querySelectorAll<HTMLElement>('.ft-fiche'));
    if (!cadre || !fiches.length) return;

    const regler = (f: HTMLElement, ouverte: boolean) => {
      f.toggleAttribute('data-replie', !ouverte);
      f.querySelector('.ft-fiche__ouvrir')?.setAttribute('aria-expanded', String(ouverte));
    };
    const montrer = (id: string) => {
      fiches.forEach((f) => regler(f, f.id === id));
      document.dispatchEvent(new CustomEvent('hygie:fiche', { detail: id }));
    };
    const visee = (hash: string) => fiches.find((f) => `#${f.id}` === hash);

    const appliquer = () => {
      const cible = visee(window.location.hash);
      if (mq.matches) fiches.forEach((f) => regler(f, f === cible));
      else montrer((cible ?? fiches[0]).id);
      cadre.dataset.pret = '';
    };
    const surClic = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const f = el.closest('.ft-fiche__ouvrir')?.closest<HTMLElement>('.ft-fiche');
      if (f) {
        regler(f, f.hasAttribute('data-replie'));
        return;
      }
      const lien = el.closest<HTMLAnchorElement>('a[href^="#fiche-"]');
      const cible = lien && visee(lien.hash);
      if (!lien || !cible) return;
      if (mq.matches) {
        regler(cible, true);
        return;
      }
      e.preventDefault();
      montrer(cible.id);
      window.history.replaceState(null, '', lien.hash);
      /* Depuis la liste de gauche, la fiche change sur place ; depuis le reste de la page, on y descend */
      if (!lien.closest('.ft-index')) cadre.scrollIntoView();
    };
    const surAncre = () => {
      const f = visee(window.location.hash);
      if (!f) return;
      if (mq.matches) regler(f, true);
      else montrer(f.id);
    };

    appliquer();
    if (!mq.matches && visee(window.location.hash)) cadre.scrollIntoView();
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
