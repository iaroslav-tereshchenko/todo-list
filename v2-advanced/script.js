import { saveToLocalStorage, getFromLocalStorage, normailiseDate } from "./utility.js";

const addTodoInput = document.querySelector("[data-add-todo-input]");
const addTodoButton = document.querySelector("[data-add-todo-btn]");
const todoListContainer = document.querySelector("[data-todo-list]");
const todoTemplate = document.querySelector("[data-todo-template]");
const searchTodoInput = document.querySelector("[data-search-todo-input]");

let todoList = getFromLocalStorage("todos-v2");
let filteredTodoList = [];

addTodoButton.addEventListener("click", () => {
    if (addTodoInput.value.trim()) {
        todoList.push({
            id: Date.now(),
            text: addTodoInput.value,
            createdAt: normailiseDate(new Date()),
            isDone: false,
        });
        addTodoInput.value = "";

        saveToLocalStorage("todos-v2", todoList);
        renderTodos();
    }
});

addTodoInput.addEventListener("input", () => {
    if (addTodoInput.value.trim()) {
        searchTodoInput.value = "";
        renderTodos();
    }
});

searchTodoInput.addEventListener("input", () => {
    renderTodos();
});

const createTodoLayout = (todo) => {
    const todoElement = document.importNode(todoTemplate.content, true);
    const checkbox = todoElement.querySelector("[data-todo-checkbox]");
    const todoText = todoElement.querySelector("[data-todo-text]");
    const creationDate = todoElement.querySelector("[data-todo-creation-date]");
    const removeBtn = todoElement.querySelector("[data-todo-remove-btn]");

    checkbox.checked = todo.isDone;
    todoText.textContent = todo.text;
    creationDate.textContent = todo.createdAt;
    removeBtn.disabled = !todo.isDone;

    checkbox.addEventListener("change", (e) => {
        todoList.map((t) => {
            if (todo.id === t.id) {
                t.isDone = e.target.checked;
            }
            return t;
        });
        saveToLocalStorage("todos-v2", todoList);
        renderTodos();
    });

    removeBtn.addEventListener("click", () => {
        todoList = todoList.filter((t) => {
            if (todo.id !== t.id) {
                return t;
            }
        });
        saveToLocalStorage("todos-v2", todoList);
        renderTodos();
    });

    return todoElement;
};

const renderTodos = () => {
    todoListContainer.innerHTML = "";

    if (todoList.length === 0) {
        todoListContainer.innerHTML = '<h3 style="margin: 0 auto">There are no todos yet...</h3>';
        return;
    }

    if (searchTodoInput.value.trim() !== "") {
        filteredTodoList = todoList.filter((todo) => {
            if (todo.text.includes(searchTodoInput.value)) {
                return todo;
            }
        });

        if (filteredTodoList.length === 0) {
            todoListContainer.innerHTML = '<h3 style="margin: 0 auto">There are no todos found...<\h3>';
            return;
        }

        for (let todo of filteredTodoList) {
            const todoElement = createTodoLayout(todo);
            todoListContainer.append(todoElement);
        }
        return;
    }

    for (let todo of todoList) {
        const todoElement = createTodoLayout(todo);
        todoListContainer.append(todoElement);
    }
};

renderTodos();
