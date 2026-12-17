# Organisation du dépôt : TaskFlow + Maison Nova

Ce dépôt comprend **deux projets Angular complètement indépendants** :

- `src/` et `angular.json` à la racine : TP Angular **TaskFlow** inchangé.
- `boutique-angular/` : boutique e-commerce **Maison Nova**, basée sur le cours jusqu'à la diapositive 22.

## Démarrer TaskFlow

Depuis le dossier racine : `npm.cmd ci`, puis `npm.cmd start` (port 4200).

## Démarrer Maison Nova

Depuis `boutique-angular/` : `npm.cmd ci`, puis `npx.cmd ng serve --port 4201` (port 4201).

Ouvrir `http://localhost:4201/` dans un navigateur.

Le panier est un exemple pédagogique : aucune sauvegarde permanente et aucun paiement.
