'use client';

import { useEffect, useState } from 'react';

/* Liste des bilans, à gauche de la fiche affichée (ordinateur). Le choix est appliqué par RepliBilans,
   qui annonce la fiche ouverte. */
export function IndexBilans({ codes }: { codes: { code: string; nom: string }[] }) {
  const [actif, setActif] = useState(`fiche-${codes[0]?.code.toLowerCase()}`);

  useEffect(() => {
    const suivre = (e: Event) => setActif((e as CustomEvent<string>).detail);
    document.addEventListener('hygie:fiche', suivre);
    return () => document.removeEventListener('hygie:fiche', suivre);
  }, []);

  return (
    <nav className="ft-index" aria-label="Fiches des bilans">
      <ul>
        {codes.map((c) => {
          const id = `fiche-${c.code.toLowerCase()}`;
          return (
            <li key={c.code}>
              <a href={`#${id}`} aria-current={actif === id ? 'true' : undefined}>
                {c.nom}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
