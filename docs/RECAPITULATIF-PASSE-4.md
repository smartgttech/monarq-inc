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
