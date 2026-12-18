'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { actionPrincipale } from '@/content/navigation';
import { site } from '@/content/site';

/* Liens et boutons qui mènent déjà à une réservation : tant que l'un d'eux est à l'écran, la barre se tait. */
const RESERVER = ['a[href^="/rendez-vous"]', 'a[href*="moovexis"]', 'a[href*="calendly.com"]', 'a[href*="doctolib.fr"]']
  .flatMap((s) => [`main ${s}`, `.pied2 ${s}`])
  .join(', ');

/* Sur mobile, barre en bas de l'écran : « Appeler » et « Prendre rendez-vous ». Elle n'est pas là en permanence :
   elle se range pendant la lecture et revient quand on remonte, après le premier écran, comme l'en-tête.
   Elle ne double jamais un bouton de réservation visible, et n'existe pas sur la page de rendez-vous.
   Le pied de page reçoit une marge basse (body:has(.barre-mobile)). */
export function BarreMobile() {
  const pathname = usePathname();
  const absente = pathname === actionPrincipale.href;
  const [remonte, setRemonte] = useState(false);
  const [doublon, setDoublon] = useState(false);

  useEffect(() => {
    if (absente) return;
    setRemonte(false);
    let repere = window.scrollY;
    let sens = 0;
    const suivre = () => {
      const y = Math.max(0, window.scrollY);
      const versLeHaut = y < repere;
      // On ne compte que les gestes francs : 60 px de suite dans le même sens
      if ((versLeHaut && sens > 0) || (!versLeHaut && sens < 0)) sens = 0;
      sens += y - repere;
      repere = y;
      if (y < window.innerHeight * 0.9 || sens > 12) setRemonte(false);
      else if (sens < -60) setRemonte(true);
    };
    window.addEventListener('scroll', suivre, { passive: true });

    const visibles = new Set<Element>();
    const vue = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (e.isIntersecting) visibles.add(e.target);
        else visibles.delete(e.target);
      }
      setDoublon(visibles.size > 0);
    });
    document.querySelectorAll(RESERVER).forEach((el) => vue.observe(el));
    return () => {
      window.removeEventListener('scroll', suivre);
      vue.disconnect();
    };
  }, [pathname, absente]);

  if (absente) return null;
  const visible = remonte && !doublon;

  return (
    <nav className={visible ? 'barre-mobile is-visible' : 'barre-mobile'} aria-label="Contact rapide" inert={visible ? undefined : true}>
      <a className="barre-mobile__appel" href={site.telephone.lien}>
        Appeler
      </a>
      <Link className="barre-mobile__rdv" href={actionPrincipale.href}>
        {actionPrincipale.label}
      </Link>
    </nav>
  );
}
