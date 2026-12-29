import { Entete } from '@/components/scenes/Entete';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PhotoImg } from '@/components/Photo';
import { Button } from '@/components/ui/Button';
import { photos } from '@/content/images';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: { absolute: 'Bilans QVCT et prévention des TMS en entreprise · Hygie' },
  description: 'Bilans biomécaniques sur site pour prévenir TMS et sédentarité. Mesures objectives, débriefing individuel et rapport RH anonymisé.',
  alternates: { canonical: '/entreprises' },
  openGraph: {
    title: 'Bilans QVCT et prévention des TMS en entreprise · Hygie',
    description: 'Bilans biomécaniques sur site pour prévenir TMS et sédentarité. Mesures objectives, débriefing individuel et rapport RH anonymisé.',
    url: `${site.url}/entreprises`,
    type: 'website',
  },
};

/* 4. Le déroulé */
const etapes = [
  {
    titre: 'Le bilan individuel sur plateforme',
    texte:
      'Chaque collaborateur réalise une série de tests simples : squat bras levés pour repérer les compensations posturales, tests d’équilibre yeux ouverts puis yeux fermés, équilibre sur un pied, test de force de préhension. Des tests de mobilité d’épaule complètent le bilan pour les postes qui le justifient.',
  },
  {
    titre: 'Le débriefing personnalisé',
    texte:
      'Dans la foulée, un échange individuel d’environ 20 minutes : son profil de risque, ses points de vigilance, puis les exercices de renforcement et d’étirement adaptés, expliqués simplement.',
  },
  {
    titre: 'Le bilan entreprise',
    texte:
      'La direction et les RH reçoivent une synthèse collective et anonymisée, sans aucun résultat nominatif : tendances par grandes familles de postes, priorités de prévention, plan d’actions et programme d’exercices collectif.',
  },
];

/* 5 bis. Pour la direction RH */
const pointsSecurisation = [
  {
    titre: 'Aucune donnée individuelle transmise',
    texte:
      'Le résultat nominatif reste entre le salarié et nous. Vous recevez des tendances collectives, calculées sur des groupes assez larges pour qu’aucun salarié ne soit identifiable.',
  },
  {
    titre: 'Aucun diagnostic médical',
    texte:
      'Nous mesurons une fonction (équilibre, mobilité, force), pas une pathologie. Aucun bilan ne pose de diagnostic, ni ne se prononce sur l’origine professionnelle d’une gêne.',
  },
  {
    titre: 'Chaque constat arrive avec sa réponse',
    texte:
      'Une mobilité d’épaule réduite sur un poste administratif est livrée avec ses exercices correctifs et des pistes d’aménagement simples. Vous ne recevez pas un problème, mais une action.',
  },
  {
    titre: 'Une démarche tracée dans le temps',
    texte: 'Mesure, préconisations, actions engagées, nouvelle mesure : votre dossier montre une politique de prévention active et suivie.',
  },
];

/* 7. Nos engagements */
const engagements = [
  {
    titre: 'Un outil de prévention',
    texte:
      'Nos bilans identifient des facteurs de risque. Ils ne constituent pas un avis médical et ne justifient en aucun cas un arrêt de travail, que seul un médecin peut prescrire.',
  },
  {
    titre: 'En lien avec la santé au travail',
    texte: 'Lorsqu’un bilan révèle une douleur associée à un déséquilibre marqué, nous invitons le salarié, et lui seul, à consulter la médecine du travail.',
  },
  {
    titre: 'Confidentialité',
    texte:
      'Les résultats individuels appartiennent au salarié. L’entreprise ne reçoit qu’une synthèse agrégée et anonymisée. Les données sont traitées conformément au RGPD, avec le consentement du salarié.',
  },
  {
    titre: 'Accessible à tous',
    texte: 'Pas de jargon : chacun repart en comprenant son bilan et en sachant quoi faire.',
  },
];

