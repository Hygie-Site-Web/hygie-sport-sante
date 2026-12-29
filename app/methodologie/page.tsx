import { Entete } from '@/components/scenes/Entete';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Athletes } from '@/components/Athletes';
import { CartesPraticiens } from '@/components/CartesPraticiens';
import { Suite } from '@/components/scenes/Scenes';
import { PhotoImg } from '@/components/Photo';
import { Button } from '@/components/ui/Button';
import { photos } from '@/content/images';
import { RESERVATION_ETIOPATHIE_JOHAN } from '@/content/praticiens';
import { LIEN_ESSAI } from '@/content/valeurs';

export const metadata: Metadata = {
  title: { absolute: 'La méthode Hygie : évaluer, bouger, accompagner' },
  description: 'Une méthode issue du haut niveau : un bilan mesuré, des séances construites pour vous, un suivi avec bilans intermédiaires. À Avon (77).',
  alternates: { canonical: '/methodologie' },
};

/* Textes : « Hygie — Textes du site, page par page » (25 septembre 2026), page Méthode. */

/* Les trois piliers, côte à côte : une photo et un titre chacun, le détail dessous */
const piliers = [
  {
    id: 'pilier-evaluer',
    titre: 'Évaluer',
    photo: photos.coachBilan,
    texte: 'Chaque parcours commence par un bilan. Nous mesurons avant de programmer, puis nous mesurons à nouveau pour objectiver vos progrès.',
    points: [
      'Mobilité, posture, contrôle moteur et équilibre',
      'Force et asymétries, membre par membre',
      'Explosivité, capacité aérobie, composition corporelle si elle est utile',
      'Mode de vie, sommeil, alimentation, antécédents',
      'Vos objectifs : santé, reprise, performance',
    ],
    action: { label: 'Découvrir les bilans', href: '/bilans' },
  },
  {
    id: 'pilier-bouger',
    titre: 'Bouger',
    photo: photos.coachSquat,
    texte: 'Aucune séance n’est standardisée. Le programme découle des chiffres du bilan, de votre niveau, de vos contraintes et de votre calendrier.',
    points: ['Activité physique adaptée et sport-santé', 'Renforcement global, mobilité, prévention des blessures', 'Préparation physique ciblée par sport'],
    action: { label: 'Voir les séances', href: '/sport' },
  },
  {
    id: 'pilier-accompagner',
    titre: 'Accompagner',
    photo: photos.coachTraineau,
    texte: 'La régularité fait les résultats. Nous misons sur le temps long plutôt que sur les coups d’éclat.',
    points: [
      'Un coach référent qui suit votre dossier',
      'Des bilans intermédiaires pour ajuster le cap',
      'Un lien direct avec les kinés et l’étiopathe du centre en cas de douleur ou de blessure',
    ],
    action: { label: 'Découvrir les formules', href: '/sport/coaching-individuel' },
  },
];

const mesures = [
  {
    nom: 'Mobilités fonctionnelles',
    texte: 'Analyse des mouvements clés (squat, fente, épaules, hanches) pour repérer restrictions et compensations.',
  },
  {
    nom: 'Forces musculaires',
    texte: 'Tests isométriques sur capteurs VALD et KINVENT, gauche contre droite, pour chiffrer les asymétries qui exposent aux blessures.',
  },
  {
    nom: 'Capacités aérobies',
    texte: 'Test de marche ou détermination de vos zones d’entraînement avec l’analyseur métabolique PNOE.',
  },
  {
    nom: 'Composition corporelle',
    texte: 'Mesure par impédancemètre, quand elle sert votre objectif.',
  },
  {
    nom: 'Puissance et explosivité',
    texte: 'Sauts sur plateforme de force (saut vertical, sauts unipodaux, drop jump) et indice de réactivité.',
  },
];

