# MONARQ — Récapitulatif de la passe 2

Date : 19 décembre 2026 · Build `nuxt build` validé · 17 routes testées (HTTP 200) en FR et en EN, aucun texte français résiduel en mode EN.

## 1. Ce qui a été demandé

| Demande | Statut |
| --- | --- |
| Footer amélioré et traduit FR/EN | Fait |
| Mentions légales et confidentialité rédigées en entier, FR/EN | Fait (+ conditions d'utilisation) |
| Toutes les pages du site bilingues FR/EN | Fait |
| Hero des pages principales = architecture du hero de la landing | Fait (`PageHero`) |
| Hero plus simple et sobre pour les pages secondaires | Fait (`PageHeroSimple`) |
| Animations sur toutes les pages | Fait |
| Products / Studio / Systems traitées comme des landing pages | Fait |
| Bandeau cookies | Fait |
| Fichier récapitulatif | Ce document |

## 2. Nouveaux fichiers

| Fichier | Rôle |
| --- | --- |
| `composables/useCopy.ts` | Textes bilingues : `useCopy({ fr, en })` renvoie le bon jeu selon la langue |
| `composables/useConsent.ts` | Choix cookies (cookie `monarq-consent`, 6 mois), réouverture depuis le footer |
| `components/layout/CookieBanner.vue` | Bandeau : tout accepter / tout refuser / personnaliser, FR/EN, clair/sombre |
| `components/hero/PageHero.vue` | Hero principal : fond « cinéma », titre mot par mot, ligne d'accent dégradée, objet 3D, 1 scène |
| `components/hero/PageHeroSimple.vue` | Hero sobre : titre mot par mot, filet corail, lueur douce ; clair/sombre |
| `components/shared/NumberedSteps.vue` | Liste ordonnée en colonnes (rendu « Notre méthode ») |
| `components/shared/NumberedRows.vue` | Liste ordonnée en lignes (rendu « Pourquoi MONARQ ») |
| `components/shared/LegalDoc.vue` | Gabarit des 3 pages légales |
| `utils/productCopy.ts` | Textes FR/EN des fiches produit et libellés de statut |

## 3. Fichiers modifiés

- `utils/site.ts` : source unique des coordonnées (e-mail, adresse, réseaux, hébergeur, immatriculation).
- `plugins/reveal.ts` : `v-reveal="n"` décale l'apparition (cascade de 90 ms par rang).
- `layouts/default.vue` : lien d'évitement traduit, bandeau cookies monté.
- `components/layout/AppFooter.vue` : refonte (voir 4).
- `components/layout/AppHeader.vue` : descriptions du menu Expertises, libellé mobile et aria-label du logo traduits.
- `components/forms/ProjectRequestForm.vue` : 4 étapes bilingues (valeurs stockées par index, envoyées au backend avec le libellé FR).
- `composables/useLead.ts` : message d'erreur honnête et bilingue avec l'e-mail direct.
- `app.vue` : SEO réactif à la langue (`og:locale`, `inLanguage`, slogan), schéma Organization enrichi (adresse, réseaux).
- `error.vue` : page d'erreur bilingue avec hero sobre.
- Pages : `a-propos`, `contact`, `faq`, `services/index`, `produits/index`, `produits/[slug]`, `expertises/index`, `expertises/[slug]`, `consultation`, `demander-un-projet`, `demander-un-devis`, `mentions-legales`, `confidentialite`, `conditions-generales`.

## 4. Footer

Bloc marque (signature, phrase de présentation, CTA « Démarrer un projet »), 4 colonnes (Entreprise, Expertises, Produits avec liens vers chaque fiche, Informations), coordonnées (e-mail, localisation), boutons ronds Facebook et WhatsApp, « Gérer les cookies », retour en haut de page. Reste sombre dans les deux thèmes.

## 5. Heros

- **Pages principales** (architecture de la landing, une scène) : Expertises, Produits, fiches produit, À propos, Contact, Products, Studio, Systems.
- **Pages secondaires** (sobre) : FAQ, Services, Démarrer un projet, Devis, Consultation, Mentions légales, Confidentialité, Conditions d'utilisation, page d'erreur.
- Objets d'ambiance : Products = sphère, Studio = prisme, Systems = anneaux et nœuds (nouveau), Expertises = prisme, À propos = papillon, Contact et Produits = sphère.

## 6. Pages Products / Studio / Systems

Même enchaînement que la landing : hero principal avec objet propre → conviction → compétences → méthode (liste ordonnée) → engagements (liste ordonnée) → CTA final plein écran « Parlons-en ». Même palette MONARQ pour les trois. Contenu FR/EN par activité.

## 7. Animations

Mots du titre qui montent un à un, lignes et filets qui se tracent, cascade sur les listes (`v-reveal="n"`), survols de cartes. Aucune règle `prefers-reduced-motion` ajoutée (décision confirmée).

## 8. Cookies

Nécessaires (aucun consentement requis) : `monarq-theme` (12 mois), `monarq-locale` (12 mois), `monarq-consent` (6 mois). Mesure d'audience : désactivée par défaut. **Quand Google Analytics sera branché, charger son script uniquement si `useConsent().analytics.value` est vrai.** Vercel Speed Insights et Vercel Analytics mesurent sans cookies de suivi, mais restent mentionnés dans la politique.

## 9. Textes juridiques : à valider avant la promotion du site

- Rédigés pour l'état actuel : société MONARQ Inc. en cours de création au Cameroun, siège à Bekoko (Littoral), hébergement Vercel, aucun outil de mesure actif, pas de compte visiteur.
- Base légale citée : loi n° 2024/017 du 23 décembre 2024 sur la protection des données à caractère personnel au Cameroun (entrée en vigueur effective le 23 juin 2026), et RGPD pour les visiteurs européens.
- **Champs à compléter** (repérables par « À COMPLÉTER » / « TO BE COMPLETED ») : numéro d'immatriculation (`utils/site.ts`), forme juridique et capital, nom du directeur de la publication.
- **Choix proposés par moi, à confirmer** : conservation des demandes 24 mois après le dernier échange ; juridiction « camerounaises compétentes » sans ville précise.
- **Point à faire vérifier par un juriste** : l'hébergement (Vercel) et la messagerie (Gmail) impliquent des transferts de données hors du Cameroun ; la loi 2024/017 encadre ces transferts. Le texte les mentionne mais ne prétend pas qu'une autorisation a été obtenue.
- Ces textes sont une rédaction sérieuse, pas un avis juridique.

## 10. Limites connues

- **Les formulaires n'envoient pas encore d'e-mail.** `server/api/leads.post.ts` répond 503 tant que `djangoApiUrl` n'est pas configuré. Le visiteur voit un message honnête avec l'adresse e-mail directe. Brancher le backend (ou un envoi d'e-mail) est hors périmètre.
- `HomeProducts` conserve ses propres textes : les fiches produit utilisent `utils/productCopy.ts` (mêmes textes, dupliqués). À fusionner plus tard.
- Anciennes règles `.process-grid`, `.why-grid`, `.final-cta`, `.final-grid` de `main.css` : inutilisées, non supprimées.
- Instagram : non affiché tant que le compte n'existe pas (à ajouter dans `utils/site.ts`).
- WhatsApp : lien publié avec l'indicatif Cameroun : `wa.me/237686852808`. À corriger dans `utils/site.ts` si le numéro est différent.
- Domaine provisoire `monarq-inc.vercel.app` : à remplacer dans `utils/site.ts` et `NUXT_PUBLIC_SITE_URL` à l'achat du domaine.
- Vérifié : compilation et rendu serveur (FR/EN) de toutes les routes. Non vérifié : rendu visuel dans un navigateur, tests d'accessibilité et Lighthouse.
- Le fichier `public/brand/monarq-butterfly.svg` était absent de l'archive reçue : un faux fichier a servi aux tests locaux et **n'est pas livré**.
