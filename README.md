# To-Do List: three versions

The same app built three times, each time with a different approach,
to compare techniques and see how the code evolves. Learning projects.

| Version     | What it adds                                                             | Demo                                                                  | Code                       |
| ----------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------- | -------------------------- |
| 1. Basic    | Add and delete tasks, data saved in localStorage                         | [Demo](https://iaroslav-tereshchenko.github.io/todo-list/v1-basic)    | [v1-basic](v1-basic)       |
| 2. Advanced | Done checkbox, creation date, search, delete only for completed tasks    | [Demo](https://iaroslav-tereshchenko.github.io/todo-list/v2-advanced) | [v2-advanced](v2-advanced) |
| 3. OOP      | Rewritten with classes, inheritance, private fields and event delegation | [Demo](https://iaroslav-tereshchenko.github.io/todo-list/v3-oop)      | [v3-oop](v3-oop)           |

## Tech stack

HTML, CSS, vanilla JavaScript (ES modules)

## What I practiced

**Version 1: basics**

- DOM manipulation, events, rendering a list from an array
- Saving and restoring data with localStorage (JSON)
- Splitting code into ES modules

**Version 2: advanced**

- HTML `<template>` with `importNode` for rendering list items
- Task objects with `id`, status and creation date (`Intl.DateTimeFormat`)
- Live search and filtering with `filter`
- Checkbox state with CSS (`:checked`, `:has()`) and disabled controls

**Version 3: OOP**

- Classes and inheritance (`Item` → `TodoItem`, `super`)
- Private class fields (`#key`) and separated responsibilities
  (DOM helper, storage, app logic)
- Event delegation on the container instead of one listener per item
- Adding tasks with the Enter key

## Possible improvements

- Edit existing tasks, filters (all / active / done)
- Keyboard accessibility for toggling tasks in version 3
- Tests

![Version 1](screenshots/v1.webp)
![Version 2](screenshots/v2.webp)
![Version 3](screenshots/v3.webp)
