import Image from 'next/image';
import Link from 'next/link';
import { PhotoImg } from '../Photo';
import { photos } from '@/content/images';
import { articlesTries, categories, dateLongue, tempsDeLecture, type Article, type Categorie } from '@/content/journal';

/* Le journal en magazine : un titre de une, les rubriques, l'article à la une en grand, deux articles en photo,
   puis les autres en colonnes de texte. Filtré par rubrique, la page garde la même forme. */
export function JournalListe({ categorie }: { categorie?: Categorie }) {
  const tous = articlesTries();
  const liste = tous.filter((a) => !categorie || a.categorie === categorie);
  const presentes = (Object.keys(categories) as Categorie[]).filter((c) => tous.some((a) => a.categorie === c));
  const [une, ...suite] = liste;
  const enPhoto = suite.filter((a) => a.photo).slice(0, 2);
  const autres = suite.filter((a) => !enPhoto.includes(a));

  return (
    <div className="jm">
      <header className="jm-tete">
        <div className="jm-tete__ligne">
          <span>Hygie Sport Santé &amp; Performance</span>
          <span>
            {liste.length} article{liste.length > 1 ? 's' : ''}, mis à jour le {dateLongue(tous[0].date)}
          </span>
        </div>
        <h1 className="jm-titre">
          {categorie ? (
            <>
              <span className="jm-titre__sur">Le journal</span>
              {categories[categorie]}
            </>
          ) : (
            'Le journal'
          )}
        </h1>
        <p className="jm-tete__chapo">Conseils, méthodes et retours d’expérience de l’équipe Hygie, pour bouger mieux et plus longtemps.</p>
        <nav className="jm-rubriques" aria-label="Rubriques">
          <ul>
            <li>
              <Link href="/journal" aria-current={categorie ? undefined : 'page'}>
                Tout
              </Link>
            </li>
            {presentes.map((c) => (
              <li key={c}>
                <Link href={`/journal/categorie/${c}`} aria-current={categorie === c ? 'page' : undefined}>
                  {categories[c]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {une ? <Une a={une} /> : null}

      {enPhoto.length ? (
        <section className="jm-duo" aria-label="À lire aussi">
          {enPhoto.map((a) => (
            <article key={a.slug} className="jm-duo__article">
              <Link href={`/journal/${a.slug}`}>
                {a.photo ? (
                  <figure>
                    <PhotoImg photo={photos[a.photo]} decorative sizes="(max-width: 1023px) 100vw, 45vw" />
                  </figure>
                ) : null}
                <p className="jm-rubrique">{categories[a.categorie]}</p>
                <h2>{a.titre}</h2>
                <p className="jm-extrait">{a.chapo}</p>
                <p className="jm-signe">
                  {a.auteur.nom}, <time dateTime={a.date}>{dateLongue(a.date)}</time>
                </p>
              </Link>
            </article>
          ))}
        </section>
      ) : null}

      {autres.length ? (
        <section className="jm-autres" aria-labelledby="jm-autres-titre">
          <h2 id="jm-autres-titre" className="jm-autres__titre">
            Également dans le journal
          </h2>
          <ul>
            {autres.map((a) => (
              <li key={a.slug}>
                <Link href={`/journal/${a.slug}`}>
                  <p className="jm-rubrique">{categories[a.categorie]}</p>
                  <h3>{a.titre}</h3>
                  <p className="jm-extrait">{a.chapo}</p>
                  <p className="jm-signe">
                    <time dateTime={a.date}>{dateLongue(a.date)}</time>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function Une({ a }: { a: Article }) {
  const avatar = a.auteur.photo ? photos[a.auteur.photo] : null;
  return (
    <article className="jm-une">
      <Link href={`/journal/${a.slug}`} className="jm-une__lien">
        {a.photo ? (
          <figure className="jm-une__photo">
            <PhotoImg photo={photos[a.photo]} preload quality={85} decorative sizes="(max-width: 1023px) 100vw, 58vw" />
          </figure>
        ) : null}
        <div className="jm-une__texte">
          <p className="jm-rubrique">À la une, {categories[a.categorie].toLowerCase()}</p>
          <h2>{a.titre}</h2>
          <p className="jm-une__chapo">{a.chapo}</p>
          <p className="jm-auteur">
            <span className="jm-auteur__photo" aria-hidden="true">
              {avatar ? <Image src={avatar.src} alt="" width={80} height={80} style={{ objectPosition: avatar.position }} /> : a.auteur.initiales}
            </span>
            <span>
              <b>{a.auteur.nom}</b>
              <time dateTime={a.date}>{dateLongue(a.date)}</time>, {tempsDeLecture(a)} min de lecture
            </span>
          </p>
          <span className="jm-lire">
            Lire l’article
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