const objectifs = [
  { nom: 'Reprise du sport', texte: 'Après une blessure ou une longue pause, un retour progressif appuyé sur des critères mesurés.' },
  { nom: 'Prévention des blessures', texte: 'Renforcer les zones fragiles, corriger les asymétries, améliorer la mobilité.' },
  { nom: 'Performance', texte: 'Pour les compétiteurs : chaque détail compte, du profil force-vitesse à la récupération.' },
  { nom: 'Perte de poids', texte: 'Une approche globale, activité et alimentation, pour des résultats sains et durables.' },
  { nom: 'Jeunes sportifs', texte: 'Une préparation adaptée à la croissance, avec estimation de la maturité biologique.' },
  { nom: 'Autonomie', texte: 'Vous donner les outils pour continuer à progresser seul.' },
];

const raisons = [
  { nom: 'Une approche globale', texte: 'Santé, sport et récupération réunis, autour de vos objectifs.' },
  {
    nom: 'Une équipe qui se parle',
    texte: 'Kinés, étiopathe, orthoptiste et préparateurs physiques échangent, avec votre accord, l’information utile à votre parcours.',
  },
  { nom: 'Des mesures chiffrées', texte: 'Isocinétisme, plateformes de force, capteurs VALD et KINVENT, PNOE, impédancemètre.' },
  { nom: 'Une ambiance conviviale', texte: 'Un accompagnement exigeant et bienveillant, à tout âge et à tout niveau.' },
];

