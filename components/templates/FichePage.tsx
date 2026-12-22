import Link from 'next/link';
import { Blocks } from '../Blocks';
import { EssaiBloc } from '../EssaiBloc';
import { JsonLd } from '../JsonLd';
import { Button } from '../ui/Button';
import { Entete } from '../scenes/Entete';
import { ListeLignes } from '../scenes/Scenes';
import { photos } from '@/content/images';
import { cheminSoin, poles, soinParChemin, type Soin } from '@/content/soins';
import { site } from '@/content/site';

/* Fiche d'un soin ou d'un bilan : la carte photo en haut de page, avec le seul titre (la page explique tout le reste),
   puis la lecture sur deux colonnes : à gauche, un repère qui reste à l'écran (l'essentiel et l'action ; le nom est déjà sur la photo) ; à droite, le texte.
   Action du repère : si elle consiste à appeler, le numéro seul ; sinon le lien de réservation et, dessous, le numéro.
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
            <span aria-hidden="true">← </span>
            {pole.etiquette}
          </Link>
        }
      />

      <div className="e-lecture">
        <aside className="e-lecture__repere obs" aria-label="L’essentiel">
          <div className="monte">
            <p className="e-lecture__cle">{soin.carte.meta}</p>
            {appelSeul ? (
              <a className="e-lecture__appel" href={site.telephone.lien}>
                <small>Sur rendez-vous, par téléphone</small>
                <strong>{site.telephone.affichage}</strong>
              </a>
            ) : (
              <>
                <Button href={soin.action.href} variant="jaune" block>
                  {soin.action.label}
                </Button>
                <a className="e-lecture__tel" href={site.telephone.lien}>
                  {site.telephone.affichage}
                </a>
              </>
            )}
          </div>
        </aside>
        <article className="e-lecture__texte">
          <Blocks blocs={soin.corps} />
        </article>
      </div>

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
