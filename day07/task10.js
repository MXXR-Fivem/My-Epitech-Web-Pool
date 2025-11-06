const input = document.getElementById("listItem");
const button = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

function addTodoItem(value) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("todo-item");
    newDiv.textContent = value;
    todoList.appendChild(newDiv);
}

button.addEventListener("click", () => {
    const value = input.value.trim();
    if (value === "") return;

    addTodoItem(value);
    input.value = "";
    input.focus();
});