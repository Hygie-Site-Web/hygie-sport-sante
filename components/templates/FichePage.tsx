import Link from 'next/link';
import { Retour } from '../ui/Primitives';
import { Blocks } from '../Blocks';
import { EssaiBloc } from '../EssaiBloc';
import { JsonLd } from '../JsonLd';
import { Button } from '../ui/Button';
import { Entete } from '../scenes/Entete';
import { ListeLignes } from '../scenes/Scenes';
import { photos } from '@/content/images';
import { cheminSoin, poles, soinParChemin, type Soin } from '@/content/soins';
import { site } from '@/content/site';
import type { Bloc } from '@/content/types';

type PartieFiche = { titre?: string; id?: string; blocs: Bloc[] };

/* Découpe une fiche : une partie par intertitre ; les parties se suivent sur une feuille blanche,
   sauf les praticiens, qui prennent toute la largeur entre deux feuilles. */
function feuilles(corps: Bloc[]) {
  const parties: PartieFiche[] = [];
  for (const b of corps) {
    if (b.t === 'essai') continue;
    if (b.t === 'h2') parties.push({ titre: b.texte, id: b.id, blocs: [] });
    else if (parties.length) parties[parties.length - 1].blocs.push(b);
    else parties.push({ blocs: [b] });
  }
  const sortie: { praticiens: boolean; parties: PartieFiche[] }[] = [];
  for (const p of parties) {
    const praticiens = p.blocs.some((b) => b.t === 'praticiens');
    const derniere = sortie[sortie.length - 1];
    if (derniere && !praticiens && !derniere.praticiens) derniere.parties.push(p);
    else sortie.push({ praticiens, parties: [p] });
  }
  return sortie;
}

function Partie({ partie }: { partie: PartieFiche }) {
  return (
    <div className="f-partie">
      {partie.titre ? <h2 id={partie.id}>{partie.titre}</h2> : null}
      {partie.blocs.length ? <Blocks blocs={partie.blocs} /> : null}
    </div>
  );
}

/* Fiche d'un soin ou d'un bilan : la carte photo en haut de page, avec le seul titre ; l'essentiel et l'action sur une ligne ;
   puis la lecture, intertitre à gauche et texte à droite, et les praticiens en grands portraits sur toute la largeur.
   Action : si elle consiste à appeler, le numéro seul ; sinon le numéro et le lien de réservation.
   Fiches de sport : la séance d'essai, sur toute la largeur, après la lecture.
   En bas, les soins proches en grandes lignes. */
export function FichePage({ soin }: { soin: Soin }) {
  const pole = poles[soin.pole];
  const photo = soin.photo ? photos[soin.photo] : null;
  const proches = soin.proches.map(soinParChemin).filter((s): s is Soin => Boolean(s));
  const url = `${site.url}${cheminSoin(soin)}`;
  const appelSeul = soin.action.href.startsWith('tel:');
  const essai = soin.corps.find((b) => b.t === 'essai');
  const questions = soin.corps.flatMap((b) => (b.t === 'faq' ? b.items : []));

  return (
    <>
      <Entete
        id="titre-fiche"
        titre={soin.nom}
        photo={photo}
        court
        surtitre={
          <Link href={pole.href}>
            <Retour />
            {pole.etiquette}
          </Link>
        }
      />

      {/* L'essentiel : ce qu'il faut savoir et l'action, sur une ligne, juste sous la photo */}
      <aside className="f-cle" aria-label="L’essentiel">
        <p>{soin.carte.meta}</p>
        {appelSeul ? (
          <a className="f-cle__appel" href={site.telephone.lien}>
            <small>Sur rendez-vous, par téléphone</small>
            <strong>{site.telephone.affichage}</strong>
          </a>
        ) : (
          <div>
            <a className="f-cle__tel" href={site.telephone.lien}>
              {site.telephone.affichage}
            </a>
            <Button href={soin.action.href} variant="jaune">
              {soin.action.label}
            </Button>
          </div>
        )}
      </aside>

      <article className="f-fiche">
        {feuilles(soin.corps).map((feuille, i) =>
          feuille.praticiens ? (
            <section className="f-fiche__praticiens" key={i}>
              {feuille.parties.map((p, j) => (
                <Partie key={j} partie={p} />
              ))}
            </section>
          ) : (
            <div className="f-fiche__feuille" key={i}>
              {feuille.parties.map((p, j) => (
                <Partie key={j} partie={p} />
              ))}
            </div>
          ),
        )}
      </article>

      {essai?.t === 'essai' ? <EssaiBloc titre={essai.titre} texte={essai.texte} /> : null}

      {proches.length ? (
        <section className="e-proches" aria-labelledby="soins-proches">
          <div className="e-proches__tete">
            <h2 id="soins-proches" className="a-h2">
              Soins proches
            </h2>
            <Link className="plus" href={pole.href}>
              Tout le pôle {pole.etiquette.toLowerCase()}
            </Link>
          </div>
          <ListeLignes
            items={proches.map((p) => ({ href: cheminSoin(p), etiquette: poles[p.pole].etiquette, titre: p.nom, detail: p.carte.meta, photo: p.photo }))}
          />
        </section>
      ) : null}

      {questions.length ? (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: questions.map((q) => ({
              '@type': 'Question',
              name: q.q,
              acceptedAnswer: { '@type': 'Answer', text: q.r },
            })),
          }}
        />
      ) : null}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Accueil', item: site.url },
            { '@type': 'ListItem', position: 2, name: pole.nom, item: `${site.url}${pole.href}` },
            { '@type': 'ListItem', position: 3, name: soin.nom, item: url },
          ],
        }}
      />
    </>
  );
}
