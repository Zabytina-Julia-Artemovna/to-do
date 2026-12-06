// --- 1. Переменные (поиск один раз) ---
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const templateElement = document.getElementById("to-do__item-template");

// Ключ для LocalStorage
const STORAGE_KEY = "tasks";


// --- 2. Вспомогательные функции ---

/**
 * Собирает все задачи со страницы в массив строк.
 */
function getTasksFromDOM() {
  const textElements = document.querySelectorAll(".to-do__item-text");
  const tasks = [];
  for (const element of textElements) {
    tasks.push(element.textContent);
  }
  return tasks;
}

/**
 * Сохраняет массив задач в LocalStorage.
 */
function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}


// --- 3. Создание карточки ---

/**
 * Создает DOM-элемент одной задачи.
 * @param {string} itemText - текст задачи.
 * @returns {HTMLElement} готовый элемент <li>.
 */
function createItem(itemText) {
  if (!templateElement) return null;

  // Клонируем карточку из шаблона
  const clone = templateElement.content
    .querySelector(".to-do__item")
    .cloneNode(true);

  // Находим элементы внутри клона
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  // Безопасно вставляем текст (textContent, а не innerHTML)
  textElement.textContent = itemText;

  // --- Удаление ---
  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  // --- Копирование ---
  duplicateButton.addEventListener("click", () => {
    const currentText = textElement.textContent;
    const newItem = createItem(currentText);
    if (newItem) {
      listElement.prepend(newItem); // в начало списка
      saveTasks(getTasksFromDOM());
    }
  });

  // --- Редактирование (доп. задание) ---
  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  // --- Сохранение изменений после редактирования ---
  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    saveTasks(getTasksFromDOM());
  });

  return clone;
}


// --- 4. Загрузка задач при старте ---

function loadTasks() {
  const savedTasksString = localStorage.getItem(STORAGE_KEY);

  if (savedTasksString) {
    const tasksArray = JSON.parse(savedTasksString);
    for (const taskText of tasksArray) {
      const item = createItem(taskText);
      if (item) listElement.append(item);
    }
  } else {
    // Дефолтные задачи из требований
    const defaultTasks = [
      "Сделать проектную работу",
      "Полить цветы",
      "Пройти туториал по Реакту",
      "Сделать фронт для своего проекта",
      "Прогуляться по улице в солнечный день",
      "Помыть посуду",
    ];
    for (const taskText of defaultTasks) {
      const item = createItem(taskText);
      if (item) listElement.append(item);
    }
    saveTasks(defaultTasks);
  }
}


// --- 5. Обработка формы ---

function handleFormSubmit(evt) {
  evt.preventDefault();
  const taskText = inputElement.value.trim();

  if (taskText.length > 0) {
    const newItem = createItem(taskText);
    if (newItem) {
      listElement.prepend(newItem);
      inputElement.value = "";
      saveTasks(getTasksFromDOM());
    }
  }
}


// --- 6. Инициализация ---
formElement.addEventListener("submit", handleFormSubmit);
loadTasks();
