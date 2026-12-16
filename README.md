# Hygie Sport Santé et Performance · site

Site d'Hygie Sport Santé et Performance, 9 rue de la Petite Vitesse, 77210 Avon (LJ Concept SAS).
Next.js 16 (App Router), React 19, TypeScript. Aucune dépendance en dehors de Next et React.

- Code : GitHub `dodo77757/hygie-sport-sante`, branche `main`.
- Hébergement : Vercel, projet `hygie-sport-sante`. Chaque envoi sur `main` est mis en ligne automatiquement.
- Adresse provisoire : https://hygie-sport-sante.vercel.app. Adresse définitive : https://www.hygiesportsante.fr (après la bascule, voir plus bas).

Ce fichier est le guide technique. Le suivi de la passation (questions, contenus manquants, comptes) est dans le document « Hygie — Passation du site ».

## Démarrer

Node 20.9 ou plus récent.

```bash
npm install
cp .env.example .env.local      # facultatif en local
npm run dev                     # http://localhost:3000
```

| Commande | Rôle |
| --- | --- |
| `npm run build` puis `npm start` | Version de production, en local. |
| `npm run typecheck` | Vérifie les types TypeScript. |
| `npm run controle` | Après un build : titres (60 caractères au plus), descriptions (155 au plus), notes de travail oubliées, « [à compléter] » hors mentions légales, liens internes cassés, `?motif=` et `?objet=` inconnus. Code de sortie 1 en cas d'erreur. |
| `npm run typo` | Typographie française dans les textes : espaces insécables (« : ; ? ! », guillemets, montants, heures, téléphones), apostrophes courbes. À lancer après chaque modification de texte. Sans risque si on le relance. |
| `npm run redirections -- <adresse>` | Teste les anciennes adresses Wix sur un site en ligne, par exemple `npm run redirections -- https://www.hygiesportsante.fr`. |
| `npm run place-id` | Avec `GOOGLE_PLACES_API_KEY`, retrouve l'identifiant de la fiche Google du centre. |

Avant chaque envoi : `npm run typo`, `npm run build`, `npm run controle`.

## Modifier un contenu

Tous les textes, prix et liens sont dans `content/`. On ne touche au code des pages que pour changer la mise en page.

