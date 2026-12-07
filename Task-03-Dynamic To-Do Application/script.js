const STORAGE_KEY = "taskflow.tasks.v1";
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const categoryInput = document.querySelector("#categoryInput");
const priorityInput = document.querySelector("#priorityInput");
const dueDateInput = document.querySelector("#dueDateInput");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const toast = document.querySelector("#toast");

let tasks = loadTasks();
let currentFilter = "all";
let currentCategory = null;
let toastTimer;

document.querySelector("#todayLabel").textContent =
  new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  updateStats();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function addTask(event) {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    showToast("Please enter a task first.");
    taskInput.focus();
    return;
  }

  tasks.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    title,
    category: categoryInput.value,
    priority: priorityInput.value,
    dueDate: dueDateInput.value,
    completed: false,
    createdAt: new Date().toISOString()
  });

  saveTasks();
  taskForm.reset();
  priorityInput.value = "medium";
  taskInput.focus();
  renderTasks();
  showToast("Task added successfully.");
}

function createCell(className, text) {
  const element = document.createElement("span");
  element.className = className;
  element.textContent = text;
  return element;
}

function renderTasks() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleTasks = tasks.filter(task => {
    const matchesStatus = currentFilter === "all" ||
      (currentFilter === "active" && !task.completed) ||
      (currentFilter === "completed" && task.completed);
    const matchesCategory = !currentCategory || task.category === currentCategory;
    const matchesSearch = task.title.toLowerCase().includes(query);
    return matchesStatus && matchesCategory && matchesSearch;
  });

  taskList.replaceChildren();
  visibleTasks.forEach(task => {
    const row = document.createElement("li");
    row.className = `task-row${task.completed ? " is-complete" : ""}`;

    const main = document.createElement("div");
    main.className = "task-main";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} ${task.completed ? "active" : "completed"}`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const title = createCell("task-title", task.title);
    main.append(checkbox, title);

    const category = createCell(`task-category cat-${task.category}`, task.category);
    const priority = createCell(`priority priority-${task.priority}`, task.priority);

    const due = document.createElement("span");
    due.className = "due-date";
    if (task.dueDate) {
      const date = new Date(`${task.dueDate}T00:00:00`);
      due.textContent = date.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
      const today = new Date(); today.setHours(0,0,0,0);
      if (!task.completed && date < today) due.classList.add("overdue");
    } else {
      due.textContent = "No date";
      due.classList.add("no-date");
    }

    const actions = document.createElement("div");
    actions.className = "task-actions";
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "icon-button";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
    deleteButton.addEventListener("click", () => deleteTask(task.id));
    actions.append(deleteButton);

    row.append(main, category, priority, due, actions);
    taskList.append(row);
  });

  emptyState.classList.toggle("show", visibleTasks.length === 0);
  document.querySelector("#visibleCount").textContent = `${visibleTasks.length} ${visibleTasks.length === 1 ? "task" : "tasks"}`;
  document.querySelector("#footerSummary").textContent =
    `${tasks.filter(t => !t.completed).length} tasks remaining · Automatically saved on this device`;
}

function toggleTask(id) {
  tasks = tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
  showToast("Task deleted.");
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const active = total - completed;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  document.querySelector("#totalCount").textContent = total;
  document.querySelector("#activeCount").textContent = active;
  document.querySelector("#completedCount").textContent = completed;
  document.querySelector("#allNavCount").textContent = total;
  document.querySelector("#activeNavCount").textContent = active;
  document.querySelector("#completedNavCount").textContent = completed;
  document.querySelector("#progressPercent").textContent = `${percent}%`;
  document.querySelector("#progressBar").style.width = `${percent}%`;
  document.querySelector("#progressMessage").textContent =
    total === 0 ? "A fresh start. Add your first task." :
    percent === 100 ? "Excellent work — everything is complete!" :
    `${completed} of ${total} tasks completed`;
}

function setFilter(filter) {
  currentFilter = filter;
  currentCategory = null;
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.classList.toggle("selected", button.dataset.filter === filter && button.classList.contains("filter-tab"));
    button.classList.toggle("active", button.dataset.filter === filter && button.classList.contains("nav-item"));
  });
  document.querySelectorAll("[data-category]").forEach(button => button.classList.remove("active"));
  renderTasks();
}

taskForm.addEventListener("submit", addTask);
searchInput.addEventListener("input", renderTasks);

document.querySelectorAll(".filter-tab, .nav-item[data-filter]").forEach(button => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.querySelectorAll(".category-nav").forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;
    currentFilter = "all";
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.toggle("selected", tab.dataset.filter === "all"));
    renderTasks();
  });
});

document.querySelector("#clearCompleted").addEventListener("click", () => {
  const before = tasks.length;
  tasks = tasks.filter(task => !task.completed);
  if (tasks.length === before) return showToast("No completed tasks to clear.");
  saveTasks(); renderTasks(); showToast("Completed tasks cleared.");
});

document.querySelector("#clearAll").addEventListener("click", () => {
  if (!tasks.length) return showToast("Your task list is already empty.");
  if (!confirm("Delete all tasks? This cannot be undone.")) return;
  tasks = [];
  saveTasks(); renderTasks(); showToast("All tasks cleared.");
});

updateStats();
renderTasks();
