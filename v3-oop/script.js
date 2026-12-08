class Item {
    constructor(text) {
        this.id = Date.now();
        this.text = text;
    }
}

class TodoItem extends Item {
    constructor(text, completed = false) {
        super(text);
        this.completed = completed;
    }
}

class DOM {
    getElementByDataAttribute(dataAttribute) {
        return document.querySelector(`[${dataAttribute}]`);
    }

    createElement(type, text, ...classNames) {
        const elem = document.createElement(type);
        elem.textContent = text;
        classNames.forEach((className) => {
            if (className) {
                elem.classList.add(className);
            }
        });
        return elem;
    }
}

class LocalStorage {
    #key;

    constructor(key) {
        this.#key = key;
    }

    getItem() {
        const items = localStorage.getItem(this.#key);
        return items ? JSON.parse(items) : [];
    }

    setItem(item) {
        localStorage.setItem(this.#key, JSON.stringify(item));
    }
}

class TodoApp {
    dom = new DOM();
    storage = new LocalStorage("todos-v3");

    constructor() {
        this.todoList = this.storage.getItem();
        this.addTodoInput = this.dom.getElementByDataAttribute("data-add-todo-input");
        this.todosContainer = this.dom.getElementByDataAttribute("data-todos-container");

        this.bindEvents();
        this.render();
    }

    bindEvents() {
        this.addTodoInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter" && this.addTodoInput.value.trim()) {
                this.addTodo(this.addTodoInput.value);
                this.addTodoInput.value = "";
            }
        });

        this.todosContainer.addEventListener("click", (e) => {
            if (e.target.classList.contains("remove-btn")) {
                this.removeTodo(Number(e.target.dataset.id));
            } else {
                this.toggleTodo(Number(e.target.dataset.id));
            }
        });
    }

    addTodo(text) {
        const newTodo = new TodoItem(text);

        this.todoList.push(newTodo);
        this.storage.setItem(this.todoList);
        this.render();
    }

    removeTodo(id) {
        this.todoList = this.todoList.filter((todo) => todo.id !== id);
        this.storage.setItem(this.todoList);
        this.render();
    }

    toggleTodo(id) {
        const todo = this.todoList.find((todo) => todo.id === id);

        if (todo) {
            todo.completed = !todo.completed;
            this.storage.setItem(this.todoList);
            this.render();
        }
    }

    render() {
        this.todosContainer.innerHTML = "";

        this.todoList.forEach((todo) => {
            const elem = this.dom.createElement("div", "", "todo-item", "todo-item-red", todo.completed ? "completed" : "");
            elem.dataset.id = todo.id;
            const span = this.dom.createElement("span", todo.text);
            const removeButton = this.dom.createElement("button", "remove", "remove-btn");
            removeButton.dataset.id = todo.id;
            removeButton.disabled = !todo.completed;

            elem.appendChild(span);
            elem.appendChild(removeButton);
            this.todosContainer.appendChild(elem);
        });
    }
}

const app = new TodoApp();
