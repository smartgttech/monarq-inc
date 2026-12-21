# MONARQ — Audit SEO et plan d'action

Date : 19 décembre 2026. Périmètre : le site tel que livré dans `frontend.zip`, puis après la passe 3.
Méthode : lecture du code, rendu serveur de 20 pages en FR et en EN, contrôle automatique de 40 combinaisons page/langue (titre ≤ 62 car., description 80–160 car., un seul H1, canonical présent). Je n'ai pas accès à Google Search Console, à des volumes de recherche ni à des mesures de performance réelles : les mots-clés ci-dessous sont choisis par intention et précision, **à valider avec vos données**.

## 1. Constats et état

| # | Constat | Gravité | État |
| --- | --- | --- | --- |
| 1 | L'URL publique dépendait de `NUXT_PUBLIC_SITE_URL` : si la variable manque sur Vercel, le canonical disparaît et le sitemap est vide | Critique | **Corrigé** : repli automatique sur l'URL de production Vercel |
| 2 | La langue est choisie par cookie : FR et EN ont la **même URL**. Google ne voit que le français ; aucun `hreflang` n'est possible | Critique | **Non corrigé, décision requise** (voir 3.1) |
| 3 | Domaine provisoire `monarq-inc.vercel.app` : peu d'autorité, difficile à faire ressortir sur la marque | Élevée | À faire : acheter un domaine (voir 3.2) |
| 4 | Titres et descriptions génériques (« Produits », « Construire ce qui compte »), sans mot-clé de prestation | Élevée | **Corrigé** : titres et descriptions ciblés, 20 pages × 2 langues |
| 5 | Pas de données structurées par page | Élevée | **Corrigé** : BreadcrumbList partout, FAQPage, Service, SoftwareApplication, ContactPage, AboutPage ; Organization enrichie (zone, domaines de compétence) |
| 6 | Le H1 de l'accueil est un texte de marque sans mot-clé | Moyenne | Non modifié (hero validé) : voir 3.3 |
| 7 | Actifs absents de l'archive : `og-image.png` (1200×630), `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `site.webmanifest`, `brand/monarq-logo.png` | Moyenne | À vérifier dans `public/` : le code les référence |
| 8 | Aucune mesure de performance : hero très animé (flous, nombreuses couches) | Moyenne | À mesurer en production (voir 3.4) |
| 9 | Peu de texte indexable par page | Moyenne | À moyen terme : pages de contenu (voir 3.5) |
| 10 | Pas de vérification Search Console | Moyenne | **Préparé** : variable `NUXT_PUBLIC_GSC_VERIFICATION` |
| 11 | robots.txt, sitemap.xml, page d'erreur `noindex`, Disallow `/api/` | — | Déjà corrects, conservés |

## 2. Mots-clés ciblés par page

Principe : « type de prestation + précision (sur mesure, SaaS, IA…) + Cameroun », plutôt que des termes génériques comme « développement web » où la concurrence est écrasante. Tout est centralisé dans `app/utils/seo.ts` (modifier ce seul fichier pour ajuster).

| Page | Mot-clé principal | Secondaires |
| --- | --- | --- |
| Accueil | développement logiciel sur mesure Cameroun | application web sur mesure, plateforme SaaS, entreprise technologique |
| Expertises | création d'applications web, SaaS | systèmes, automatisation, IA |
| Products | plateformes SaaS, logiciels métier | technologies spécialisées |
| Studio | développement d'applications web sur mesure | MVP, UX/UI, API, discovery produit |
| Systems | automatisation, IA et intégration de systèmes | modernisation du système d'information, sécurité applicative |
| Services | développement, UX/UI, IA, automatisation | conseil digital, maintenance |
| Produits | logiciels et plateformes SaaS | — |
| Ovialys | logiciel de gestion de salon de coiffure | agenda, multi-salons |
| Booking Land | logiciel de réservation en ligne | créneaux, sans double réservation |
| HIVE | plateforme de collaboration d'équipe | tâches, espace de travail |
| ARS-1 | technologie spécialisée | — |
| Devis | devis développement logiciel sur mesure | application web, SaaS |
| Projet | démarrer un projet de développement logiciel | application, modernisation |
| Consultation | consultation de 30 minutes projet | conseil technique |
| FAQ | développement logiciel et SaaS sur mesure | MVP, devis, maintenance |

Pas de balise `meta keywords` (ignorée par Google) et pas de texte caché (sanctionné).

## 3. Décisions et actions pour vous

### 3.1 Version anglaise indexable (le plus gros gain potentiel)
Tant que FR et EN partagent la même URL, l'anglais est invisible pour Google. Solution : des URL par langue (`/en/…`) avec `hreflang`. C'est un changement d'architecture (routes, liens internes, sélecteur de langue, sitemap) : je le propose comme **prochaine passe** si vous visez aussi une clientèle anglophone. Si la cible est surtout francophone, vous pouvez différer.

### 3.2 Nom de domaine
Acheter un domaine propre, le connecter à Vercel, mettre `NUXT_PUBLIC_SITE_URL` à jour, rediriger l'ancienne adresse. Mettre à jour `utils/site.ts` (champ `domain`) et les mentions légales.

### 3.3 Mot-clé dans le hero de l'accueil
Le H1 (« Nous donnons forme aux idées… ») est du texte de marque. Option légère, sans toucher à l'esthétique : intégrer « développement logiciel sur mesure » dans la description sous le titre. À valider côté design.

### 3.4 Performance (influence le classement mobile)
Lancez PageSpeed Insights sur la production (mobile) et activez Vercel Speed Insights. Objectifs : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Si le hero pèse sur les téléphones d'entrée de gamme, réduire les couches de flou.

### 3.5 Contenu
Les moteurs récompensent les pages utiles et détaillées. Quand Django/CMS sera là : études de cas, articles sur des requêtes précises (« combien coûte une application web au Cameroun », « logiciel de gestion de salon de coiffure », « automatiser sa facturation »…), pages par secteur.

### 3.6 Référencement local
Si « Bekoko » relève de Douala, ajouter « Douala » aux titres et descriptions (forte valeur locale) : à confirmer avant de l'écrire. Créer une fiche Google Business Profile quand l'adresse sera confirmée.

### 3.7 Lancement
1. Google Search Console : ajouter la propriété, coller le code dans `NUXT_PUBLIC_GSC_VERIFICATION`, soumettre `/sitemap.xml`.
2. Bing Webmaster Tools : importer la propriété depuis Search Console.
3. Vérifier les aperçus de partage (Facebook Sharing Debugger) une fois `og-image.png` en place.
