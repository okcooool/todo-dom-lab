// ============================================================
//  TP DOM – To-Do List
//  Modifie UNIQUEMENT ce fichier. index.html et style.css sont fournis.
//  Fais les étapes dans l'ordre et teste dans le navigateur après chacune.
//  Garde la console (F12) ouverte !
//
//  Légende :  FOURNI = donné, lis-le et comprends-le
//             TODO   = à toi de jouer
// ============================================================

const STORAGE_KEY = "todos";


// ---------- Étape 1 : Sélectionner les éléments (FOURNI – exemple) ----------
// getElementById retourne l'élément qui a cet id, ou null s'il n'existe pas.
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const errorMessage = document.getElementById("error-message");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear-completed");
// Vérification rapide : décommente pour t'assurer qu'aucun n'est null.
// console.log(form, input, errorMessage, list, counter, clearBtn);


// ---------- Étape 2 : Fonctions de validation (FOURNI – exemple) ----------
// Elles montrent comment modifier un texte, l'attribut `hidden` et une classe CSS.
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  input.classList.add("invalid");
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  input.classList.remove("invalid");
}


// ---------- Étape 3 : Construire une tâche (À MOITIÉ FAIT) ----------
// createTodoItem retourne un <li> avec cette structure :
//
//   <li class="completed">            <- classe seulement si `completed` est vrai
//     <input type="checkbox" />       <- cochée seulement si `completed` est vrai
//     <span class="todo-text">texte</span>
//     <button class="delete-btn" type="button">✕</button>
//   </li>
//
// N'utilise PAS innerHTML avec le texte de l'utilisateur (voir question bonus 1 dans SUJET.md).
function createTodoItem(text, completed = false) {
  const li = document.createElement("li");
  // TODO : si `completed` est vrai, ajoute la classe "completed" au li (classList.add)
  if (completed) {
    li.classList.add("completed");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  // TODO : règle checkbox.checked pour qu'elle corresponde à `completed`
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.className = "todo-text";
  // TODO : mets `text` dans le span (utilise textContent, pas innerHTML)
  span.textContent = text;

  // TODO : crée le <button> de suppression :
  //   - className "delete-btn"
  //   - type "button"
  //   - textContent "✕"
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.type = "button";
  deleteBtn.textContent = "✕";

  // TODO : ajoute la checkbox, le span et le bouton au li (li.append(...))
  li.append(checkbox, span, deleteBtn);

  return li;
}


// ---------- Étape 4 : Gérer la soumission du formulaire (structure fournie) ----------
form.addEventListener("submit", (event) => {
  // TODO : appelle event.preventDefault() pour éviter le rechargement de la page
  event.preventDefault();

  // TODO : lis input.value et nettoie-le avec trim()
  const text = input.value.trim();

  // TODO : si le texte est vide -> showError("Veuillez saisir une tâche.") puis return
  if (text === "") {
    showError("Veuillez saisir une tâche.");
    return;
  }
  // TODO : sinon :
  //   1. hideError()
  //   2. crée la tâche avec createTodoItem(...) et ajoute-la à `list` (appendChild)
  //   3. vide l'input (input.value = "") et redonne-lui le focus (input.focus())
  //   4. updateCounter() et saveTodos()
  hideError();

  list.appendChild(createTodoItem(text));

  input.value = "";
  input.focus();

  updateCounter();
  saveTodos();
});


// ---------- Étape 5 : Terminer / supprimer une tâche (structure fournie) ----------
// Délégation d'événements : UN SEUL écouteur sur la liste au lieu d'un par <li>.
// event.target est l'élément sur lequel on a réellement cliqué.

list.addEventListener("click", (event) => {
  // TODO : si event.target a la classe "delete-btn" (classList.contains) :
  //   1. supprime son <li> parent  ->  event.target.closest("li").remove()
  //   2. updateCounter() et saveTodos()
  
    if (event.target.classList.contains("delete-btn")) {
      event.target.closest("li").remove();
      updateCounter();
      saveTodos();
    }
});

list.addEventListener("change", (event) => {
  // TODO : si event.target est une checkbox (event.target.type === "checkbox") :
  //   1. bascule la classe "completed" sur son <li> :
  //        event.target.closest("li").classList.toggle("completed", event.target.checked)
  //   2. updateCounter() et saveTodos()

  if (event.target.type === "checkbox") {
    event.target.closest("li").classList.toggle(
      "completed",
      event.target.checked
    );
    updateCounter();
    saveTodos();
  }
});


// ---------- Étape 6 : Le compteur (À MOITIÉ FAIT) ----------
// Doit afficher par exemple "3 tâches restantes", "1 tâche restante", "0 tâche restante".
function updateCounter() {
  // Nombre de tâches NON terminées :
  const remaining = list.querySelectorAll("li:not(.completed)").length;

  // TODO : écris le texte dans `counter` (textContent).
  //        Utilise "tâche restante" quand remaining vaut 0 ou 1, "tâches restantes" sinon.
  if (remaining <= 1) {
    counter.textContent = remaining + " tâche restante";
  } else {
    counter.textContent = remaining + " tâches restantes";
  }
}


// ---------- Étape 7 : Supprimer les tâches terminées (structure fournie) ----------
clearBtn.addEventListener("click", () => {
  // TODO : sélectionne tous les li.completed (querySelectorAll) et supprime-les un par un
  //        (forEach + remove())

  // TODO : updateCounter() et saveTodos()
  list.querySelectorAll("li.completed").forEach((li) => {
    li.remove();
  });

  updateCounter();
  saveTodos();
});


// ---------- Étape 8 : localStorage (OBLIGATOIRE) ----------
// localStorage ne stocke que du texte, donc on convertit avec JSON :
//   JSON.stringify(tableau)  ->  texte      (pour sauvegarder)
//   JSON.parse(texte)        ->  tableau    (pour charger)
// Vérifie le résultat dans DevTools > Application > Local Storage.

function saveTodos() {
  // Construis un tableau du type : [{ text: "Acheter du lait", completed: false }, ...]
  const todos = [];

  // TODO : parcours list.querySelectorAll("li") et, pour chaque <li>, ajoute un objet (push) :
  //   text      -> le texte de son élément ".todo-text"
  //   completed -> le <li> a-t-il la classe "completed" ?
  list.querySelectorAll("li").forEach((li) => {
    todos.push({
      text: li.querySelector(".todo-text").textContent,
      completed: li.classList.contains("completed")
    });
  });

  // TODO : sauvegarde-le : localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return; // rien n'a encore été sauvegardé

  // TODO : JSON.parse(raw) redonne le tableau d'objets { text, completed }.
  //        Pour chaque objet, ajoute createTodoItem(text, completed) à `list`.
  //        Entoure le parsing d'un try/catch : des données corrompues ne doivent pas
  //        faire planter l'appli (affiche l'erreur avec console.error et supprime la clé).
  try {
    const todos = JSON.parse(raw);

    todos.forEach((todo) => {
      list.appendChild(createTodoItem(todo.text, todo.completed));
    });
  } catch (error) {
    console.error("Failed to load todos:", error);
    localStorage.removeItem(STORAGE_KEY);
  }
}


// ---------- Étape 9 (Bonus) ----------
// a) Double-clic sur le texte d'une tâche pour la modifier (et sauvegarder le changement).
// b) Boutons de filtre "Toutes / Actives / Terminées".
// c) Un bouton pour tout cocher / tout décocher.


// ---------- Démarrage (FOURNI) ----------
loadTodos();
updateCounter();