| Fichier | Contenu |
| --- | --- |
| `valeurs.ts` | Les valeurs encore manquantes : prix, durées, liens de réservation, nombre de bilans clubs. Une valeur vide est gérée proprement (voir ci-dessous). |
| `site.ts` | Coordonnées, téléphone, e-mail, horaires, réseaux, centres (Avon, Bondoufle en construction), mentions légales, médiateur. |
| `praticiens.ts` | Praticiens et préparateurs : fonction, parcours, spécialités, photo, réservation (`doctolib`, `calendly`, `telephone` ou séance d'essai). `masque: true` retire quelqu'un du site sans effacer ses données (cas d'Aubin Salmon). |
| `soins.ts` | Pôles (Santé, Sport, Récupération) et fiches de soins : textes, tarifs, questions fréquentes. |
| `bilans.ts`, `fiche-bilans.ts` | Les huit bilans : prix, durées, liens de réservation, fiches détaillées. |
| `journal.ts` | Articles du journal. |
| `athletes.ts` | Sportifs suivis par Johan Pereira, avec le crédit de chaque photo. |
| `images.ts` | Photos : source, dimensions, cadrage (`position`), texte alternatif, couleur dominante, auteur. |
| `redirections.ts` | Les 59 anciennes adresses Wix et leur nouvelle page. |
| `navigation.ts`, `formulaires.ts` | Menu, pied de page, champs et motifs des formulaires. |

Dans les textes, `[libellé](/adresse)` crée un lien.

**Valeurs manquantes.** Un prix vide affiche « Sur demande » ; une durée vide n'affiche rien ; une phrase de tarif dont le prix est vide est masquée ; un lien de réservation vide se replie sur le formulaire de rappel ou sur l'agenda Calendly de Johan. Un prix se saisit avec son symbole : `'60 €'`.

**Photos.** Les photos actuelles viennent d'Unsplash (usage commercial libre, auteurs crédités automatiquement dans les mentions légales), en attendant la séance photo au centre. Pour remplacer une photo : déposer le fichier dans `assets/photos/` (au moins 1 600 px de large), l'importer dans `content/images.ts` à la place de l'entrée Unsplash, comme `johan-pereira.jpg`. Les fiches et articles désignent leur photo par sa clé (`photo: 'kine'`).

**Documents.** `public/documents/` contient les deux PDF d'exemple Prevexis de la page Entreprises. Les fichiers actuels sont provisoires : les remplacer par les vrais rapports anonymisés, sous le même nom.

## Variables d'environnement

En local dans `.env.local` (jamais envoyé sur GitHub) ; en ligne dans Vercel, *Settings → Environment Variables*, avec les mêmes noms. Aucune clé ne va dans le code. Le détail est dans `.env.example`.

| Variable | Rôle | Sans elle |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique (sitemap, liens canoniques, partage). | `https://www.hygiesportsante.fr` |
| `RESEND_API_KEY` | Envoi des formulaires par e-mail via Resend. | Les formulaires affichent « envoi impossible » avec le téléphone et l'e-mail. |
| `CONTACT_FROM` | Expéditeur, sur le domaine vérifié chez Resend. | `Site Hygie <site@hygiesportsante.fr>` |
| `CONTACT_TO` | Destinataire des demandes. | `contact@hygiesportsante.fr` |
| `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` | Avis Google sur l'accueil (cache d'un jour, côté serveur). | Le bloc d'avis n'apparaît pas. |
| `NEXT_PUBLIC_UMAMI_SRC` et `_ID`, ou `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Mesure d'audience sans cookie. | Aucun script chargé. |
| `GOOGLE_SITE_VERIFICATION` | Vérification de la Search Console par balise. | Rien. |

## Structure du code

```
app/                 pages (App Router), une route serveur et les styles
  layout.tsx         en-tête, pied de page, polices, script de l'écran d'entrée, forme à encoche des photos (SVG #encoche)
  fonts.ts           les deux polices
  api/contact/       route des formulaires : validation, piège à robots (champ caché, délai minimal), envoi Resend
  styles/            tokens.css (variables), hygie.css (base), refonte.css (mise en page actuelle)
  sitemap.ts, robots.ts
components/          composants ; scenes/ (sections de l'accueil et des pôles), templates/ (gabarits de fiches,
                     pôles, journal, contact), ui/ (boutons, sections, Repli), bilans/, accueil/
content/             textes et données (voir plus haut)
context/             centre choisi (Avon ou Bondoufle)
lib/                 utilitaires
assets/              photos et logos importés par le code (optimisés par next/image)
public/              fichiers servis tels quels (documents, partenaires)
scripts/             contrôle, typographie, redirections, place-id
```

Pages : accueil, méthode, soins et les trois pôles (Santé, Sport, Récupération) avec leurs fiches, bilans et leurs fiches, entreprises (avec contact et questions), clubs, rendez-vous, journal, contact, mentions légales et confidentialité. 46 pages publiques générées en statique.

`/rendez-vous?motif=sante|bilans|sport|recuperation|pro` ouvre l'onglet voulu ; `&objet=essai|coaching|sport-sante|cross-training|pressotherapie|autre` présélectionne la demande.

**Polices** (`app/fonts.ts`, fichiers dans `app/fonts/`). Deux familles tirées du logo : Quicksand pour les titres, Source Sans 3 pour le texte, chargées localement. Variables CSS : `--font-titre`, `--font-texte`.

**Mouvement** (`components/Mouvement.tsx`), volontairement réduit : pile des pôles de l'accueil (sur ordinateur), rails de cartes à défilement natif avec jauge, numéro et flèches, fond qui suit la ligne survolée dans les listes. Pas d'apparition au défilement ni de parallaxe : `RevealObserver` reste monté dans `layout.tsx`, mais `refonte.css` neutralise `.hk-reveal` (bloc « mouvement réduit »). Tout est coupé si le visiteur demande moins d'animations.

**Écran d'entrée** (`components/Entree.tsx`, `components/LogoTrace.tsx`). Le logo se trace à la première page vue, une fois par visite : un drapeau `hygie:entree-vue` en `sessionStorage`, lu par un petit script de `layout.tsx` avant l'affichage, masque l'écran aux pages suivantes.

**Logo.** `LogoNet.tsx` (un tracé par lettre) dans l'en-tête et le pied de page ; `LogoTrace.tsx` seulement pour l'écran d'entrée.

**Téléphone.** Sur téléphone, l'index des soins devient une liste simple, les fiches de bilans et la navigation du pied de page se replient (`ui/Repli.tsx`, `bilans/RepliBilans.tsx`), et une barre fixe en bas propose rendez-vous et appel (`BarreMobile.tsx`).

**Référencement.** Titre, description et adresse canonique sur chaque page, `sitemap.xml`, `robots.txt`, image de partage, données structurées (centre, fil d'Ariane, questions fréquentes, articles). Les anciennes adresses Wix redirigent en 308 vers les nouvelles (`next.config.ts` lit `content/redirections.ts`, y compris les variantes accentuées).

## Pièges connus

- **Ne pas lancer Prettier sur les fichiers CSS** : `refonte.css` est mis en forme à la main, par blocs commentés. Pour le TypeScript : `npx -y prettier@3.10.2 --write <fichiers .ts/.tsx>` seulement.
- **`npm run typo` exclut `app/layout.tsx`, `app/fonts.ts`, `app/api` et les tracés du logo (`LogoNet.tsx`, `LogoTrace.tsx`).** Une espace insécable dans le tracé SVG `#encoche` de `layout.tsx` fait disparaître toutes les photos ; dans `fonts.ts`, elle casse les graisses (`'300 700'`) ; dans les logos, elle déforme les tracés. Tout nouveau fichier qui contient des coordonnées SVG doit être ajouté à la liste `EXCLUS` de `scripts/typo-fr.mjs`.
- **Ne pas modifier l'animation d'entrée** (`Entree`, `LogoTrace`) sans tester un premier chargement en navigation privée.
- **Valeurs vides** : laisser une chaîne vide plutôt que d'écrire « à venir » ou « 0 € » ; le site gère l'absence.
- **Rien d'inventé** : aucun avis, partenaire, chiffre ni texte à la première personne de Johan sans source ou validation.

## Mise en ligne sur le vrai domaine

État au 16 décembre 2026 : hygiesportsante.fr est enregistré via Wix (bureau d'enregistrement EPAG, serveurs de noms Wix, expiration le 26 avril 2027). La messagerie de `contact@` est chez Google Workspace (lignes MX `aspmx.l.google.com`). Le domaine peut rester chez Wix ; seules les lignes du site changent.

Avant la bascule :

1. Passer l'équipe Vercel en **Pro** : le plan Hobby est réservé à un usage non commercial.
2. Créer le compte **Resend** au nom d'Hygie, ajouter le domaine, saisir ses trois lignes DNS dans Wix (*Domaines → Gérer les enregistrements DNS*), attendre *Verified*. Aucun accès à la boîte Gmail n'est nécessaire : il suffit que Johan invite le développeur sur le site Wix avec le rôle « Gestionnaire de domaine ». Pour tester sans voir sa boîte, mettre d'abord sa propre adresse dans `CONTACT_TO`, puis `contact@hygiesportsante.fr`, et faire confirmer la réception par Hygie.
3. Renseigner les variables d'environnement dans Vercel, puis redéployer.

Le jour de la bascule :

1. Capturer la zone DNS actuelle dans Wix (MX, TXT : SPF, Brevo, vérification Google). **Ne jamais supprimer les lignes MX ni TXT du domaine** : elles font fonctionner la boîte Gmail. Resend n'y touche pas : ses lignes vont sur le sous-domaine `send` (MX et TXT) et sur `resend._domainkey` (DKIM).
2. Vercel, *Settings → Domains* : ajouter `hygiesportsante.fr` et `www.hygiesportsante.fr` (le second en adresse principale).
3. Wix : remplacer les lignes A et CNAME du site Wix par celles que Vercel affiche.
4. Attendre la propagation ; Vercel active HTTPS tout seul.
5. Vérifier : `npm run redirections -- https://www.hygiesportsante.fr`, un envoi réel depuis chaque formulaire, la réception d'un e-mail ordinaire sur `contact@`.
6. Search Console : soumettre `https://www.hygiesportsante.fr/sitemap.xml`. Fiche Google Business : vérifier l'adresse du site.
7. Seulement ensuite, résilier le forfait Premium du site Wix, en gardant le domaine.

## Entretien

- Une fois par trimestre : `npm outdated`, mise à jour de Next et React dans une version mineure, `npm run build` et `npm run controle`, puis vérification visuelle sur ordinateur et téléphone.
- Après chaque changement de contenu : `npm run typo`, build, contrôle, puis envoi sur `main`.
- Si une page est supprimée ou renommée, ajouter une redirection dans `content/redirections.ts`.
- Les erreurs en ligne se lisent dans Vercel, onglet *Logs* du projet.
