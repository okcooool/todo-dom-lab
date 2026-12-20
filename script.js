
const STORAGE_KEY = "todos";

// Step 1: Select DOM elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const errorMessage = document.getElementById("error-message");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear-completed");

// Step 2: Input validation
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

// Step 3: Create a todo item
function createTodoItem(text, completed = false) {
  const li = document.createElement("li");

  if (completed) {
    li.classList.add("completed");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.type = "button";
  deleteBtn.textContent = "✕";

  li.append(checkbox, span, deleteBtn);

  return li;
}

// Step 4: Handle form submission
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();

  if (text === "") {
    showError("Veuillez saisir une tâche.");
    return;
  }

  hideError();

  list.appendChild(createTodoItem(text));

  input.value = "";
  input.focus();

  updateCounter();
  saveTodos();
});

// Step 5: Handle task events using event delegation
list.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    event.target.closest("li").remove();
    updateCounter();
    saveTodos();
  }
});

list.addEventListener("change", (event) => {
  if (event.target.type === "checkbox") {
    event.target.closest("li").classList.toggle(
      "completed",
      event.target.checked
    );
    updateCounter();
    saveTodos();
  }
});

// Step 6: Update the remaining task counter
function updateCounter() {
  const remaining = list.querySelectorAll("li:not(.completed)").length;

  if (remaining <= 1) {
    counter.textContent = remaining + " tâche restante";
  } else {
    counter.textContent = remaining + " tâches restantes";
  }
}

// Step 7: Remove completed tasks
clearBtn.addEventListener("click", () => {
  list.querySelectorAll("li.completed").forEach((li) => {
    li.remove();
  });

  updateCounter();
  saveTodos();
});

// Step 8: Save tasks to localStorage
function saveTodos() {
  const todos = [];

  list.querySelectorAll("li").forEach((li) => {
    todos.push({
      text: li.querySelector(".todo-text").textContent,
      completed: li.classList.contains("completed")
    });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// Restore saved tasks and handle invalid JSON
function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return;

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

// Initialize the application
loadTodos();
updateCounter();