export default function EntreprisesPage() {
  const schemaService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Bilans QVCT et prévention des TMS en entreprise',
    description: 'Bilans biomécaniques sur site pour prévenir TMS et sédentarité. Mesures objectives, débriefing individuel et rapport RH anonymisé.',
    provider: {
      '@type': 'HealthClub',
      name: site.nom,
      url: site.url,
      telephone: site.telephone.international,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.adresse.rue,
        postalCode: site.adresse.codePostal,
        addressLocality: site.adresse.ville,
        addressRegion: 'Île-de-France',
        addressCountry: 'FR',
      },
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Île-de-France',
    },
  };

  return (
    <>
      <JsonLd data={schemaService} />

      {/* 1. Bandeau d'accroche (Hero) */}
      <Entete
        id="titre-entreprises"
        titre="Prévenir les TMS de vos équipes, mesure à l’appui"
        titreCourt="Prévenir les TMS de vos équipes"
        photo={photos.preventionPoignet}
        chapo={
          <>
            Hygie Sport Santé &amp; Performance réalise dans vos locaux des bilans biomécaniques individuels et vous remet un plan de prévention documenté,
            fondé sur des mesures objectives et des données collectives anonymisées.
          </>
        }
      >
        <Button href="/entreprises/contact" variant="jaune">
          Demander un devis
        </Button>
        <Button href="/entreprises/questions" variant="contour">
          Vos questions (FAQ)
        </Button>
        <Button href="#deroule" variant="contour">
          Découvrir le déroulé
        </Button>
      </Entete>

      {/* 2. Le constat : une affirmation, puis son explication */}
      <section className="f-bloc f-nu f-constat" aria-labelledby="titre-constat">
        <h2 id="titre-constat">Les TMS ne préviennent pas avant de s’installer</h2>
        <div>
          <p>
            Les troubles musculo-squelettiques restent la première cause de maladie professionnelle en France. Ils s’installent lentement : une posture
            compensée, un déséquilibre, une raideur qu’on ne remarque plus… jusqu’à la douleur, puis l’arrêt.
          </p>
          <p>
            Que vos collaborateurs portent des charges sur un chantier ou restent assis huit heures devant un écran, le risque existe. La sédentarité, elle
            aussi, fragilise le dos, les épaules et l’équilibre.
          </p>
          <p className="f-constat__fin">La bonne nouvelle : ces signaux faibles se mesurent. Et ce qui se mesure se corrige, bien avant la douleur.</p>
        </div>
      </section>

      {/* 3. Notre approche : la mesure, en grand */}
      <section className="f-duo f-blanc" aria-labelledby="titre-approche">
        <div className="f-duo__photo">
          <PhotoImg photo={photos.plateforme} sizes="(max-width: 1023px) 96vw, 42vw" />
        </div>
        <div className="f-duo__texte">
          <h2 id="titre-approche">Notre approche</h2>
          <h3>Des mesures objectives en plus du questionnaire</h3>
          <p>
            La plupart des démarches QVCT reposent sur du déclaratif. Nous allons plus loin : chaque salarié passe une courte batterie de tests sur plateforme
            de force, qui mesure avec précision son équilibre, sa posture, sa force de préhension et ses compensations musculaires.
          </p>
          <p>
            Nous croisons ensuite ces mesures avec les douleurs déclarées et le mode de vie (activité physique, poste de travail). Une gêne déclarée qui se
            retrouve dans la mesure pèse davantage dans le profil de prévention : le résultat est fiable, et chaque salarié comprend d’où vient son profil.
          </p>
          <p>
            <strong>Nous intervenons directement sur site, sans perturber l’organisation de vos équipes.</strong>
          </p>
        </div>
      </section>

      {/* 4. Le déroulé, en trois colonnes */}
      <section className="f-bloc f-nu f-etapes" id="deroule" aria-labelledby="titre-deroule">
        <h2 id="titre-deroule">Le déroulé</h2>
        <ol>
          {etapes.map((e) => (
            <li key={e.titre}>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Ce que vous recevez : un document pour le salarié, un pour la direction */}
      <section className="f-recevez" aria-labelledby="titre-recevez">
        <div className="f-bloc f-blanc f-recevez__tete">
          <h2 id="titre-recevez">Ce que vous recevez</h2>
          <h3>Un résultat concret, pour chacun et pour l’entreprise</h3>
        </div>
        <div className="f-bloc f-blanc">
          <h3>Profil de prévention individuel</h3>
          <p className="f-recevez__pour">Pour chaque salarié</p>
          <ul>
            <li>Un indice de risque TMS et un indice de sédentarité, notés de 1 à 10</li>
            <li>Les explications de ce qui fait monter son score</li>
            <li>Ses douleurs traduites en langage clair, zone par zone</li>
            <li>Un programme personnalisé d’exercices illustrés : renforcement et étirements</li>
          </ul>
        </div>
        <div className="f-bloc f-encre">
          <h3>Rapport &amp; plan d’actions collectif</h3>
          <p className="f-recevez__pour">Pour la direction et les RH</p>
          <ul>
            <li>Une synthèse collective anonymisée, jamais de résultat nominatif</li>
            <li>Des priorités de prévention par grandes familles de postes</li>
            <li>Des fiches d’exercices illustrées, prêtes à diffuser</li>
            <li>Un plan d’actions daté, à intégrer à votre document unique (DUERP)</li>
            <li>La traçabilité de votre démarche : ce qui a été mesuré, proposé et mis en place</li>
          </ul>
        </div>
        <div className="f-bloc f-blanc f-exemples">
          <div>
            <h3>Voyez par vous-même</h3>
            <p>Deux documents réels, anonymisés, issus d’une campagne en entreprise sur des postes de bureau.</p>
          </div>
          <div>
            <Button href="/documents/Prevexis_bilan_exemple_anonymise.pdf" variant="contour">
              Exemple de bilan individuel (PDF, 8 pages)
            </Button>
            <p>Ce que reçoit chaque salarié : profil de prévention, mesures, analyse du squat, programme d’exercices illustré.</p>
          </div>
          <div>
            <Button href="/documents/Prevexis_rapport_entreprise_exemple_anonymise.pdf" variant="contour">
              Exemple de rapport entreprise (PDF, 9 pages)
            </Button>
            <p>Ce que reçoit la direction : synthèse collective anonymisée, priorités de prévention et préconisations.</p>
          </div>
        </div>
      </section>

      {/* 5 bis. Pour la direction RH : l'argument à gauche, quatre points en grille */}
      <section className="f-bloc f-nu f-rh" aria-labelledby="titre-rh">
        <div>
          <h2 id="titre-rh">Pour la direction RH</h2>
          <h3>Mesurer, c’est pouvoir démontrer que vous agissez</h3>
          <p>
            L’employeur a déjà l’obligation d’évaluer les risques professionnels et de les consigner dans le document unique. Ne pas mesurer ne fait pas
            disparaître un risque : cela prive seulement l’entreprise de la preuve qu’elle l’a pris en charge.
          </p>
          <p>
            <strong>Notre démarche est conçue pour sécuriser l’employeur :</strong>
          </p>
        </div>
        <ul>
          {pointsSecurisation.map((pt) => (
            <li key={pt.titre}>
              <h4>{pt.titre}</h4>
              <p>{pt.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. La technologie : du texte seul, en grand */}
      <section className="f-bloc f-blanc f-techno" aria-labelledby="titre-technologie">
        <div>
          <h2 id="titre-technologie">La technologie</h2>
          <h3>La précision du laboratoire, directement dans vos locaux</h3>
        </div>
        <p>
          Nos bilans s’appuient sur les plateformes de force KINVENT, utilisées en kinésithérapie et en préparation physique de haut niveau. Elles mesurent au
          millimètre les déplacements du centre de pression, les asymétries et la force produite.
        </p>
        <p>
          Toutes les données sont analysées par Prevexis, notre plateforme développée en interne. Elle calcule les indices de risque à partir de références
          scientifiques, génère les bilans individuels et produit le rapport entreprise. Résultat : des conclusions homogènes d’un salarié à l’autre et d’un
          site à l’autre.
        </p>
      </section>

      {/* 7. Nos engagements : le titre à gauche, quatre lignes à droite */}
      <section className="f-bloc f-encre f-lignes" aria-labelledby="titre-engagements">
        <div>
          <h2 id="titre-engagements">Nos engagements</h2>
          <p>Une démarche de prévention, en toute confiance</p>
        </div>
        <ul>
          {engagements.map((eng) => (
            <li key={eng.titre}>
              <h3>{eng.titre}</h3>
              <p>{eng.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Aller plus loin : trois lignes, sans carte */}
      <section className="f-bloc f-nu f-suites" aria-labelledby="titre-aller-plus-loin">
        <h2 id="titre-aller-plus-loin">Aller plus loin</h2>
        <div>
          <h3>Contact &amp; devis entreprise</h3>
          <p>
            Échangez avec Johan Pereira. Nous calibrons une proposition sur mesure selon votre effectif et vos contraintes d’organisation. Réponse sous 48 h.
          </p>
          <Button href="/entreprises/contact" variant="jaune">
            Demander une présentation
          </Button>
        </div>
        <div>
          <h3>Vos questions fréquentes</h3>
          <p>Tenue requise, difficulté des tests, confidentialité employeur, complémentarité avec la médecine du travail, conformité DUERP…</p>
          <Button href="/entreprises/questions" variant="contour">
            Consulter toutes les réponses
          </Button>
        </div>
        <div>
          <h3>Vous êtes un club sportif ?</h3>
          <p>
            Nous proposons également des bilans complets (force, asymétries, isocinétisme, aérobie) et une préparation physique sur mesure pour vos athlètes et
            équipes.
          </p>
          <Button href="/clubs">Découvrir les offres clubs</Button>
        </div>
      </section>
    </>
  );
}
