# MONARQ — Passe 4 : application de l'audit du 20 décembre 2026

Date : 21 décembre 2026 · Vérifié : 12 tests réussis, compilation réussie, pages testées en local (HTTP 200).

## 1. Évolution : avant → après

| Point de l'audit | Avant | Après | État |
|---|---|---|---|
| F-02 Boutons de `/services` | Simple flèche, sans texte | Bouton « Demander un devis » qui pré-remplit le besoin | Fait |
| F-03 Titres aux mots collés | Mots sans espace dans le texte de la page | Vrai espace entre les mots (invisible à l'écran) | Fait |
| F-01 Mentions légales | 3 textes « À COMPLÉTER » visibles | Aucun. « Immatriculation : en cours ». Directeur affiché dès qu'on le renseigne | Fait (nom à fournir) |
| F-06 Cinq entrées pour une demande | Deux formulaires identiques | Un seul formulaire, choix « projet / devis » en 1re étape. Ancienne adresse redirigée (301) | Fait |
| F-10 Accueil sans offre claire | Titre de marque seul | Phrase fixe : « Nous créons des sites, des applications et des logiciels… » | Fait |
| F-12 Titres et descriptions | Titres 13–65 car., 6 descriptions trop courtes | Titres ≤ 60, descriptions 120–160, vérifiés par un test | Fait |
| F-16 Titre trop long | Paragraphe entier en titre H2 | Titre court + paragraphe | Fait |
| F-15 FAQ | 6 questions | 8 questions (2 ajoutées) | Partiel |
| F-20 Vocabulaire abstrait | « évolutivité », « exigence », « multi-tenancy »… | Mots simples sur l'accueil, services, expertises, À propos, FAQ | Fait |
| F-22 Détails | « Inc.. », « Plus-value » | « Inc. », « Ce que ça change » | Fait |
| Menu | CTA « Parlons de votre projet » | « Démarrer un projet » (même mot partout) | Fait |
| T-56 Sécurité | Aucun en-tête | 4 en-têtes de base | Fait |
| T-19 WhatsApp | Lien nu | Message de départ pré-rempli | Fait |
| Sitemap | Listait l'ancienne page devis | Retirée | Fait |

## 2. Déjà en place (l'audit ne pouvait pas le voir)
Balise canonique, données structurées (Organisation, Site, Fil d'Ariane, FAQ, Service, Logiciel), `robots.txt`, `sitemap.xml`, bandeau « Parlons-en » masqué aux lecteurs d'écran, page 404, version anglaise complète (le sélecteur FR/EN est donc justifié), prévisualisations Vercel non indexées par défaut.

## 3. Ce qui dépend de vous
1. **Directeur de la publication** : nom et fonction → `app/utils/site.ts`, champ `director`.
2. **Domaine propre et e-mail professionnel** (F-04, F-05) : achat et réglages DNS. Puis `site.email`, `mailTo`, variable `NUXT_PUBLIC_SITE_URL`.
3. **ARS-1** : que peut-on dire ? **Booking Land** : lien d'accès ou statut « bêta » ?
4. **Preuves** : clients, chiffres, captures, photo de l'équipe (À propos, études de cas).
5. **Prix et délais** : fourchettes publiables (FAQ, services).
6. **Prise de rendez-vous réelle** (Cal.com) : compte à créer.
7. **Liste d'attente Ovialys** : à construire une fois la promesse décidée.
8. **Relecture juridique locale** des pages légales.
9. **Nom de marque** : vérification OAPI avant d'investir davantage.
10. **Mesure** (Search Console, analytics avec consentement) : après le domaine.

## 4. Points où l'audit a été nuancé
- Animation réduite (`prefers-reduced-motion`) : non réintroduite, c'est un choix produit antérieur.
- Texte à l'écran en mots simples ; les termes de recherche (« sur mesure », « SaaS ») restent dans les titres et descriptions pour Google.

---

# Passe 5 — Les cinq projets (21 décembre 2026)

Textes validés à partir des fiches techniques. Vérifié : 12 tests réussis, compilation réussie, 5 fiches produit en HTTP 200.

| Produit | Avant | Après |
|---|---|---|
| Ovialys | « Bientôt disponible » | **En développement** : rendez-vous, clients, équipe, prestations, facturation, vitrine en ligne |
| Booking Land | « Disponible » (sans accès) | **En développement** : un espace par prestataire, rôles, créneau proposé par le client |
| HIVE | Plateforme de tâches et d'échanges | **En développement** : logiciel de gestion d'entreprise (ERP) |
| ARS-1 | « Technologie spécialisée » incompréhensible | **Recherche** : petit assistant d'IA local, sans service payant |
| Reserv_AI | Absent | **Recherche** (nouvelle carte) : réservation par discussion, une personne valide |

Autres changements :
- **Une seule source de texte** (`utils/productCopy.ts`) pour l'accueil, le catalogue et les fiches (avant : deux copies différentes).
- Nouveau statut **Recherche** ; filtres du catalogue simplifiés : Logiciels en ligne · Gestion d'entreprise · Intelligence artificielle.
- Retiré : la promesse « sans double réservation » (non confirmée par la fiche de Booking Land).
- Non publié : configuration de l'ordinateur de test, budget, liste des technologies, modules de HIVE (« envisagés »).
- Titres et descriptions des 5 fiches et du catalogue ajoutés au test de longueur.
- Logos et maquettes de Reserv_AI : provisoires, comme les autres.

**À fournir plus tard :** vrais logos et captures d'écran ; lien d'accès de Booking Land quand le parcours est complet (renseigner `url` dans `utils/products.ts`) ; modules réels de HIVE.

---

# Passe 6 — Section finale avant le pied de page (22 décembre 2026)

Vérifié : 22 tests réussis, compilation réussie, rendu contrôlé sur ordinateur et mobile.

| Point | Avant | Après |
|---|---|---|
| Bandeau « Parlons-en » | Répété 8 fois, défilement continu | **Supprimé** (plus de répétition dans la page ni pour les lecteurs d'écran) |
| Fond | Corail plein, hauteur d'écran | **Violet profond**, comme prévu au cahier de conception, lueurs discrètes, papillon en filigrane fixe |
| Contenu | Le même texte sur 9 pages | **Un texte adapté à chaque page** (accueil, expertises, Products, Studio, Systems, chaque produit) |
| Conversion | 2 boutons identiques partout | **3 chemins** selon le niveau de décision : présenter un projet · recevoir un devis · réserver 30 minutes. Le plus adapté à la page est « Conseillé » |
| Pré-remplissage | Aucun | Studio ouvre le devis « application », Systems le besoin « automatisation » |
| Confiance | Aucune | Sans engagement · Sans jargon · Informations confidentielles |
| Secours | Aucun | Lien WhatsApp |
| Animations | Défilement permanent + anneaux animés | Apparition à l'entrée dans l'écran seulement |

Pages concernées : accueil, `/expertises`, `/expertises/products|studio|systems`, les 5 fiches produit.
Textes à modifier : `app/utils/ctaCopy.ts`. Composant : `app/components/sections/FinalCta.vue`.
À vérifier par vous : « Sans engagement » est une promesse commerciale. Retirez-la dans `ctaLabels` si elle ne vous convient pas.

---

# Passe 7 — Versions FR/EN indexables avec hreflang (23 décembre 2026)

Vérifié : 26 tests réussis, compilation réussie, navigation testée dans un navigateur (français et anglais), aucune erreur JavaScript.

| Point | Avant | Après |
|---|---|---|
| Langue | Cookie : FR et EN avaient la **même adresse**, Google ne voyait que le français | **Adresses distinctes** : français inchangé (`/produits`), anglais sous `/en` (`/en/produits`) |
| Pages | 16 | **32** (16 en français + 16 en anglais), sans dupliquer de fichier |
| hreflang | Impossible | Sur chaque page : `fr`, `en` et `x-default` (français), réciproques |
| Canonique | Adresse affichée | Adresse de la page **dans sa propre langue** |
| Plan du site | 16 adresses | **32 adresses**, avec les liens alternatifs `xhtml:link` |
| Sélecteur FR / EN | 2 boutons | **2 liens `<a href>`** vers la même page dans l'autre langue (requête conservée) |
| Liens du menu, du pied de page et du site | `NuxtLink` | **`AppLink`** : vrai `<a href>` qui reste dans la langue de la page |
| Menu Expertises | Sous-liens absents du HTML (affichés au survol) | **Toujours dans le HTML** (Products, Studio, Systems) |
| Cookie de langue | `monarq-locale` | **Supprimé** (la langue vient de l'adresse). Textes cookies et confidentialité mis à jour |
| Données structurées | Adresses sans langue | URL, fil d'Ariane et site dans la langue de la page |
| Page d'erreur | Retour vers `/` | Retour vers l'accueil **de la langue courante** |

**Ce qui n'a pas changé :** les adresses françaises existantes, la redirection 301 de `/demander-un-devis` (aussi en `/en/...`).

**À prévoir plus tard (noté, non fait) :**
- Le menu mobile ne s'écrit dans la page qu'à l'ouverture. Le menu du bureau, lui, est dans le HTML : Google voit les mêmes liens.
- Les adresses anglaises gardent les mots français (`/en/produits`). On peut les traduire (`/en/products`) : l'audit le recommande (T-55).
- Les textes anglais n'ont pas encore été simplifiés comme les français (passes 4 à 6) : titres de `/en/services`, du formulaire, etc. À traiter avant de promouvoir la version anglaise.
- À la mise en place du vrai domaine : définir `NUXT_PUBLIC_SITE_URL`, sans quoi hreflang, canoniques et plan du site restent vides (comme aujourd'hui en local).

---

# Passe 8 — Corrections de l'audit qualité et anti-robot Turnstile (24 décembre 2026)

Vérifié : 38 tests réussis, compilation réussie, API testée en conditions réelles (6 cas), bandeau testé dans un navigateur.
Coût : 0 FCFA (Cloudflare Turnstile et Gmail sont gratuits).

| Point de l'audit | Avant | Après |
|---|---|---|
| 3. Formulaires = relais de spam | Accusé de réception envoyé à n'importe quelle adresse saisie | **Cloudflare Turnstile** (invisible pour la plupart des visiteurs). Accusé de réception **uniquement si le contrôle est validé**. Cloudflare injoignable = demande refusée, pas contournée |
| 4. Dates impossibles | `2026-99-99` à `99:59` acceptés | Créneau **réel, futur, dans l'année**, calculé à l'heure du Cameroun, côté serveur et dans le formulaire |
| 5. Bandeau de l'accueil | Défilement sans pause, annoncé aux lecteurs d'écran toutes les 7,6 s | **Bouton pause**, arrêt au survol et au clavier, plus d'annonce vocale répétée |
| 6. README | Décrivait une API Django inexistante | Réécrit : vraies variables, mise en route de Turnstile |
| 7. Règles de sécurité non testées | Logique dans le gestionnaire | Extraite dans `server/utils/security.ts` : **12 nouveaux tests** (origine, pot de miel, Turnstile, créneau) |
| 8. Code mort | 4 fichiers + 1 export | **Supprimés** (≈ 209 lignes) |

Nouveau dans le code : `TurnstileWidget.vue`, `useCaptcha.ts`, `server/utils/security.ts`, `app/utils/time.ts`.
Confidentialité : Cloudflare (Turnstile) ajouté à la liste des prestataires, en français et en anglais.

**Comportement important :** tant que Turnstile n'est pas configuré, les demandes sont reçues **sans accusé de réception** au visiteur. C'est voulu (anti-relais).

**À faire par vous :** créer le widget Turnstile (voir README), renseigner les deux clés sur Vercel, puis corriger `NUXT_PUBLIC_SITE_URL` (point 1 de l'audit, sans « www »).
