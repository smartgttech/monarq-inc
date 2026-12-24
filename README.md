# MONARQ — site web (frontend)

Nuxt 4 · Vue 3 · TypeScript · Tailwind CSS 4. Site bilingue : français (adresses sans préfixe) et anglais (`/en/...`).

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # tests (validation, sécurité, SEO, langues)
npm run build    # construction de production
```

## Comment les formulaires fonctionnent

Les formulaires (contact, projet/devis, consultation) envoient `POST /api/leads`. Le serveur valide la demande,
vérifie l'anti-robot (Cloudflare Turnstile, gratuit), puis envoie un e-mail à MONARQ (SMTP, via nodemailer).
Aucun autre service n'est nécessaire. Sans identifiants SMTP : en développement le message est seulement affiché
dans le terminal ; en production l'API répond 503 et le formulaire affiche l'adresse e-mail directe.

## Variables d'environnement (Vercel → Settings → Environment Variables)

| Variable | Rôle | Obligatoire |
|---|---|---|
| `NUXT_PUBLIC_SITE_URL` | Adresse publique **exacte**, sans « www » sur vercel.app (ex. `https://monarq-inc.vercel.app`). Sert aux canoniques, hreflang et au plan du site | Oui |
| `NUXT_SMTP_USER` | Adresse Gmail qui envoie les e-mails | Oui |
| `NUXT_SMTP_PASS` | Mot de passe d'application Google (pas le mot de passe du compte) | Oui |
| `NUXT_MAIL_TO` | Adresse qui reçoit les demandes | Non (défaut : voir `nuxt.config.ts`) |
| `NUXT_MAIL_FROM` | Expéditeur affiché (ex. `MONARQ <contact@...>`) | Non |
| `NUXT_SEND_CONFIRMATION` | `false` coupe l'accusé de réception au visiteur | Non |
| `NUXT_TURNSTILE_SECRET` | Clé **secrète** Cloudflare Turnstile | Recommandé |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | Clé **publique** Cloudflare Turnstile | Recommandé |
| `NUXT_PUBLIC_GSC_VERIFICATION` | Code de vérification Google Search Console | Non |

### Activer l'anti-robot Turnstile (gratuit)
1. Compte gratuit sur <https://dash.cloudflare.com> → **Turnstile** → *Add widget* (mode « Managed »).
2. Ajouter le nom de domaine du site (`monarq-inc.vercel.app`, puis le futur domaine).
3. Copier la clé de site dans `NUXT_PUBLIC_TURNSTILE_SITE_KEY` et la clé secrète dans `NUXT_TURNSTILE_SECRET`, puis redéployer.

Tant que Turnstile n'est pas configuré, les demandes arrivent **sans** accusé de réception au visiteur
(sinon le formulaire pourrait servir à envoyer du spam à n'importe quelle adresse).

## Langues

La langue vient de l'adresse. Les textes sont dans les composants et dans `app/utils/*Copy.ts`.
Chaque page a ses balises `hreflang` ; le plan du site (`/sitemap.xml`) liste les deux versions.

## Structure utile

- `app/components/sections/FinalCta.vue` + `app/utils/ctaCopy.ts` : section finale avant le pied de page
- `app/utils/products.ts` + `productCopy.ts` : produits et leurs textes
- `app/utils/seo.ts` : titres et descriptions (longueurs vérifiées par `tests/seo.test.ts`)
- `server/api/leads.post.ts` + `server/utils/` : formulaires, sécurité, e-mails
- `docs/` : journal des évolutions
