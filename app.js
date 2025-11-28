const input = document.getElementById("todoInput");
const addbtn = document.getElementById("addTodo");
const searchInput = document.getElementById("search");
const list = document.getElementById("todoList");
const filterBtns = document.querySelectorAll(".filter");

let currFilter = "all";

function loadTodos() {
  const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  savedTodos.forEach(todoObj => {
    createTodoItem(todoObj.text, todoObj.completed || false);
  });
  applyFilter(); // Apply filter after loading
}

function createTodoItem(text, completed = false) {
  let todo = document.createElement("li");
  
  // Add checkbox for completed status
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;
  
  // Todo text (separate from delete button)
  const textSpan = document.createElement("span");
  // textSpan.style.marginLeft = "10px";
  textSpan.textContent = text;
  
  // Mark as completed if checkbox is checked
  if (completed) {
    todo.classList.add("completed");
  }

  let del = document.createElement("button");
  del.innerText = "delete";
  // del.style.marginLeft = "10px";
  del.addEventListener("click", () => {
    todo.remove();
    updatelocalStorage();
  });

  // Toggle completed on checkbox change
  checkbox.addEventListener("change", () => {
    todo.classList.toggle("completed", checkbox.checked);
    updatelocalStorage();
    applyFilter(); // Re-apply filter
  });

  todo.appendChild(checkbox);
  todo.appendChild(textSpan);
  todo.appendChild(del);
  list.appendChild(todo);
}

// 1) Add todo when button is clicked
addbtn.addEventListener("click", () => {
  if (input.value.trim() === "") return;
  createTodoItem(input.value.trim(), false);
  updatelocalStorage();
  input.value = "";
});

// 2) Add todo when Enter key is pressed in input
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    if (input.value.trim() === "") return;
    createTodoItem(input.value.trim(), false);
    updatelocalStorage();
    input.value = "";
  }
});


// Fixed localStorage to save completed status
function updatelocalStorage() {
  const todoArrays = [];
  list.querySelectorAll("li").forEach(li => {
    const text = li.querySelector("span")?.textContent || li.firstChild.textContent;
    const completed = li.classList.contains("completed");
    todoArrays.push({ text, completed });
  });
  localStorage.setItem("todos", JSON.stringify(todoArrays));
}

// Fixed filter function (=== instead of =)
const applyFilter = () => {
  list.querySelectorAll("li").forEach(li => {
    const isCompleted = li.classList.contains("completed");
    if (currFilter === "all") {  // Fixed: === instead of =
      li.style.display = "";
    } else if (currFilter === "active") {
      li.style.display = isCompleted ? "none" : "";
    } else if (currFilter === "completed") {
      li.style.display = isCompleted ? "" : "none";
    }
  });
};

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    currFilter = btn.dataset.filter;
    applyFilter();
  });
});

// Search (updated to work with new structure)
// const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  list.querySelectorAll("li").forEach(li => {
    const todoText = li.firstChild.textContent.toLowerCase();
    if (todoText.includes(query)) {
      li.style.display = ""; // show item
    } else {
      li.style.display = "none"; // hide if no match
    }
  });
});

 

// Initialize
loadTodos();
