# Maison Nova — Boutique Angular pédagogique

**Mini boutique e-commerce 100 % front-end**, indépendante du TP `TaskFlow`, intégrée comme sous-dossier du même dépôt GitHub.

## Lancer l'application (Windows PowerShell)

Depuis `taskflow/boutique-angular` :

```powershell
npm.cmd ci
npx.cmd ng build
npx.cmd ng serve --port 4201
```

Ouvrir http://localhost:4201/ . Pour utiliser le port 4200, lancer `npm.cmd start` si ce port est libre.

Chaque application possède son propre `package.json`, son propre `angular.json`, et doit être démarrée depuis son propre dossier.

## Fonctionnalités

- Catalogue stylisé et responsive avec 8 produits (illustrations SVG incluses localement).
- Recherche par nom, filtre par catégorie et compteur calculés avec Signals et `computed()`.
- `ProduitCard` enfant recevant `input.required<Produit>()` et émettant `output<Produit>()`.
- `PanierService` partagé via `inject()` : ajouter, augmenter, diminuer, supprimer par `id`, vider.
- Total et nombre d'articles calculés avec `computed()`.
- Routes `/produits`, `/produits/:id`, `/panier` et chargement différé avec `loadComponent`.
- `withComponentInputBinding()` pour récupérer le paramètre `:id`.
- Composant `Encart` démontrant `ng-content`.
- `CurrencyPipe`, `@if`, `@for` et bindings.

## Limite du cours

Les fonctionnalités sont basées sur les diapositives **1 à 22** du cours `Angular (2).pdf` : composants, templates, Signals, input/output, ngModel, ng-content, services/injection et router/lazy loading/paramètres.

Aucune API REST, persistance, système d'authentification, paiement, formulaire réactif ou backend. Le panier est conservé **en mémoire** pendant l'utilisation : recharger la page le remet à zéro.

## Dossier Git

Le dossier `boutique-angular` est un projet Angular **indépendant**. Il n'a pas de `.git` imbriqué : le seul dépôt Git reste le dossier parent `taskflow`.

Pour ajouter ce projet au dépôt original sans écraser TaskFlow : copier uniquement `boutique-angular` à la racine de ton clone local `taskflow`, puis :

```powershell
git add boutique-angular
git status
git commit -m "Projet Angular - Boutique e-commerce et panier jusqu'a la page 22"
git push origin main
```
