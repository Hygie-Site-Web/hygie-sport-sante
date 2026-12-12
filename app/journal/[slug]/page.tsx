import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Blocks } from '@/components/Blocks';
import { JsonLd } from '@/components/JsonLd';
import { PhotoImg } from '@/components/Photo';
import { imagePartage, photos } from '@/content/images';
import { articles, articlesTries, categories, dateLongue, tempsDeLecture, trouverArticle } from '@/content/journal';
import { site } from '@/content/site';

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = trouverArticle(slug);
  if (!a) return {};
  const photo = a.photo ? photos[a.photo] : null;
  return {
    title: a.titre,
    description: a.description,
    alternates: { canonical: `/journal/${a.slug}` },
    authors: [{ name: a.auteur.nom }],
    openGraph: {
      type: 'article',
      title: a.titre,
      description: a.description,
      url: `/journal/${a.slug}`,
      publishedTime: a.date,
      authors: [a.auteur.nom],
      ...(photo ? { images: [imagePartage(photo)] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const a = trouverArticle(slug);
  if (!a) notFound();

  const photo = a.photo ? photos[a.photo] : null;
  const partage = photo ? imagePartage(photo) : null;
  const avatar = a.auteur.photo ? photos[a.auteur.photo] : null;
  const recents = articlesTries()
    .filter((x) => x.slug !== a.slug)
    .slice(0, 3);

  return (
    <>
      <article className="jr">
        <header className="jr-tete">
          <nav className="jr-fil" aria-label="Fil d’Ariane">
            <Link href="/journal">Le journal</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/journal/categorie/${a.categorie}`}>{categories[a.categorie]}</Link>
          </nav>
          <h1 id="titre-article">{a.titre}</h1>
          <p className="jr-chapo">{a.chapo}</p>
          <p className="jm-auteur">
            <span className="jm-auteur__photo" aria-hidden="true">
              {avatar ? <Image src={avatar.src} alt="" width={80} height={80} style={{ objectPosition: avatar.position }} /> : a.auteur.initiales}
            </span>
            <span>
              <b>{a.auteur.nom}</b>
              <time dateTime={a.date}>{dateLongue(a.date)}</time> · {tempsDeLecture(a)} min de lecture
            </span>
          </p>
        </header>
        {photo ? (
          <figure className="jr-photo">
            <PhotoImg photo={photo} preload quality={85} sizes="(max-width: 1023px) 100vw, 92vw" />
          </figure>
        ) : null}
        <div className="jr-corps">
          <Blocks blocs={a.corps} />
          <aside className="jr-fin" aria-label="Prendre rendez-vous">
            <p>Une question sur votre situation ? L’équipe vous oriente vers le bon praticien ou le bon bilan.</p>
            <Link className="hk-btn hk-btn--solid" href="/rendez-vous">
              <span className="hk-btn__label">Prendre rendez-vous</span>
            </Link>
          </aside>
        </div>
      </article>

      <section className="jm-duo jm-duo--suite" aria-labelledby="articles-recents">
        <h2 id="articles-recents" className="jm-autres__titre">
          À lire ensuite
        </h2>
        {recents.map((r) => (
          <article key={r.slug} className="jm-duo__article">
            <Link href={`/journal/${r.slug}`}>
              {r.photo ? (
                <figure>
                  <PhotoImg photo={photos[r.photo]} decorative sizes="(max-width: 1023px) 100vw, 30vw" />
                </figure>
              ) : null}
              <p className="jm-rubrique">{categories[r.categorie]}</p>
              <h3>{r.titre}</h3>
              <p className="jm-signe">
                <time dateTime={r.date}>{dateLongue(r.date)}</time>
              </p>
            </Link>
          </article>
        ))}
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: a.titre,
          description: a.description,
          datePublished: a.date,
          author: { '@type': 'Person', name: a.auteur.nom },
          publisher: { '@type': 'Organization', name: site.nom, url: site.url },
          mainEntityOfPage: `${site.url}/journal/${a.slug}`,
          inLanguage: 'fr-FR',
          ...(partage ? { image: partage.url.startsWith('http') ? partage.url : `${site.url}${partage.url}` } : {}),
        }}
      />
    </>
  );
}
