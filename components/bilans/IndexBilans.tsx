'use client';

import { useEffect, useState } from 'react';

/* Index des fiches, collé en haut de l'écran pendant la lecture : le code de la fiche visible est souligné. */
export function IndexBilans({ codes }: { codes: { code: string; nom: string }[] }) {
  const [actif, setActif] = useState(codes[0]?.code);

  useEffect(() => {
    const cibles = codes.map((c) => document.getElementById(`fiche-${c.code.toLowerCase()}`)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entrees) => {
        const visible = entrees.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActif(visible.target.id.replace('fiche-', '').toUpperCase());
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    cibles.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [codes]);

  return (
    <nav className="ft-index" aria-label="Fiches des bilans">
      <ul>
        {codes.map((c) => (
          <li key={c.code}>
            <a href={`#fiche-${c.code.toLowerCase()}`} aria-current={actif === c.code ? 'true' : undefined}>
              <b>{c.code}</b>
              <span>{c.nom}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
