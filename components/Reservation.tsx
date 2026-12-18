'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export type ChoixReservation = { id: string; label: string; panneau: ReactNode };

/* Les trois choix de la page de rendez-vous, sous le titre, et un seul panneau ouvert à la fois.
   Les panneaux sont rendus côté serveur ; l'ancre de l'adresse (#essai, #bilans, #praticiens) ouvre le bon choix.
   Au clavier : flèches, Début, Fin. */
export function Reservation({ choix, initial }: { choix: ChoixReservation[]; initial: string }) {
  const [actif, setActif] = useState(initial);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const lire = () => {
      const id = window.location.hash.slice(1);
      if (!choix.some((o) => o.id === id)) return;
      setActif(id);
      // Le navigateur descend de lui-même à l'ancre : on garde le titre et les trois choix à l'écran
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    };
    lire();
    window.addEventListener('hashchange', lire);
    return () => window.removeEventListener('hashchange', lire);
  }, [choix]);

  function choisir(id: string) {
    setActif(id);
    window.history.replaceState(null, '', `${window.location.pathname}#${id}`);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const n = choix.length;
    let next = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % n;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      choisir(choix[next].id);
      refs.current[choix[next].id]?.focus({ preventScroll: true });
    }
  }

  return (
    <>
      <div role="tablist" aria-label="Que souhaitez-vous réserver ?" className="rdv4__onglets">
        {choix.map((o, i) => (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[o.id] = el;
            }}
            type="button"
            role="tab"
            id={`onglet-${o.id}`}
            aria-controls={o.id}
            aria-selected={actif === o.id}
            tabIndex={actif === o.id ? 0 : -1}
            onClick={() => choisir(o.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="rdv3 rdv4__panneaux">
        {choix.map((o) => (
          <div key={o.id} role="tabpanel" id={o.id} aria-labelledby={`onglet-${o.id}`} hidden={actif !== o.id}>
            {o.panneau}
          </div>
        ))}
      </div>
    </>
  );
}
