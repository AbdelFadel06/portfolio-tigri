# CLAUDE.md — Site de Stéphania Tigri

Site portfolio professionnel bilingue (français / anglais) de Stéphania Tigri, spécialiste en **gestion de projets et suivi-évaluation**. Elle doit pouvoir gérer seule tous ses contenus (actualités, ressources, témoignages, textes) depuis son téléphone ou son ordinateur, sans toucher au code.

Langue de travail : réponds et commente en français. Code, noms de variables et commits en anglais.

## Documents de référence (à lire avant de coder une rubrique)

- `docs/cahier-technique.md` : arborescence, sections, i18n, modèle de contenu, formulaires. **Source de vérité.**
- `docs/maquette/accueil-ordinateur.html` et `docs/maquette/accueil-mobile.html` : première maquette de la page d'accueil (contenus et ordre des sections). **Son style visuel est remplacé** par la direction décrite dans « Design » ci-dessous (décembre 2026, choix du porteur du projet). Les textes entre crochets `[...]` sont des emplacements : ils viennent de Sanity, jamais en dur.
- `docs/cahier-des-charges-client.docx` : la demande d'origine de la cliente (écrite pour WordPress, la stack a changé depuis avec son accord).

Si une demande contredit ces documents, signale-le avant de coder.

## Stack

- **Next.js 16** (App Router, React Server Components, TypeScript strict)
- **next-intl 4** pour les routes et les textes d'interface
- **Sanity** (Studio v3+, plan gratuit) avec `next-sanity`, `@sanity/image-url`, `@sanity/document-internationalization`, `sanity-plugin-internationalized-array`
- **Tailwind CSS 4**
- **Resend** (e-mails), **Cloudflare Turnstile** (anti-spam)
- **Embla Carousel** (témoignages). Pas d'autre bibliothèque d'animation sans accord.
- **PDF.js** (`pdfjs-dist`) : affiche les PDF des ressources dans la page, sur tous les appareils (Android ne sait pas afficher un PDF intégré). Chargé seulement sur la page d'une ressource. Le CDN Sanity doit autoriser l'adresse du site (`sanity cors add <url> --no-credentials`), à refaire pour le nom de domaine définitif.
- Hébergement : **Cloudflare Workers** (plan gratuit). Vérifier l'adaptateur recommandé au moment du déploiement (OpenNext ou vinext). Le Studio Sanity est déployé à part (`sanity deploy`), pas dans l'app Next.
- Gestionnaire de paquets : pnpm.

Avant d'utiliser une API d'une de ces bibliothèques, vérifie la documentation de la version installée plutôt que ta mémoire. Exemple : depuis Next.js 16, `middleware.ts` s'appelle `proxy.ts`.

## Structure du dépôt

```
/                     app Next.js
  src/app/[locale]/   toutes les pages (layout, page, a-propos, actualites…)
  src/app/api/revalidate/route.ts
  src/components/     composants UI (sections/, ui/, layout/)
  src/i18n/           routing.ts, request.ts, navigation.ts
  src/lib/sanity/     client, queries (GROQ), image, types
  src/proxy.ts        middleware next-intl
  messages/fr.json    textes d'interface FR
  messages/en.json    textes d'interface EN
/studio               Studio Sanity (projet séparé)
  schemaTypes/
  structure.ts
/docs                 documents de référence
```

## Commandes

```
pnpm dev              site en local (http://localhost:3000)
pnpm build            build de production
pnpm lint             ESLint
pnpm typecheck        tsc --noEmit
cd studio && pnpm dev Studio en local (http://localhost:3333)
cd studio && pnpm sanity deploy
```

Après chaque tâche : `pnpm lint && pnpm typecheck && pnpm build` doivent passer.

## Bilingue (i18n) — règles strictes

- Langues : `fr` (par défaut) et `en`. `localePrefix: 'always'` → toutes les URL commencent par `/fr` ou `/en`.
- URL traduites via `pathnames` de next-intl :
  `/a-propos` ↔ `/about`, `/actualites` ↔ `/news`, `/ressources` ↔ `/resources`, `/temoignages` ↔ `/testimonials`, `/contact` ↔ `/contact`, `/confidentialite` ↔ `/privacy`, `/mentions-legales` ↔ `/legal-notice`.
