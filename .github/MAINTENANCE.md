# Maintenance du portfolio CSSM

[Retour au catalogue](../README.md) · [Ouvrir le site](https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/)

## Où intervenir

- [index.html](../index.html) redirige la racine du dépôt vers `./cssm/`. Les liens déjà diffusés sous `/cssm/` restent valables.
- [cssm/assets/](../cssm/assets/) contient le code livré au navigateur, les styles et les polices. Après une reconstruction, vérifier les versions des ressources dans les pages HTML et conserver les métadonnées de partage propres à chaque fiche.
- [cssm/projets/](../cssm/projets/) contient un dossier par fiche. Garder le même identifiant dans [cssm/pieces-projets/](../cssm/pieces-projets/) pour que les liens vers les documents fonctionnent.
- [La maquette initiale](../_archive/initial-template/) conserve les quatre fichiers d’origine. Ses instructions sont historiques. Le site actif utilise les ressources de `cssm/assets/`.

## Ajouter une pièce

Les fichiers de ce dépôt sont publics. Vérifier les données personnelles, les métadonnées et les droits de diffusion avant de publier.

1. Depuis sa propre fiche projet, le propriétaire ouvre le mode de gestion et autorise son onglet avec le [workflow de vérification](workflows/check-owner-access.yml).
2. Il choisit l’étape du dossier puis le type de pièce. Les commandes ouvrent le dossier correspondant sur GitHub.
3. Après publication sur `main`, attendre la fin du déploiement Pages et utiliser **Actualiser** dans la fiche.

Un plan de l’étau se range par exemple dans [etau-mecanique/cao/documents/](../cssm/pieces-projets/etau-mecanique/cao/documents/). Les photos de la même étape vont dans [cao/images/](../cssm/pieces-projets/etau-mecanique/cao/images/).

| Étape | Dossier |
| --- | --- |
| Cahier des charges | `cahier-des-charges` |
| Conception assistée par ordinateur | `cao` |
| Calcul analytique | `calcul-analytique` |
| Simulation numérique | `simulation` |
| Vérification et validation | `verification-validation` |
| Optimisation de la conception | `optimisation` |
| Résultats et discussion | `resultats` |
| Livrables techniques | `livrables` |

Les fichiers `.gitkeep` conservent les dossiers vides. Chaque `index.json` est un modèle Liquid que GitHub Pages transforme en liste de pièces. Conserver le traitement Jekyll et placer la documentation en dehors des répertoires de pièces.

## Vérifier la publication

Depuis la racine du dépôt, avec Node.js et Git, vérifier les liens du catalogue, les aperçus et les dossiers de dépôt.

```sh
node _tests/test-catalog.cjs
```

Les tests suivants utilisent aussi Playwright et Chromium ou Chrome. La variable `CHROME_PATH` permet de préciser le chemin du navigateur.

```sh
node _tests/test-navigation.cjs
node _tests/test-upload-visibility.cjs
node _tests/test-portfolio-privacy.cjs .
```

Le contrôle de confidentialité signale les adresses d’auteur déjà présentes dans l’historique et les pièces nouvelles ou modifiées à examiner. Pour ajouter une pièce à la liste des fichiers vérifiés, examiner d’abord son contenu puis relever son identifiant avec `git hash-object`.

Après le déploiement, ouvrir la racine du site dans une fenêtre privée. Vérifier la redirection, l’affichage des schémas et l’absence des commandes de dépôt pour les visiteurs.
