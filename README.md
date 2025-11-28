# Todo App

A simple Todo application built with **HTML**, **CSS**, and **JavaScript**.  
You can add tasks, search through them, mark them as completed (if you added that feature), filter by status, and your todos are saved in the browser using `localStorage`.

---

## Features

- Add new todos using an input box and button.
- Delete todos from the list.
- Live search to filter todos by text.
- Filter buttons: **All**, **Active**, **Completed** (if implemented).
- Todos are saved in the browser, so they stay after page refresh (`localStorage`).

---

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Browser `localStorage` for persistence

---

## Getting Started

1. Clone or download this repository.
2. Open `index.html` in your browser.

No build tools or backend are required.

---

## Project Structure

.
├── index.html # Main HTML file
├── style.css # Styles for the Todo UI
└── script.js # JavaScript logic (add, delete, search, filter, localStorage)


---

## How It Works

- When you add a todo, it creates a new `<li>` element and appends it to the list.
- Every change (add/delete/toggle completed) updates an array of todos and saves it to `localStorage`.
- On page load, the app reads saved todos from `localStorage` and renders them.
- The search input hides todos that don’t match the typed text.
- Filter buttons show:
  - **All**: every todo
  - **Active**: todos not marked as completed
  - **Completed**: todos marked as completed

---

## Future Improvements

- Edit existing todos
- Add due dates or priority
- Better mobile responsiveness
- Dark mode


