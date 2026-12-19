# Site Stéphania Tigri : architecture et cahier technique

Next.js 16 + Sanity

## 1. Arborescence et menus

Menu principal (dans cet ordre) :

| Page | URL française | URL anglaise |
| --- | --- | --- |
| Accueil | /fr | /en |
| À propos | /fr/a-propos | /en/about |
| Actualités | /fr/actualites | /en/news |
| Ressources | /fr/ressources | /en/resources |
| Témoignages | /fr/temoignages | /en/testimonials |
| Contact | /fr/contact | /en/contact |

Pages secondaires : article (/fr/actualites/[slug], /en/news/[slug]), catégorie (/fr/actualites/categorie/[slug]), politique de confidentialité (/fr/confidentialite, /en/privacy), mentions légales, page 404 traduite.

En-tête :

- À gauche : « Stéphania Tigri ».
- Au centre : le menu.
- À droite : sélecteur de langue (drapeau + « FR / EN ») et bouton « Me contacter ».
- Sticky : compact avec fond flouté après 80 px de défilement.
- Mobile : bouton menu (hamburger) qui ouvre un panneau plein écran (liens en grand, sélecteur de langue, LinkedIn en bas).
- Le lien Témoignages est masqué tant qu'aucun témoignage n'est publié.

Pied de page : nom et titre, rappel du menu, LinkedIn, politique de confidentialité, mentions légales, sélecteur de langue, © année.

## 2. Sections de la page d'accueil

Chaque section peut être masquée depuis le Studio.

1. **Hero** : photo, « Bienvenue sur mon espace professionnel », nom, « Gestion de projets | Suivi et évaluation », 2 à 3 lignes de présentation, boutons « Me contacter » et « Voir mes actualités ».
2. **Domaines d'expertise** : 3 ou 4 cartes (icône, titre, une phrase).
3. **Quelques chiffres** (facultatif) : années d'expérience, projets, pays, ateliers ; compteur animé.
4. **Dernières actualités** : 3 publications les plus récentes + « Toutes les actualités ».
5. **Ressources à la une** : 2 ou 3 documents choisis (type, titre, format, taille, bouton Télécharger).
6. **Témoignages** : carrousel (nom, fonction, structure, citation), masqué s'il n'y en a aucun.
7. **Organisations partenaires** (plus tard) : bande de logos, avec l'accord des organisations.
8. **Appel au contact** : une phrase et un bouton vers la page Contact.

Autres pages :

- **À propos** : présentation longue, frise du parcours, compétences, formations, CV en PDF (facultatif).
- **Actualités** : grille, filtres par catégorie, 9 par page, pagination. Article : image, date, catégorie, texte riche, galerie, pièces jointes, partage (WhatsApp, LinkedIn, Facebook, e-mail, copier le lien), publications similaires.
- **Ressources** : liste filtrable par type, avec titre, résumé, date, format, taille, bouton Consulter / Télécharger.
- **Témoignages** : tous les témoignages + formulaire « Laisser un témoignage ».
- **Contact** : introduction, formulaire (nom, prénom, e-mail, objet facultatif, message), confirmation, lien LinkedIn. Adresse e-mail jamais affichée.

## 3. Animations

- Apparition au défilement : fondu + glissement de 16 à 24 px, décalage de 60 à 80 ms dans les grilles. CSS + IntersectionObserver.
- Hero : apparition en cascade au chargement, sans retarder l'affichage du texte.
- Survol des cartes : élévation légère, zoom de l'image à 1,03.
- En-tête compact au défilement ; menu mobile qui glisse.
- Compteurs : une seule fois.
- Carrousel : Embla, défilement au doigt, pas de défilement automatique.
- Changement de page : fondu simple (View Transitions si disponible).
- `prefers-reduced-motion` : tout désactivé.

## 4. Bilingue (i18n)

Routes et textes d'interface : next-intl.