- **Aucun texte d'interface en dur** dans les composants : tout passe par `messages/*.json` (`useTranslations` / `getTranslations`). Les deux fichiers doivent toujours avoir les mêmes clés.
- Dates et nombres avec `useFormatter` / `getFormatter`, jamais formatés à la main.
- `<html lang={locale}>` et `generateStaticParams` pour les deux langues.
- Contenus Sanity :
  - **Un document par langue** (document-internationalization) pour `post`, `resource`, `legalPage`. Chacun a son slug.
  - **Champs traduits** (internationalized-array) pour `siteSettings`, `homePage`, `aboutPage`, `category`.
  - `testimonial` : champ `originalLanguage` + citation traduite facultative ; si la traduction manque, afficher l'original.
- **Sélecteur de langue** : drapeaux en SVG (jamais en emoji) + texte « FR » / « EN ». Sur un article, il cherche la traduction via `translation.metadata` ; s'il n'y en a pas, il renvoie vers la liste des actualités de l'autre langue.
- SEO : `generateMetadata` sur chaque page avec `alternates.languages` (`fr`, `en`, `x-default` → `/fr`). Un article sans traduction ne déclare pas d'alternative.

## Design

Direction depuis décembre 2026 : portfolio éditorial inspiré d'un modèle sombre (« PROFTO »), adapté en **fond blanc et accent vert**.

Couleurs :

| Rôle | Valeur |
| --- | --- |
| Encre (texte, fonds sombres) | `#14232E` |
| Accent principal (vert) | `#1F5E4F` (survol `#14423A`) |
| Texte secondaire | `#4A5A63`, métadonnées `#66767E` |
| Fond teinté | `#F2F6F4` / `#F5F8F7`, pastille `#E6F0EC` |
| Bordures | `#E3EAE7`, boutons secondaires `#C9D5D1` |
| Texte clair sur fond sombre | `#B8C7C2` |
| Grands blocs verts (hero, appel au contact) | `#1F5E4F`, le même vert que l'accent (bande du médaillon et sceau en `#14423A`) |
| Accent décoratif sur fond vert (séparateurs) | `#6CC7A3`, jamais pour du petit texte (contraste insuffisant) |

