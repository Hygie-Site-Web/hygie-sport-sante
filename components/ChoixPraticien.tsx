'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { photos } from '@/content/images';
import { besoins, disciplines, initiales, praticiensDe, type Discipline, type Praticien } from '@/content/praticiens';
import { useCentre } from '@/context/CentreContext';
import { cx, estExterne } from '@/lib/cx';
import { CartesPraticiens } from './CartesPraticiens';
import { PhotoImg } from './Photo';

const metiers: Discipline[] = ['kinesitherapie', 'etiopathie', 'orthoptie', 'bien-etre'];
const tous = metiers.flatMap((d) => praticiensDe(d));

const outil = (p: Praticien) => (p.reservation.type === 'telephone' ? 'Appeler' : p.reservation.type === 'calendly' ? 'Calendly' : 'Doctolib');
const lien = (p: Praticien) => (p.reservation.type === 'telephone' ? p.reservation.lien : p.reservation.url);
const repond = (p: Praticien, besoin: string) => besoins.find((b) => b.label === besoin)?.specialites.some((s) => p.specialites.includes(s)) ?? false;

/* Choisir un praticien (page de rendez-vous) : deux filtres, le métier et la spécialité, qui se combinent.
   Une spécialité sans praticien dans le métier choisi n'est pas proposée. Sur ordinateur, de grands portraits ; sur téléphone,
   une liste dont chaque ligne entière ouvre l'agenda, sans bouton répété. L'ordre est tiré au hasard à chaque visite, après
   le premier affichage, pour que personne ne soit toujours en tête. */
export function ChoixPraticien() {
  const { centre } = useCentre();
  const [metier, setMetier] = useState<Discipline | null>(null);
  const [besoin, setBesoin] = useState<string | null>(null);
  const [ordre, setOrdre] = useState(tous);

  useEffect(() => {
    const melange = [...tous];
    for (let i = melange.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [melange[i], melange[j]] = [melange[j], melange[i]];
    }
    setOrdre(melange);
  }, []);

  const duMetier = useMemo(() => ordre.filter((p) => !metier || p.discipline === metier), [ordre, metier]);
  const proposes = besoins.filter((b) => duMetier.some((p) => repond(p, b.label)));
  const liste = besoin ? duMetier.filter((p) => repond(p, besoin)) : duMetier;
  const notes = metiers.filter((d) => liste.some((p) => p.discipline === d));

  function choisirMetier(d: Discipline | null) {
    setMetier(d);
    if (besoin && !tous.some((p) => (!d || p.discipline === d) && repond(p, besoin))) setBesoin(null);
  }

  return (
    <section className="rdv4-bloc" aria-labelledby="praticiens-titre">
      <div className="choix__tete">
        <h2 id="praticiens-titre">Les praticiens</h2>
        {centre === 'bondoufle' ? null : (
          <div className="choix__filtres">
            <div role="group" aria-label="Filtrer par métier" className="choix__metiers">
              <button type="button" aria-pressed={metier === null} onClick={() => choisirMetier(null)}>
                Tous
              </button>
              {metiers.map((d) => (
                <button key={d} type="button" aria-pressed={metier === d} onClick={() => choisirMetier(d)}>
                  {disciplines[d].nom}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Filtrer par spécialité" className="choix__besoins">
              {proposes.map((b) => (
                <button key={b.label} type="button" aria-pressed={besoin === b.label} onClick={() => setBesoin(besoin === b.label ? null : b.label)}>
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {centre === 'bondoufle' ? (
        <CartesPraticiens discipline="kinesitherapie" compacte />
      ) : (
        <>
          <p className="choix__compte" role="status">
            {liste.length > 1 ? `${liste.length} praticiens` : '1 praticien'}
            {besoin ? `, ${besoin.toLowerCase()}` : ''}
          </p>
          <ul className="choix__liste">
            {liste.map((p) => {
              const externe = estExterne(lien(p));
              return (
                <li key={p.nom} className="choix__carte">
                  <div className="choix__portrait">
                    {p.photo ? (
                      <PhotoImg photo={photos[p.photo]} sizes="(max-width: 1023px) 80px, 24vw" quality={75} decorative />
                    ) : (
                      <span aria-hidden="true">{initiales(p.nom)}</span>
                    )}
                  </div>
                  <div className="choix__corps">
                    <h3>{p.nom}</h3>
                    <p className="choix__fonction">{p.fonction}</p>
                    {p.specialites.length ? <p className="choix__specialites">{p.specialites.join(', ')}</p> : null}
                  </div>
                  <a
                    className={cx('choix__lien', !externe && 'choix__lien--tel')}
                    href={lien(p)}
                    {...(externe ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="sr-only">
                      {externe ? `Rendez-vous avec ${p.nom} sur ${outil(p)} (nouvel onglet)` : `Appeler l’accueil pour un rendez-vous avec ${p.nom}`}
                    </span>
                    <span className="choix__outil" aria-hidden="true">
                      {outil(p)}
                    </span>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      {externe ? (
                        <path d="M4 12 12 4M5 4h7v7" />
                      ) : (
                        <path d="M3.2 2.6h2.4l1.2 3-1.5 1.1a8 8 0 0 0 4 4l1.1-1.5 3 1.2v2.4c0 .5-.4.9-.9.9A10.2 10.2 0 0 1 2.3 3.5c0-.5.4-.9.9-.9Z" />
                      )}
                    </svg>
                  </a>
                </li>
              );
            })}
          </ul>
          <ul className="choix__notes">
            {notes.map((d) => (
              <li key={d}>
                <strong>{disciplines[d].nom}</strong>
                <span>{disciplines[d].note}</span>
                {disciplines[d].fiche ? <Link href={disciplines[d].fiche}>En savoir plus</Link> : null}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
