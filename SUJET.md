# TP : To-Do List avec le DOM (HTML + CSS + JavaScript pur)

**Objectif :** réaliser une to-do list fonctionnelle en écrivant le JavaScript toi-même. Le HTML et le CSS sont fournis. Aucun framework, aucune librairie.

**Consignes générales :** le code (noms de variables, fonctions, commentaires) est écrit **en anglais**. Le texte affiché à l'utilisateur reste en français. La notation est détaillée dans [`BAREME.md`](BAREME.md).

## Notions travaillées
`getElementById` · `createElement` · `append` / `appendChild` · `textContent` · `classList` · `remove()` · `closest()` · `querySelectorAll` · événement `submit` · `preventDefault` · délégation d'événements · `localStorage` · `JSON.stringify` / `JSON.parse` · Git · Markdown

---

## Partie 0 : Mise en place Git

Tu vas travailler dans **ton propre dépôt GitHub**, mais en partant des fichiers du TP. Pour cela, on remplace le dossier `.git` du TP par celui de ton dépôt.

1. **Crée ton dépôt sur GitHub** : *New repository*, nom `todo-dom-lab`, visibilité *Public*, et **coche « Add a README file »**. (Cette case est indispensable : elle crée un premier commit.)
2. **Clone ton dépôt**, puis **clone le TP** à côté :
   ```bash
   git clone https://github.com/<TON-PSEUDO>/todo-dom-lab.git
   git clone <URL-DU-TP> todo-dom-lab-sujet
   ```
3. **Change les `.git` à la main** : supprime le `.git` du TP et remplace-le par celui de ton dépôt.
   ```bash
   # macOS / Linux
   rm -rf todo-dom-lab-sujet/.git
   cp -r todo-dom-lab/.git todo-dom-lab-sujet/.git
   ```
   ```powershell
   # Windows (PowerShell)
   Remove-Item -Recurse -Force todo-dom-lab-sujet\.git
   Copy-Item -Recurse todo-dom-lab\.git todo-dom-lab-sujet\.git
   ```
   > Le dossier `.git` est caché : sur l'explorateur de fichiers, active « Afficher les éléments cachés ».
4. **Travaille dans `todo-dom-lab-sujet`** (tu peux supprimer l'ancien dossier `todo-dom-lab` ensuite). Vérifie :
   ```bash
   cd todo-dom-lab-sujet
   git remote -v     # doit afficher l'URL de TON dépôt
   git status        # README.md modifié + nouveaux fichiers
   ```
5. **Commit et push** régulièrement, sans option spéciale :
   ```bash
   git add .
   git commit -m "feat: select elements and build createTodoItem"
   git push
   ```
   Comme ton `.git` vient de ton dépôt, l'historique est le même que sur GitHub : un simple `git push` suffit (jamais de `--force`).

Fais **au moins 5 commits** avec des messages clairs (un par étape environ).

---

## Partie 1 : Le JavaScript (`script.js`)

Ouvre `index.html` dans ton navigateur (ou utilise *Live Server* de VS Code). Modifie **uniquement** `script.js`.

| # | Travail à faire | C'est réussi quand… |
|---|-----------------|---------------------|
| 1 | Sélectionner les 6 éléments avec `getElementById` | `console.log` affiche des éléments, pas `null` |
| 2 | Écrire `createTodoItem(text, completed)` | retourne un `<li>` avec checkbox, texte et bouton ✕ |
| 3 | Écrire `showError` / `hideError` | un champ vide affiche un message rouge ; un champ valide le cache |
| 4 | Gérer le `submit` du formulaire | Entrée ou « Ajouter » crée une tâche, sans rechargement, input vidé et refocalisé |
| 5 | Écouteur délégué sur la liste | ✕ supprime la tâche ; la checkbox la barre |
| 6 | `updateCounter()` | « 2 tâches restantes » / « 1 tâche restante », toujours à jour |
| 7 | Supprimer les terminées | toutes les tâches cochées disparaissent |
| 8 | `saveTodos()` / `loadTodos()` | après F5, les tâches **et leur état coché** sont toujours là |
| 9 | Bonus | modification au double-clic, filtres, tout cocher |

## Partie 2 : Le `README.md`

Complète le fichier `README.md` fourni (il remplace celui de ton dépôt) : titre, description, lien de la démo, fonctionnalités, lancement en local, ce que tu as appris, auteur. Supprime les commentaires `<!-- ... -->` une fois remplis. Vérifie le rendu directement sur la page GitHub de ton dépôt.

## Partie 3 : Déploiement sur Vercel

1. Sur [vercel.com](https://vercel.com), connecte ton compte GitHub.
2. **Add New → Project**, importe ton dépôt.
3. Laisse les réglages par défaut (*Framework Preset : Other*, pas de commande de build) puis **Deploy**.
4. Colle l'URL obtenue dans ton `README.md`, puis `add`, `commit`, `push` : le site se redéploie automatiquement.

## Checklist avant le rendu
- [ ] Un champ vide ou composé d'espaces est refusé
- [ ] La page ne se recharge jamais à l'ajout d'une tâche
- [ ] Le compteur est toujours juste (ajout, coche, décoche, suppression, nettoyage)
- [ ] Les tâches sont conservées après un rechargement de la page
- [ ] Aucun `innerHTML` avec du texte saisi par l'utilisateur
- [ ] Aucune erreur dans la console
- [ ] Code et commentaires en anglais
- [ ] README complet avec le lien Vercel qui fonctionne
- [ ] Au moins 5 commits, tout est poussé sur GitHub

**À rendre :** l'URL de ton dépôt GitHub et l'URL Vercel.

## Questions bonus
1. Pourquoi `li.innerHTML = texteUtilisateur` est-il dangereux ? Teste avec `<img src=x onerror=alert(1)>` en `innerHTML`, puis en `textContent`.
2. Pourquoi mettre un seul écouteur sur le `<ul>` plutôt qu'un par `<li>` ? Que se passe-t-il pour les tâches ajoutées plus tard ?
3. Quelle différence entre `querySelector` et `getElementById` ? Entre `remove()` et `removeChild()` ?
4. Que se passe-t-il si `localStorage` contient du JSON invalide ? Comment protéger ton code ?
