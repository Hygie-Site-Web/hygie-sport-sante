'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const TELEPHONE = '(max-width: 1023px)';

/* Bloc repliable sur téléphone seulement : ouvert sur ordinateur (on ne peut pas le refermer), fermé au départ sur téléphone,
   où l'on touche le titre pour l'ouvrir. Sans script, il reste ouvert. */
export function Repli({ titre, className, titreClassName, children }: { titre: ReactNode; className?: string; titreClassName?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const mq = window.matchMedia(TELEPHONE);
    const appliquer = () => {
      if (ref.current) ref.current.open = !mq.matches;
    };
    appliquer();
    mq.addEventListener('change', appliquer);
    return () => mq.removeEventListener('change', appliquer);
  }, []);
  return (
    <details
      ref={ref}
      className={className}
      open
      onToggle={(e) => {
        if (!window.matchMedia(TELEPHONE).matches && !e.currentTarget.open) e.currentTarget.open = true;
      }}
    >
      <summary className={titreClassName}>{titre}</summary>
      {children}
    </details>
  );
}
