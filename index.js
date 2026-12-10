let items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
	// смотрим, есть ли сохранённые задачи
	const savedTasks = localStorage.getItem("tasks");

	// если есть, превращаем строку обратно в массив
	if (savedTasks) {
		return JSON.parse(savedTasks);
	}

	// если нет, берём задачи по умолчанию
	return items;
}

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	deleteButton.addEventListener("click", function () {
		clone.remove();

		const items = getTasksFromDOM();
		saveTasks(items);
	});

	duplicateButton.addEventListener("click", function () {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);

		listElement.prepend(newItem);

		const items = getTasksFromDOM();
		saveTasks(items);
	});

	// включаем редактирование по клику на карандаш
	editButton.addEventListener("click", function () {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	// когда фокус уходит, выключаем редактирование и сохраняем
	textElement.addEventListener("blur", function () {
		textElement.setAttribute("contenteditable", "false");

		const items = getTasksFromDOM();
		saveTasks(items);
	});

	return clone;
}

function getTasksFromDOM() {
	// находим тексты всех задач на странице
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	const tasks = [];

	// складываем тексты в массив
	itemsNamesElements.forEach(function (element) {
		tasks.push(element.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	// массив нельзя хранить как есть, превращаем в строку
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

// берём задачи и рисуем каждую на странице
items = loadTasks();

items.forEach(function (item) {
	const itemElement = createItem(item);
	listElement.append(itemElement);
});

// слушаем отправку формы
formElement.addEventListener("submit", function (evt) {
	// отключаем перезагрузку страницы
	evt.preventDefault();

	// берём текст из поля ввода
	const taskText = inputElement.value;

	// делаем задачу и ставим в начало списка
	const itemElement = createItem(taskText);
	listElement.prepend(itemElement);

	// собираем задачи со страницы и сохраняем
	items = getTasksFromDOM();
	saveTasks(items);

	inputElement.value = "";
});