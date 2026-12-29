import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { photos, type PhotoKey } from '@/content/images';
import { PhotoImg } from '../Photo';
import { Diagonale } from './Icones';
import { TitreLignes } from './Entete';
import { IndexSoins } from './IndexSoins';

export type ElementPile = { href: string; nom: string; sous?: string; texte?: string; photo?: PhotoKey };

/* Soins d'une page pôle. Sur ordinateur : l'index (IndexSoins), noms en grand et photo qui change au survol.
   Sur téléphone : une liste, photo à encoche, nom, détail et texte. La scène pilotée par le défilement reste propre à l'accueil. */
export function ScenePile({ items, tous }: { items: ElementPile[]; pastille?: [string, string]; tous?: { label: string; href: string } }) {
  return (
    <section className="liste-soins" aria-label="Les soins">
      <IndexSoins items={items} />
      <ul className="liste-soins__grille">
        {items.map((p) => (
          <li key={p.href}>
            <Link className="liste-soins__lien" href={p.href}>
              {p.photo ? (
                <span className="liste-soins__photo">
                  <PhotoImg photo={photos[p.photo]} decorative sizes="(max-width: 1023px) 92vw, 30vw" />
                </span>
              ) : null}
              <span className="liste-soins__nom">{p.nom}</span>
              {p.sous ? <span className="liste-soins__sous">{p.sous}</span> : null}
              {p.texte ? <span className="liste-soins__texte">{p.texte}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
      {tous ? (
        <p className="liste-soins__tous">
          <Link className="plus" href={tous.href}>
            {tous.label}
          </Link>
        </p>
      ) : null}
    </section>
  );
}

/* Deux boutons pour faire défiler un défilé horizontal (.a-bilans) d'une carte, sur ordinateur (Mouvement.tsx) */
export function FlechesRail() {
  return (
    <div className="a-fleches">
      <button type="button" className="a-fleches__prec" aria-label="Carte précédente">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M10 3 5 8l5 5" />
        </svg>
      </button>
      <button type="button" className="a-fleches__suiv" aria-label="Carte suivante">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m6 3 5 5-5 5" />
        </svg>
      </button>
    </div>
  );
}

export type ElementRail = { href: string; nom: string; detail?: string; photo?: PhotoKey };

/* Scène « piste » de l'accueil : une carte blanche figée, le texte à gauche, les cartes à encoche qui défilent
   horizontalement avec la page. Sur téléphone, la piste se fait défiler au doigt. */
export function SceneRail({
  id,
  titre,
  niveau = 'h2',
  texte,
  lien,
  items,
  ton,
}: {
  id: string;
  titre: string;
  niveau?: 'h2' | 'h3';
  texte?: ReactNode;
  lien?: { label: string; href: string };
  items: ElementRail[];
  ton?: 'encre';
}) {
  const Titre = niveau;
  const n = (i: number) => ({ '--n': i }) as CSSProperties;
  return (
    <section className={ton ? 'a-bilans accueil a-bilans--encre' : 'a-bilans accueil'} style={{ '--nb': items.length } as CSSProperties} aria-labelledby={id}>
      <div className="a-bilans__fixe">
        <div className="a-bilans__carte obs">
          <div className="a-bilans__texte">
            <Titre id={id} className="a-h2">
              <TitreLignes texte={titre} max={14} />
            </Titre>
            {texte ? (
              <p className="monte" style={n(3)}>
                {texte}
              </p>
            ) : null}
            {lien ? (
              <Link className="plus monte" style={n(4)} href={lien.href}>
                {lien.label}
              </Link>
            ) : null}
            <div className="a-avance" aria-hidden="true">
              <span className="a-avance__n">1</span>
              <i />
              <small>{items.length}</small>
            </div>
            <FlechesRail />
          </div>
          <div className="a-rail">
            <div className="a-rail__piste">
              {items.map((b) => (
                <Link className="a-bilan a-bilan--legende" href={b.href} key={b.href}>
                  <div className="a-bilan__ombre">
                    <div className="a-bilan__forme">
                      {b.photo ? <PhotoImg photo={photos[b.photo]} decorative sizes="(max-width: 1023px) 70vw, 30vw" /> : null}
                    </div>
                  </div>
                  <div className="a-bilan__legende">
                    <b>{b.nom}</b>
                    {b.detail ? <span>{b.detail}</span> : null}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export type Ligne = { href: string; etiquette?: string; titre: string; detail?: string; photo?: PhotoKey; vignette?: string };

/* Liste en grandes lignes, comme le journal de l'accueil : étiquette, vignette, titre, détail, rond fléché ;
   un fond clair glisse jusqu'à la ligne survolée. */
export function ListeLignes({ items, niveau = 'h3' }: { items: Ligne[]; niveau?: 'h2' | 'h3' }) {
  const Titre = niveau;
  return (
    <div className="a-liste accueil obs">
      <div className="a-liste__fond" aria-hidden="true" />
      {items.map((a, i) => (
        <Link className="a-article monte" style={{ '--n': Math.min(i, 6) } as CSSProperties} href={a.href} key={a.href}>
          <span>{a.etiquette}</span>
          <figure>
            {a.photo ? <PhotoImg photo={photos[a.photo]} decorative sizes="(max-width: 1023px) 40vw, 18vw" /> : a.vignette ? <b>{a.vignette}</b> : null}
          </figure>
          <div>
            <Titre>{a.titre}</Titre>
            {a.detail ? <p>{a.detail}</p> : null}
          </div>
          <span className="rond">
            <Diagonale />
          </span>
        </Link>
      ))}
    </div>
  );
}

/* Fin de page : la question en grand et les actions. Le bandeau ne fait qu'un avec le pied de page,
   qui retire alors son propre bouton de rendez-vous (formes.css). */
export function Suite({ id, titre, texte, children }: { id?: string; titre: string; texte?: string; children: ReactNode }) {
  return (
    <section id={id} className="e-suite obs accueil" aria-label="Et ensuite">
      <h2 className="a-h2">
        <TitreLignes texte={titre} max={22} />
      </h2>
      <div className="e-suite__fin">
        {texte ? (
          <p className="monte" style={{ '--n': 2 } as CSSProperties}>
            {texte}
          </p>
        ) : null}
        <div className="e-suite__actions monte" style={{ '--n': 3 } as CSSProperties}>
          {children}
        </div>
      </div>
    </section>
  );
}
