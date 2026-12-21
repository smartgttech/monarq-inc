# MONARQ — Récapitulatif de la passe 3 (backend e-mails + SEO)

Validation : `nuxt build` OK · 11 tests unitaires OK · test de bout en bout contre un serveur SMTP local · 40 combinaisons page/langue contrôlées.

## 1. Backend e-mails

**Architecture** : routes serveur Nuxt (Nitro) dans le même projet, déployées sur Vercel. Aucune base de données : l'e-mail est le seul stockage. Django viendra plus tard : le seul point à remplacer est `server/utils/delivery.ts`.

| Fichier | Rôle |
| --- | --- |
| `server/api/leads.post.ts` | Route `POST /api/leads` : pot de miel → contrôle d'origine → limite de débit → validation → livraison |
| `server/utils/leads.ts` | Validation et normalisation (contact, projet, devis, consultation), anti-injection d'en-têtes, limiteur de débit |
| `server/utils/mail.ts` | Envoi SMTP (nodemailer) : message à MONARQ + accusé de réception au visiteur dans sa langue |
| `server/utils/delivery.ts` | Couche de livraison remplaçable (e-mail aujourd'hui, API Django demain) |
| `tests/leads.test.ts` | 9 tests : validation, injection, limiteur, échappement HTML, langue de l'accusé |
| `nuxt.config.ts`, `.env.example`, `package.json`, `package-lock.json` | Configuration, variables, dépendance `nodemailer` |

**Ce que reçoit MONARQ** : un e-mail par demande, objet `[MONARQ] Demande de devis — Nom`, champs en français, `Reply-To` = le visiteur (vous répondez directement). **Le visiteur reçoit** un accusé de réception FR ou EN.

**Mise en route (Vercel → Settings → Environment Variables), puis redéployer :**
1. Compte Google d'envoi : activer la validation en deux étapes, puis créer un **mot de passe d'application** (compte Google → Sécurité → Mots de passe d'application).
2. `NUXT_SMTP_USER` = adresse Gmail d'envoi ; `NUXT_SMTP_PASS` = le mot de passe d'application (16 caractères, **pas** le mot de passe du compte).
3. Facultatif : `NUXT_MAIL_TO` (défaut `hosjosplatform@gmail.com`), `NUXT_MAIL_FROM`, `NUXT_SEND_CONFIRMATION=false` pour couper l'accusé.
4. Tester : envoyer un formulaire depuis le site en production, vérifier la réception et l'accusé.

**Protections** : champ piège anti-robots, rejet des requêtes d'une autre origine, 5 demandes / 10 min / IP, textes bornés, retours à la ligne retirés des champs d'en-tête, HTML des e-mails échappé, aucun secret dans le code.

**Limites** :
- Sans base de données, si l'envoi échoue la demande n'est conservée nulle part (journaux Vercel sans données personnelles). Le visiteur est averti et invité à écrire à l'adresse directe.
- Le limiteur de débit est propre à chaque instance serverless : protection de base, pas absolue.
- Gmail limite l'envoi (environ 500 destinataires par jour) et affiche l'adresse Gmail comme expéditeur. Prévoir un service d'envoi (Resend, Brevo…) une fois le domaine acheté : seul `server/utils/mail.ts` changera.
- L'accusé de réception part vers l'adresse saisie par le visiteur : un tiers peut donc en faire envoyer un à une adresse qui n'est pas la sienne (limité par le débit et le contenu neutre). Désactivable.
- Le dev local sans identifiants SMTP journalise l'e-mail sans l'envoyer.
- **Non testé : l'envoi réel via Gmail** (pas d'identifiants). Testé contre un serveur SMTP local de substitution.

## 2. SEO (voir `AUDIT-SEO.md` pour l'analyse complète)

- `app/utils/seo.ts` : titres, descriptions et noms de fil d'Ariane ciblés, 20 pages × FR/EN.
- `app/composables/usePageSeo.ts`, `useSchema.ts` : balises par page + données structurées.
- Données structurées : BreadcrumbList (toutes pages), FAQPage, Service (Products/Studio/Systems), SoftwareApplication (produits), ContactPage, AboutPage, Organization enrichie (`areaServed`, `knowsAbout`).
- `nuxt.config.ts` : URL publique de repli (Vercel) → canonical et sitemap toujours renseignés ; `NUXT_PUBLIC_GSC_VERIFICATION` pour Search Console.
- Textes d'accroche des pages Products/Studio/Systems reformulés avec les expressions ciblées.

## 3. À faire de votre côté
1. Renseigner les variables Vercel ci-dessus et tester un envoi réel.
2. Vérifier la présence des actifs `public/` (`og-image.png`, favicons, `site.webmanifest`, logo).
3. Search Console + Bing Webmaster (voir `AUDIT-SEO.md`, section 3.7).
4. Décider : version anglaise indexable (`/en`), achat du domaine, mot-clé dans le hero, « Douala » dans les textes.
