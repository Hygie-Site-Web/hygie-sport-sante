import type { Metadata } from 'next';
import Link from 'next/link';
import { RepliBilans } from '@/components/bilans/RepliBilans';
import { IndexBilans } from '@/components/bilans/IndexBilans';
import { PhotoImg } from '@/components/Photo';
import { bilanPar, lignesTarifsBilans, texteBilanEntree } from '@/content/bilans';
import { fichesBilans } from '@/content/fiche-bilans';
import { photos } from '@/content/images';
import { cheminSoin, poles, soinsDu, type Soin } from '@/content/soins';

const pole = poles.bilans;

export const metadata: Metadata = {
  title: { absolute: pole.seo.title },
  description: pole.seo.description,
  alternates: { canonical: pole.href },
};

/* Textes : « Hygie — Textes du site, page par page » (25 septembre 2026), page Bilans.
   Mise en page en fiche technique : comparatif, choix du bilan, une fiche par bilan (mesures et unités),
   lecture des résultats, tarifs. */

const situations = [
  { situation: 'Vous reprenez le sport après une blessure au genou (ligament croisé, ménisque)', id: 'isocinetique', code: 'ISO' },
  { situation: 'Vous voulez connaître vos points faibles et vos asymétries', id: 'forces-complet', code: 'FOR' },
  { situation: 'Vous avez des douleurs, perdez en mobilité ou reprenez une activité', id: 'fonctionnel', code: 'FON' },
  { situation: 'Vous faites un sport d’explosivité (football, sprint, sports collectifs)', id: 'sauts', code: 'SAU' },
  { situation: 'Vous préparez une course, un trail ou un marathon', id: 'aerobie', code: 'AER' },
  { situation: 'Vous démarrez un coaching individuel', id: 'entree', code: 'ENT' },
];

const Fleche = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" />
  </svg>
);