- Pages sous `app/[locale]/`, `locales: ['fr', 'en']`, `defaultLocale: 'fr'`, `localePrefix: 'always'`.
- `proxy.ts` (ex-`middleware.ts` depuis Next.js 16) exporte le middleware next-intl. `/` redirige selon la langue du navigateur, puis selon le cookie.
- URL traduites avec `pathnames`.
- Textes d'interface dans `messages/fr.json` et `messages/en.json`.
- Dates et nombres avec `useFormatter`.
- `<html lang>` dynamique, `generateStaticParams` pour les deux langues.

Contenus Sanity :

| Type de contenu | Méthode | Pourquoi |
| --- | --- | --- |
| Actualités, ressources, pages légales | Un document par langue (@sanity/document-internationalization) | Slug propre à chaque langue ; un article peut n'exister qu'en français |
| Accueil, À propos, réglages, catégories | Champs traduits (sanity-plugin-internationalized-array) | Même mise en page ; FR et EN côte à côte |
| Témoignages | Langue d'origine + citation traduite facultative | Afficher l'original si la traduction manque |

Sélecteur de langue :

- Page ordinaire : même page dans l'autre langue.
- Article : slug de la traduction via `translation.metadata` ; sinon, liste des actualités de l'autre langue.
- Drapeaux en SVG + texte « FR » / « EN », avec `hreflang` et `aria-label`.

Référencement multilingue :

- `generateMetadata` : titre, description, `alternates.languages` (fr, en, x-default → /fr).
- `sitemap.ts` avec alternates, `robots.ts`.
- JSON-LD `Person` (accueil) et `Article` (actualités).
- Images Open Graph par page.

## 5. Modèle de contenu Sanity

- **siteSettings** (unique) : nom, titre professionnel, photo, réseaux sociaux, SEO par défaut, interrupteurs des sections et menus.
- **homePage** (unique) : contenus des sections de l'accueil (champs traduits).
- **aboutPage** (unique) : présentation, frise, compétences, CV PDF.
- **post** (par langue) : titre, slug, date, catégorie, image avec texte alternatif obligatoire, extrait, contenu riche, galerie, pièces jointes, SEO.
- **category** : nom et slug traduits.
- **resource** (par langue) : titre, résumé, type, fichier, date, « téléchargeable », « à la une ».
- **testimonial** : nom, fonction, structure, photo facultative, citation, langue d'origine.
- **legalPage** (par langue) : confidentialité, mentions légales.

## 6. Formulaires, publication et sauvegardes

- **Contact** : Server Action, Turnstile + honeypot, Resend vers l'adresse privée (variable d'environnement), réponse automatique facultative.
- **Témoignages** : Server Action, Turnstile, création d'un brouillon Sanity (jeton d'écriture serveur), e-mail de notification ; elle publie après relecture.
- **Mise à jour** : next-sanity avec tags de cache ; webhook Sanity → `/api/revalidate` (secret) → `revalidateTag`.
- **Images** : CDN d'images Sanity, loader personnalisé pour `next/image`.
- **Sauvegardes** : GitHub Action hebdomadaire `sanity dataset export` vers un espace externe (le plan gratuit ne garde que 3 jours d'historique des brouillons).

## 7. Hébergement et outils

- Site : Cloudflare Workers (plan gratuit) ; vérifier l'adaptateur (OpenNext ou vinext) et la limite de taille du Worker.
- Studio : `stephania.sanity.studio` via `sanity deploy`, séparé du site.
- Statistiques : Google Search Console + GA4 avec consentement, ou Cloudflare Web Analytics sans cookies.
- Interface : Tailwind CSS, Fraunces (titres) + Inter (texte) via `next/font`.

## 8. Ordre de développement

1. Base : Next.js, next-intl, Tailwind, routes FR/EN, en-tête, pied de page, sélecteur de langue.
2. Studio Sanity : schémas, plugins i18n, structure.
3. Accueil et À propos.
4. Actualités : liste, filtres, article, partage.
5. Ressources.
6. Témoignages : affichage et formulaire.
7. Contact.
8. SEO : métadonnées, sitemap, JSON-LD, Search Console.
9. Animations, finitions, tests mobile et connexion lente (Lighthouse).
10. Mise en ligne, webhook, sauvegardes, formation et guide pour Stéphania.
