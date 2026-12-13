'use client';

import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { photos } from '@/content/images';
import { PhotoImg } from '../Photo';
import type { ElementPile } from './Scenes';

/* Index des soins d'une page pôle, sur ordinateur : les noms en grand à gauche, la photo à encoche à droite.
   Survoler un nom ou y arriver au clavier change la photo et le texte ; cliquer ouvre la fiche.
   Rien n'est piloté par le défilement de la page. Sur téléphone, la liste de Scenes.tsx prend le relais. */
export function IndexSoins({ items }: { items: ElementPile[] }) {
  const [actif, setActif] = useState(0);
  const courant = items[actif];
  const plusLong = Math.max(...items.map((i) => i.nom.length));
  const taille = Math.min(84, Math.round(1100 / plusLong), Math.round(360 / items.length) + 12);

  return (
    <div className="index-soins" style={{ '--taille': taille } as CSSProperties}>
      <div className="index-soins__gauche">
        <ul className="index-soins__noms">
          {items.map((p, i) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className={i === actif ? 'est-actif' : undefined}
                onMouseEnter={() => setActif(i)}
                onFocus={() => setActif(i)}
                aria-describedby={i === actif ? 'index-soins-fiche' : undefined}
              >
                {p.nom}
              </Link>
            </li>
          ))}
        </ul>
        <div className="index-soins__fiche" id="index-soins-fiche">
          {courant.sous ? <b>{courant.sous}</b> : null}
          {courant.texte ? <p>{courant.texte}</p> : null}
          <Link className="plus" href={courant.href} tabIndex={-1}>
            Voir {courant.nom.toLowerCase().startsWith('clubs') ? 'l’offre' : 'le soin'}
          </Link>
        </div>
      </div>
      <Link className="index-soins__photo" href={courant.href} tabIndex={-1} aria-hidden="true">
        {items.map((p, i) =>
          p.photo ? (
            <span key={p.href} className={i === actif ? 'est-actif' : undefined}>
              <PhotoImg photo={photos[p.photo]} decorative sizes="34vw" />
            </span>
          ) : null,
        )}
      </Link>
    </div>
  );
}
