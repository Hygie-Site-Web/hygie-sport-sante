import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Button } from '../ui/Button';
import { Entete, TitreLignes } from '../scenes/Entete';
import { SceneRail, ScenePile, Suite as BandeauSuite } from '../scenes/Scenes';
import { cheminSoin, poles, type CouleurPole, type Pole, type Soin } from '@/content/soins';
import { photos, type PhotoKey } from '@/content/images';
import { site } from '@/content/site';

export type CarteSupplementaire = { href: string; titre: string; extrait: string; meta: string; etiquette: string; couleur?: CouleurPole; photo?: PhotoKey };

export type Suite = {
  titre: string;
  texte: string;
  actions: Array<{ label: string; href: string; variant?: 'solid' | 'contour' | 'jaune' }>;
};

/* Bloc de texte après les cartes (page Sport : la préparation par discipline) */
export type Complement = { titre: string; texte: string; items: string[] };

export const actionsParDefaut: Suite['actions'] = [
  { label: 'Prendre rendez-vous', href: '/rendez-vous', variant: 'solid' },
  { label: `Appeler le ${site.telephone.affichage}`, href: site.telephone.lien },
];

const suiteParDefaut: Suite = {
  titre: 'Un doute sur le soin adapté ?',
  texte: 'Appelez-nous, nous vous orientons vers le bon praticien ou le bon bilan.',
  actions: actionsParDefaut,
};

/* Page d'un pôle (Santé, Sport, Récupération) ou de tous les soins, dans la langue de l'accueil :
   la carte photo en haut de page, puis la scène des soins (pile de cartes pour un pôle, une piste par pôle pour tous les soins),
   le complément éventuel, et le bandeau « et ensuite » avec la prise de rendez-vous. */
const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export function PolePage({
  titre,
  chapo,
  photo,
  liste,
  supplementaires = [],
  complement,
  suite = suiteParDefaut,
  parPole,
  ouverture,
}: {
  titre: string;
  chapo: string;
  /** Conservé pour compatibilité : la couleur du pôle n'est plus affichée dans le titre */
  point?: CouleurPole;
  /** Photo d'ouverture ; inutile pour « tous les soins », qui s'ouvre sur l'index */
  photo?: PhotoKey;
  liste: Soin[];
  supplementaires?: CarteSupplementaire[];
  complement?: Complement;
  suite?: Suite;
  /** Tous les soins : une piste par pôle */
  parPole?: boolean;
  /** Chaque pôle a son ouverture : photo pleine (Sport), panneau et photo (Santé), photo puis titre (Récupération) */
  ouverture?: 'cote' | 'dessous';
}) {
  const ordre: Pole[] = ['sante', 'sport', 'recuperation', 'bilans'];

  return (
    <>
      {parPole ? (
        <header className="f-index">
          <div className="f-index__tete">
            <h1 id="titre-pole">{titre}</h1>
            <p>{chapo}</p>
          </div>
          <nav aria-label="Les soins, par pôle">
            {ordre.map((pole) => (
              <div key={pole}>
                <h2>
                  <a href={`#groupe-${pole}`}>{poles[pole].nom}</a>
                </h2>
                <ul>
                  {liste
                    .filter((s) => s.pole === pole)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link href={cheminSoin(s)}>
                          <span>{s.carte.titre ?? s.nom}</span>
                          <small>{s.carte.meta}</small>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </nav>
        </header>
      ) : (
        <Entete id="titre-pole" titre={titre} chapo={chapo} photo={photo ? photos[photo] : null} forme={ouverture} />
      )}

      {parPole ? (
        ordre
          .filter((pole) => liste.some((s) => s.pole === pole))
          .map((pole) => (
            <SceneRail
              key={pole}
              id={`groupe-${pole}`}
              titre={poles[pole].nom}
              texte={poles[pole].chapo}
              lien={{ label: 'Voir le pôle', href: poles[pole].href }}
              items={liste
                .filter((s) => s.pole === pole)
                .map((s) => ({ href: cheminSoin(s), nom: s.carte.titre ?? s.nom, detail: s.carte.meta, photo: s.photo }))}
            />
          ))
      ) : (
        <ScenePile
          items={[
            ...liste.map((s) => ({ href: cheminSoin(s), nom: s.carte.titre ?? s.nom, sous: s.carte.meta, texte: s.carte.extrait, photo: s.photo })),
            ...supplementaires.map((c) => ({ href: c.href, nom: c.titre, sous: c.meta, texte: c.extrait, photo: c.photo })),
          ]}
        />
      )}

      {complement ? (
        <section className="e-plus obs accueil" aria-labelledby="titre-complement">
          <div>
            <h2 id="titre-complement" className="a-h2">
              <TitreLignes texte={complement.titre} max={18} />
            </h2>
            <p className="monte" style={{ '--n': 3 } as CSSProperties}>
              {complement.texte}
            </p>
          </div>
          <ul>
            {complement.items.map((item, i) => {
              const [tete, ...reste] = item.split(/\s:\s/);
              return (
                <li key={item} className="monte" style={{ '--n': Math.min(i + 2, 9) } as CSSProperties}>
                  {reste.length ? (
                    <>
                      <b>{tete}</b>
                      <span>{majuscule(reste.join(' : '))}</span>
                    </>
                  ) : (
                    <span>{item}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <BandeauSuite titre={suite.titre} texte={suite.texte}>
        {suite.actions.map((a) => (
          <Button key={a.href} href={a.href} variant={a.variant === 'solid' ? 'jaune' : (a.variant ?? 'contour')}>
            {a.label}
          </Button>
        ))}
      </BandeauSuite>
    </>
  );
}
