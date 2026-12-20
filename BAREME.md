# Barème : TP To-Do List (DOM)

**Total : 20 points** (+ jusqu'à 2 points de bonus, note plafonnée à 20).

## 1. Fonctionnalités JavaScript : 14 points

| Critère | Points | Attendu |
|---|---:|---|
| **Étape 1** : sélection des éléments | 1 | Les 6 éléments sont récupérés avec `getElementById` |
| **Étape 2** : `createTodoItem` | 2 | `<li>` correct (checkbox, `span.todo-text`, bouton ✕) ; `completed` gère la classe **et** la case cochée ; texte inséré avec `textContent` |
| **Étape 3** : validation | 1,5 | Message d'erreur affiché/caché (`hidden`), classe `invalid` ajoutée/retirée |
| **Étape 4** : formulaire | 2 | `preventDefault`, `trim`, refus du champ vide, ajout dans la liste, input vidé et refocalisé |
| **Étape 5** : délégation d'événements | 2,5 | **Un seul** écouteur sur la liste ; suppression avec `closest("li").remove()` ; coche avec `classList.toggle` ; marche sur les tâches ajoutées après coup |
| **Étape 6** : compteur | 1,5 | Compte juste dans tous les cas ; singulier/pluriel correct |
| **Étape 7** : supprimer les terminées | 1 | Toutes les tâches `.completed` sont supprimées, compteur et stockage mis à jour |
| **Étape 8** : `localStorage` | 2,5 | Sauvegarde après **chaque** action ; chargement au démarrage ; état coché conservé (1,5) ; `try/catch` autour de `JSON.parse` (1) |

## 2. Qualité du code : 2 points

| Critère | Points |
|---|---:|
| Code et commentaires en anglais, noms de variables/fonctions clairs | 0,5 |
| Pas de `innerHTML` avec du texte utilisateur, `const`/`let` (pas de `var`) | 0,5 |
| Aucune erreur dans la console, pas de code mort ni de `console.log` oubliés | 0,5 |
| Code lisible et indenté, fonctions courtes à responsabilité unique | 0,5 |

## 3. `README.md` : 2 points

| Critère | Points |
|---|---:|
| Toutes les sections sont complétées (aucun commentaire `<!-- -->` ni placeholder restant) | 1 |
| Markdown correct (titres, liste, lien cliquable), lien de démo qui fonctionne, texte « Ce que j'ai appris » personnel et sincère | 1 |

## 4. Git et déploiement : 2 points

| Critère | Points |
|---|---:|
| Historique propre : au moins 5 commits avec des messages clairs, le dépôt part bien du commit initial du README GitHub (pas de dépôt recréé de zéro) | 1 |
| Site déployé sur Vercel, accessible et identique au code du dépôt | 1 |

## Bonus : jusqu'à 2 points
| Fonctionnalité (étape 9) | Points |
|---|---:|
| Modification au double-clic (avec sauvegarde) | 1 |
| Filtres Toutes / Actives / Terminées | 0,5 |
| Tout cocher / tout décocher | 0,5 |

## Pénalités
| Situation | Pénalité |
|---|---:|
| Modification de `index.html` ou `style.css` sans justification | −1 |
| Utilisation d'une librairie ou d'un framework | −3 |
| Code copié sans le comprendre (non capable de l'expliquer à l'oral) | jusqu'à −5 |
| Rendu en retard | −1 par jour |
| Aucun lien Vercel ou dépôt privé inaccessible | −2 |

## Grille de correction (à remplir)

| Étudiant | JS /14 | Code /2 | README /2 | Git/Vercel /2 | Bonus | Pénalités | **Total /20** |
|---|---:|---:|---:|---:|---:|---:|---:|
| | | | | | | | |
