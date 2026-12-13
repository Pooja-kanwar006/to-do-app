

const form = document.querySelector(".input-box");
const input = document.querySelector(".input-box input");
const taskList = document.querySelector(".task-list");

// Add new task
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const task = input.value.trim();

  if (!task) {
    alert("Please enter a valid task");
    return;
  }

  addNewTask(task);
  form.reset();
});

// Delete task using event delegation
taskList.addEventListener("click", (e) => {
  if (e.target.matches(".delete")) {
    e.target.closest("li").remove();
  }
});

// Create new task
function addNewTask(task) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  const button = document.createElement("button");

  span.textContent = task;

  button.textContent = "Delete";
  button.classList.add("delete");
  button.type = "button";

  li.append(span, button);
  taskList.append(li);
}