export default function Bilans() {
  const soins = soinsDu('bilans');
  const fiches = fichesBilans.map((f) => ({ ...f, soin: soins.find((s) => s.slug === f.slug) as Soin }));
  const tarifs = lignesTarifsBilans();

  return (
    <div className="ft">
      {/* En-tête de la fiche */}
      <header className="ft-tete">
        <div className="ft-tete__corps">
          <h1>Mesurer avant d’entraîner</h1>
          <p className="ft-tete__chapo">{pole.chapo}</p>
        </div>
        <figure className="ft-tete__photo">
          <PhotoImg photo={photos.agilite} preload quality={85} sizes="(max-width: 1023px) 100vw, 90vw" />
        </figure>
      </header>

      {/* Comparatif */}
      <section className="ft-bloc" aria-labelledby="ft-comparatif">
        <div className="ft-bloc__tete">
          <h2 id="ft-comparatif">Les bilans en un coup d’œil</h2>
        </div>
        <div className="ft-table-cadre">
          <table className="ft-table">
            <thead>
              <tr>
                <th scope="col">Code</th>
                <th scope="col">Bilan</th>
                <th scope="col">Outil</th>
                <th scope="col">Mesures</th>
                <th scope="col">Durée et tarif</th>
                <th scope="col">
                  <span className="sr-only">Fiche</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {fiches.map((f) => (
                <tr key={f.code}>
                  <td className="ft-code">{f.code}</td>
                  <th scope="row">{f.soin.nom}</th>
                  <td>{f.outil}</td>
                  <td className="ft-num">{f.mesures.length}</td>
                  <td>{f.soin.carte.meta}</td>
                  <td className="ft-lien">
                    <a href={`#fiche-${f.code.toLowerCase()}`} aria-label={`Voir la fiche : ${f.soin.nom}`}>
                      <Fleche />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quel bilan choisir ? */}
      <section className="ft-bloc ft-bloc--choix" aria-labelledby="ft-choisir">
        <div className="ft-bloc__tete">
          <h2 id="ft-choisir">Quel bilan choisir ?</h2>
        </div>
        <ul className="ft-choix">
          {situations.map((s) => {
            const b = bilanPar(s.id);
            return (
              <li key={s.id}>
                <span className="ft-choix__si">{s.situation}</span>
                <Link className="ft-choix__bilan" href={s.id === 'entree' ? b.fiche : `#fiche-${s.code.toLowerCase()}`}>
                  <b>{s.code}</b>
                  {b.nom.replace(/ \(.*\)$/, '').replace(', complet', '')}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Les fiches */}
      <div className="ft-fiches">
        <IndexBilans codes={fiches.map((f) => ({ code: f.code, nom: f.soin.nom }))} />
        <RepliBilans />
        <div className="ft-fiches__liste">
          {fiches.map((f) => (
            <section key={f.code} id={`fiche-${f.code.toLowerCase()}`} className="ft-fiche" aria-labelledby={`titre-${f.code}`}>
              <div className="ft-fiche__tete">
                <span className="ft-fiche__code" aria-hidden="true">
                  {f.code}
                </span>
                <div>
                  <h2 id={`titre-${f.code}`}>{f.soin.nom}</h2>
                  <p>{f.soin.chapo}</p>
                </div>
                <button
                  type="button"
                  className="ft-fiche__ouvrir"
                  aria-expanded="true"
                  aria-controls={`corps-${f.code}`}
                  aria-label={`Détail : ${f.soin.nom}`}
                />
                {f.soin.photo ? (
                  <figure className="ft-fiche__photo">
                    <PhotoImg photo={photos[f.soin.photo]} decorative sizes="(max-width: 1023px) 40vw, 18vw" />
                  </figure>
                ) : null}
              </div>
              <div className="ft-fiche__corps" id={`corps-${f.code}`}>
                <table className="ft-mesures">
                  <caption className="sr-only">Ce que mesure le {f.soin.nom.toLowerCase()}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Mesure</th>
                      <th scope="col">Unité</th>
                    </tr>
                  </thead>
                  <tbody>
                    {f.mesures.map((m) => (
                      <tr key={m.mesure}>
                        <td>{m.mesure}</td>
                        <td className={m.unite === 'observation' ? 'ft-unite ft-unite--obs' : 'ft-unite'}>{m.unite}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <dl className="ft-fiche__infos">
                  <div>
                    <dt>Outil</dt>
                    <dd>{f.outil}</dd>
                  </div>
                  <div>
                    <dt>Durée et tarif</dt>
                    <dd>{f.soin.carte.meta}</dd>
                  </div>
                  <div>
                    <dt>Sécurité sociale</dt>
                    <dd>Non pris en charge</dd>
                  </div>
                </dl>
                <div className="ft-fiche__actions">
                  <a
                    className="hk-btn hk-btn--solid"
                    href={f.soin.action.href}
                    {...(f.soin.action.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="hk-btn__label">{f.soin.action.label}</span>
                  </a>
                  <Link className="ft-fiche__plus" href={cheminSoin(f.soin)}>
                    Fiche complète
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Lecture des résultats */}
      <section className="ft-bloc ft-lecture" aria-labelledby="ft-lire">
        <div>
          <h2 id="ft-lire">Comment nous lisons un écart</h2>
          <p>
            Le déficit se calcule toujours en rapportant le côté faible au côté fort. Le compte rendu indique clairement le côté déficitaire, et ces chiffres
            sont rapprochés des repères de votre sport.
          </p>
        </div>
        <div className="ft-formule" role="img" aria-label="Déficit égale force du côté fort moins force du côté faible, divisé par force du côté fort">
          <span className="ft-formule__nom">Déficit</span>
          <span className="ft-formule__egal">=</span>
          <span className="ft-formule__fraction">
            <span>côté fort − côté faible</span>
            <span>côté fort</span>
          </span>
        </div>
        <div className="ft-recu">
          <h3>Ce que vous recevez, quel que soit le bilan</h3>
          <ul>
            <li>Un compte rendu écrit, avec vos valeurs, leurs repères et les écarts gauche-droite</li>
            <li>L’analyse de votre praticien et vos trois à cinq priorités de travail</li>
            <li>Une facture pour votre mutuelle</li>
          </ul>
        </div>
      </section>

      {/* Tarifs */}
      <section className="ft-bloc ft-tarifs" id="tarifs" aria-labelledby="ft-tarifs">
        <div className="ft-bloc__tete">
          <h2 id="ft-tarifs">Tarifs</h2>
          <p>Aucun bilan n’est pris en charge par la Sécurité sociale.</p>
        </div>
        <ul className="ft-prix">
          {tarifs.map((t) => (
            <li key={t.nom}>
              <span className="ft-prix__nom">
                {t.nom}
                {t.detail ? <small>{t.detail}</small> : null}
              </span>
              <span className="ft-prix__points" aria-hidden="true" />
              <span className="ft-prix__val">{t.prix || 'Sur demande'}</span>
              {t.action ? (
                <a
                  className="ft-prix__action"
                  href={t.action.href}
                  {...(t.action.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {t.action.label}
                  <span className="sr-only"> : {t.nom}</span>
                </a>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="ft-tarifs__note">
          <b>Bilan physiologique d’entrée.</b> {texteBilanEntree}
        </p>
      </section>

      {/* Clubs */}
      <section className="ft-clubs" aria-labelledby="ft-clubs">
        <h2 id="ft-clubs">Vous êtes un club ?</h2>
        <p>Bilans de pré-saison ou en cours de saison pour tout l’effectif.</p>
        <Link className="hk-btn hk-btn--jaune" href="/clubs">
          <span className="hk-btn__label">Offres clubs</span>
        </Link>
      </section>
    </div>
  );
}