export default function Methodologie() {
  return (
    <>
      <Entete
        id="titre-methode"
        titre="La méthode Hygie"
        photo={photos.coachEcoute}
        chapo="Il n’y a pas de santé sans mouvement, ni de performance durable sans équilibre. Notre méthode vient du sport de haut niveau et repose sur trois piliers : évaluer, bouger, accompagner."
      />

      {/* Les trois piliers, d'un seul regard */}
      <div className="f-piliers">
        {piliers.map((p) => (
          <section className="f-pilier" key={p.id} aria-labelledby={p.id}>
            <div className="f-pilier__photo">
              <PhotoImg photo={p.photo} sizes="(max-width: 1023px) 96vw, 34vw" />
              <h2 id={p.id}>{p.titre}</h2>
            </div>
            <div className="f-pilier__texte">
              <p>{p.texte}</p>
              <ul>
                {p.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Button href={p.action.href}>{p.action.label}</Button>
            </div>
          </section>
        ))}
      </div>

      {/* Une respiration */}
      <figure className="f-phrase">
        <blockquote>« Le vrai changement, c’est celui qui dure. »</blockquote>
        <figcaption>La méthode Hygie</figcaption>
      </figure>

      {/* Le bilan de départ : le titre à gauche, cinq lignes à droite */}
      <section className="f-bloc f-blanc f-lignes" aria-labelledby="titre-bilan-depart">
        <div>
          <h2 id="titre-bilan-depart">Ce que mesure le bilan de départ</h2>
          <p>
            Chez Hygie, chaque personne est suivie avec l’exigence réservée aux sportifs de haut niveau, quel que soit son niveau. Le bilan d’entrée couvre
            cinq dimensions :
          </p>
          <Button href="/bilans">Comparer les bilans</Button>
        </div>
        <ul>
          {mesures.map((m) => (
            <li key={m.nom}>
              <h3>{m.nom}</h3>
              <p>{m.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Deux parcours, face à face */}
      <section className="f-parcours" aria-labelledby="titre-parcours">
        <h2 id="titre-parcours">Deux parcours, une même exigence</h2>
        <div className="f-bloc f-gris">
          <h3>Bien-être</h3>
          <div>
            <p className="f-parcours__promesse">Retrouver énergie, mobilité et confiance, en douceur.</p>
            <p>
              Pour les femmes et les hommes de tout âge qui veulent prendre soin de leur santé globale : remise en mouvement, gestion du stress, prévention des
              douleurs.
            </p>
            <Link href="/sport/sport-sante">Voir le sport-santé</Link>
          </div>
        </div>
        <div className="f-bloc f-encre">
          <h3>Performance</h3>
          <div>
            <p className="f-parcours__promesse">Progresser sans se blesser.</p>
            <p>
              Pour les sportifs réguliers, compétiteurs et amateurs exigeants : biomécanique, préparation physique ciblée, récupération et lien avec la
              kinésithérapie du sport.
            </p>
            <Link href="/sport/coaching-individuel">Voir le coaching individuel</Link>
          </div>
        </div>
      </section>

      {/* Les objectifs, en grand, sans carte */}
      <section className="f-bloc f-nu f-objectifs" aria-labelledby="titre-objectifs">
        <h2 id="titre-objectifs">Pour quels objectifs ?</h2>
        <ul>
          {objectifs.map((o) => (
            <li key={o.nom}>
              <h3>{o.nom}</h3>
              <p>{o.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Quatre raisons : le titre et l'action à gauche, deux par deux à droite */}
      <section className="f-bloc f-blanc f-quatre" aria-labelledby="titre-pourquoi">
        <div>
          <h2 id="titre-pourquoi">Pourquoi choisir Hygie ?</h2>
          <Button href={LIEN_ESSAI} variant="solid">
            Réserver la séance offerte
          </Button>
        </div>
        <ul>
          {raisons.map((r) => (
            <li key={r.nom}>
              <h3>{r.nom}</h3>
              <p>{r.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Johan Pereira : le portrait à fond perdu, le texte à côté */}
      <section className="f-duo f-encre" id="johan-pereira" aria-labelledby="titre-johan">
        <div className="f-duo__photo">
          <PhotoImg photo={photos.johanPereira} sizes="(max-width: 1023px) 96vw, 42vw" />
        </div>
        <div className="f-duo__texte">
          <h2 id="titre-johan">Johan Pereira</h2>
          <p>
            Formé comme footballeur à l’ESTAC, Johan Pereira voit sa carrière interrompue par une blessure au genou. Cette expérience le conduit à une nouvelle
            vocation : soigner, puis prévenir.
          </p>
          <p>
            Après six années d’études à la faculté d’étiopathie de Paris, il s’installe à Avon en 2012. Il complète sa formation par deux diplômes
            universitaires tournés vers le sport, puis fonde Hygie pour réunir soin, entraînement et prévention. Sa pratique d’étiopathe ne se limite pas aux
            sportifs.
          </p>
          <ul aria-label="Formation">
            <li>Faculté d’étiopathie de Paris, où il est chargé de cours</li>
            <li>D.U. préparation physique et réathlétisation, Évry</li>
            <li>D.U. sport et locomotion : biomécanique, prévention et performance, Saint-Étienne</li>
          </ul>
          <Button href={RESERVATION_ETIOPATHIE_JOHAN}>Consulter Johan</Button>
        </div>
      </section>

      {/* Les sportifs suivis */}
      <section className="f-bloc f-nu f-sportifs" aria-labelledby="titre-athletes">
        <div className="f-tete">
          <h2 id="titre-athletes">Ils lui font confiance</h2>
          <p>Marathon, football, cyclisme sur piste, athlétisme, sports de combat : la méthode s’est construite auprès d’athlètes de haut niveau.</p>
        </div>
        <Athletes />
      </section>

      {/* L'équipe sport */}
      <section className="f-bloc f-blanc f-equipe" aria-labelledby="titre-equipe">
        <div className="f-tete">
          <h2 id="titre-equipe">L’équipe sport</h2>
          <p>Des préparateurs physiques diplômés, qui construisent chaque programme à partir d’un bilan. La première séance d’une heure est offerte.</p>
        </div>
        <CartesPraticiens discipline="preparation" />
        <p className="f-equipe__note">
          Au centre, ils travaillent avec les kinésithérapeutes, l’étiopathe, l’orthoptiste et la praticienne en massages et nutrition. Découvrez le{' '}
          <Link href="/sante">pôle Santé</Link>.
        </p>
      </section>

      <Suite
        id="essai"
        titre="Votre première séance est offerte"
        texte="Une heure pour faire connaissance, parler de vos objectifs et tester la méthode, sans engagement."
      >
        <Button href={LIEN_ESSAI} variant="jaune">
          Réserver l’essai
        </Button>
      </Suite>
    </>
  );
}
