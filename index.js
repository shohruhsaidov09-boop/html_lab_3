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
	return items;
}

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	// кладём текст задачи в элемент
	textElement.textContent = item;

	// возвращаем готовую задачу
	return clone;
}

function getTasksFromDOM() {

}

function saveTasks(tasks) {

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

	// очищаем поле ввода
	inputElement.value = "";
});