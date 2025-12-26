const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// Load saved todos
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Display todos
function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${todo}
      <button onclick="deleteTodo(${index})">X</button>
    `;
    list.appendChild(li);
  });
}

// Add todo
addBtn.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  todos.push(input.value);
  localStorage.setItem("todos", JSON.stringify(todos));
  input.value = "";
  renderTodos();
});

// Delete todo
function deleteTodo(index) {
  todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

// Initial render
renderTodos();
