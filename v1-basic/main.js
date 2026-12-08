import { saveToLocalStorage, getFromLocalStorage } from "./localStorage.js";

const textField = document.querySelector("[data-text-field]");
const addButton = document.querySelector("[data-add-todo]");
const container = document.querySelector("[data-todo-container]");

let todos = getFromLocalStorage("todos-v1") || [];

const createElement = (type, text) => {
    const elem = document.createElement(type);
    elem.textContent = text;
    return elem;
};

const render = () => {
    container.innerHTML = "";
    todos.forEach((elem, index) => {
        const todo = createElement("div", elem);
        todo.classList.add("todo-item");
        const deleteButton = createElement("button", "❌");
        deleteButton.addEventListener("click", () => {
            todos.splice(index, 1);
            saveToLocalStorage("todos-v1", todos);
            render();
        });
        todo.append(deleteButton);
        container.prepend(todo);
    });
};

addButton.addEventListener("click", () => {
    if (textField.value.trim()) {
        todos.push(textField.value);
        textField.value = "";

        saveToLocalStorage("todos-v1", todos);
        render();
    }
});

render();
