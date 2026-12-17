# MONARQ — Refonte frontend

## Modifications

- Refonte de la navigation desktop et mobile : lien Expertises fonctionnel, menu déroulant accessible, navigation mobile complète et fermeture sur changement de route / Échap.
- Thème clair/sombre isolé à la navbar. Le reste du site conserve ses couleurs et ses contrastes.
- Réduction de l’échelle typographique globale et des tailles historiques les plus visibles.
- Refonte de la page Expertises : présentation des trois domaines, positionnement, périmètres, résultats attendus, méthode et appels à l’action.
- Refonte des pages Products, Studio et Systems avec une narration, un périmètre de compétences et un déroulé de collaboration plus complets.
- Ajout d’une page Services dédiée, accessible depuis la navigation.
- Storytelling renforcé autour du chemin besoin → clarification → construction → évolution.
- SEO : descriptions par page, Open Graph, Twitter large card, données structurées Organization, canonical conditionnel et sitemap XML mis en cache.
- Accessibilité : focus visible, liens de navigation explicites, libellés de boutons, menu mobile contrôlable au clavier et prise en compte de prefers-reduced-motion.
- Intégration du papillon SVG fourni dans la navigation et le pied de page.

## Animations

Le projet est construit avec Nuxt 4 et Vue 3. Framer Motion (`framer-motion`) est une bibliothèque React et ne peut pas être utilisée directement dans les composants Vue. Les animations de cette version utilisent les transitions natives de Vue et l’API Web Animations du navigateur (IntersectionObserver + `Element.animate`), sans dépendance additionnelle, avec prise en compte de `prefers-reduced-motion`.

Si l’intégration de la bibliothèque Motion pour Vue (`motion-v`) est exigée, elle devra être ajoutée après rétablissement de l’accès au registre npm. L’installation a expiré dans l’environnement de préparation ; aucune dépendance incomplète n’a été ajoutée au lockfile.

## Configuration SEO

Renseigner `NUXT_PUBLIC_SITE_URL` avec l’URL publique réelle dans l’environnement de déploiement. Tant que cette valeur est vide, le frontend n’émet pas de canonical absolue ni de domaine inventé dans le sitemap.

## Vérification

Les fichiers ont été relus et les routes internes vérifiées statiquement. Les tests Vitest et le build Nuxt n’ont pas pu être exécutés dans l’environnement de préparation, car les dépendances npm ne sont pas installées et l’accès au registre npm a expiré.

Après extraction :

```bash
npm ci
npm run test
npm run build
```

Aucun code Django, endpoint métier ou fonctionnalité backend n’a été ajouté ou modifié.

## Évolution cinématique — landing page
- Le papillon MONARQ est présenté comme un emblème volumétrique en CSS 3D : profondeur, inclinaison, orbites, ombres portées et éclairages violet/corail.
- Les animations restent CSS natives et respectent `prefers-reduced-motion`.
- Le thème clair/sombre est maintenant global (`data-theme`) et mémorisé dans le cookie `monarq-theme`.
- La base multilingue FR/EN est centralisée dans `app/composables/useSitePreferences.ts`. Le sélecteur de langue et les libellés de navigation/landing page sont actifs. Les traductions éditoriales des pages secondaires devront être ajoutées progressivement à ce dictionnaire avant activation complète de ces pages en anglais.