- Typographie avec `next/font/google` : **Gelasio** (serif aux proportions de Georgia, titres en minuscules, utilitaire `display`, inspiré d'eliassegla.com à la demande de la cliente) et **Inter** (texte, 400–600). Pas de texte en capitales, sauf le sceau rond du hero. Échelle : titre de page 60 px (40 px sur mobile), titre de section 40 px (32 px), titre de carte 24 px.
- Pas de point final après les titres ni après le nom (demande de la cliente, décembre 2026). Pied de page clair, sans grand nom en signature.
- Serif (Gelasio) seulement pour les titres, le nom en en-tête et les grands chiffres ; tout le reste en Inter (liens, menus, noms des témoins, boutons).
- **Cadre de page** (utilitaire `frame`) : blanc, 1440 px max, sans marge extérieure, sans lignes de fond (les pointillés verticaux ont été retirés à la demande du porteur du projet). Marge intérieure : 20 px sur mobile, 40 px sur tablette, 48 px sur ordinateur (`site-container`). Sections espacées d'environ 96 px (40 px sur mobile).
- Angles nets pour les cartes et les blocs ; boutons en pilule avec une flèche dans un rond (`ButtonLink`, `buttonClass`).
- Sur-titres en Inter gras 13–14 px, couleur accent (utilitaire `eyebrow`), au-dessus des titres de section de l'accueil.
- Pas de barres de compétences en pourcentage ni de « récompenses » sans données réelles fournies par la cliente.
- Icônes : SVG au trait (lucide-react accepté), jamais d'emoji.
- Mobile d'abord. Cibles tactiles d'au moins 44 px. Contraste d'au moins 4.5:1.
- Mets ces valeurs dans le thème Tailwind (`@theme`), pas en dur dans les classes.

## Animations

Discrètes et légères : le public a souvent une connexion lente.

- Apparition au défilement (fondu + 16–24 px vers le haut) avec CSS et un petit hook IntersectionObserver ; décalage de 60–80 ms dans les grilles.
- Survol des cartes : légère élévation, zoom de l'image à 1,03.
- En-tête sticky, compact avec fond flouté après 80 px de défilement ; menu mobile plein écran qui glisse.
- Compteurs de chiffres : une seule fois, à l'apparition.
- Durées de 200 à 600 ms. **Tout est désactivé avec `prefers-reduced-motion`.**
- Le contenu ne doit jamais être caché tant que le JavaScript n'est pas chargé.

## Composants serveur / client

- Par défaut, tout est Server Component. `'use client'` seulement pour : sélecteur de langue, menu mobile, menus déroulants (filtres, partage), carrousel, formulaires, animations au défilement, visionneuse PDF.
- Les requêtes Sanity se font côté serveur, avec des tags de cache (`post`, `resource`, `testimonial`, `homePage`…).
- Le webhook Sanity appelle `POST /api/revalidate` (secret vérifié) qui lance `revalidateTag`.

## Images

- Toujours via le CDN Sanity (`@sanity/image-url`, `auto('format')`, largeurs adaptées) avec un loader personnalisé pour `next/image`.
- Texte alternatif obligatoire dans le schéma Sanity, et utilisé dans le site.
- Image du hero en `priority`, les autres en lazy loading.

## Formulaires

- **Contact** : Server Action, validation avec zod, vérification Turnstile côté serveur, champ pot de miel (honeypot), envoi par Resend vers `CONTACT_TO_EMAIL`. Message de confirmation traduit. **L'adresse e-mail de la cliente n'apparaît jamais dans le code client ni dans le HTML.**
- **Témoignages** : Server Action + Turnstile, crée un **brouillon** (`drafts.` prefix) dans Sanity avec `SANITY_WRITE_TOKEN` (serveur uniquement), puis envoie un e-mail de notification. Rien n'est publié sans sa validation.

## Variables d'environnement

```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SITE_URL=https://stephaniatigri.com
SANITY_API_READ_TOKEN=
SANITY_WRITE_TOKEN=          # serveur uniquement
SANITY_REVALIDATE_SECRET=
RESEND_API_KEY=
CONTACT_TO_EMAIL=            # adresse privée, jamais exposée
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

Ne jamais committer `.env*` (sauf `.env.example` sans valeurs). Ne jamais afficher une valeur de secret dans le chat.

## Studio Sanity

- Libellés, descriptions et messages d'aide **en français**, simples, pour une personne non technique.
- Structure par rubrique : Réglages du site, Accueil, À propos de moi, Actualités, Catégories, Publications et ressources, Types de publications, Témoignages, Pages légales.
- Ressources : un fichier ou un lien externe ; « Consulter » ouvre directement le document (pas de téléchargement) ; le partage diffuse l'adresse de la page `/ressources/[slug]`. Les types (`resourceCategory`) sont gérés par la cliente, comme les catégories.
- `siteSettings`, `homePage`, `aboutPage` sont des documents uniques (singletons) : pas de bouton « créer » ni « supprimer ».
- Chaque section de l'accueil a un interrupteur « Afficher ». Les sections Témoignages et Ressources se masquent automatiquement si elles sont vides.
- Validation : titres obligatoires, slugs générés depuis le titre, texte alternatif obligatoire, longueur conseillée pour les descriptions SEO (50–160 caractères).

## SEO

- `generateMetadata` partout (titre, description, Open Graph, alternates).
- `src/app/sitemap.ts` (avec les alternates de langue) et `src/app/robots.ts`.
- JSON-LD : `Person` sur l'accueil, `Article` sur les actualités, `BreadcrumbList` sur les pages internes.
- Un seul `<h1>` par page, titres hiérarchisés.
- Objectif Lighthouse mobile : 90+ dans toutes les catégories.

## Manière de travailler

1. Avance **étape par étape** selon l'ordre de développement du cahier technique (section 8). Une étape = une branche et une série de commits cohérents.
2. Avant une étape, annonce en quelques lignes ce que tu vas faire et les fichiers concernés.
3. Ne crée jamais de faux contenu (faux témoignages, faux chiffres, fausses actualités) en dehors des contenus de démonstration. Ceux-ci (`studio/demo`, identifiants `exemple-…`) ne portent plus de mention `[EXEMPLE]` à la demande du porteur du projet, décrivent un parcours de 4 à 5 ans, et doivent être retirés (`pnpm demo:remove`) ou remplacés avant la mise en ligne.
4. Commits courts en anglais au format Conventional Commits (`feat:`, `fix:`, `chore:`…). Ne pousse pas et n'ouvre pas de PR sans qu'on te le demande.
5. Pas de nouvelle dépendance sans expliquer pourquoi.
6. Teste à 375 px, 768 px et 1280 px de large, dans les deux langues.
7. À la fin d'une étape : résume ce qui est fait, ce qui reste, et ce que je dois vérifier à la main.
