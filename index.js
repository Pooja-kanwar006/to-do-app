let input = document.querySelector(".input-box input");
let btn = document.querySelector(".input-box button");
let tasks = document.querySelector(".task-list");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

btn.addEventListener("click", (e) => {
  let task = input.value;
  if (task.trim() == "") {
    alert("please enter a valid task");
  } else {
    addNewTask(task);
  }

  input.value = "";
});

ul.addEventListener("click", (e) => {
  let delEle = e.target.parentElement;

  let eleName = delEle.localName;
  
  if (eleName == "li") {
    delEle.remove();
  }
});

function addNewTask(task) {
  let li = document.createElement("li");
  let span = document.createElement("span");
  span.textContent = `${task}`;
  li.append(span);
  let button = document.createElement("button");
  button.setAttribute("class", "delete");
  button.textContent = "delete";
  li.append(button);
  tasks.append(li);
}

