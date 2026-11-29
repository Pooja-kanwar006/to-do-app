let input= document.querySelector(".input-box input");
let btn = document.querySelector(".input-box button")
let tasks = document.querySelector(".task-list");
let li=document.querySelectorAll("li")
btn.addEventListener("click",(e)=>{
let task= input.value;
addNewTask(task);

})



function addNewTask(task){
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
