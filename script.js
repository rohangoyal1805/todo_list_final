
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


function addTask() {

    const taskText = taskInput.value.trim();

   
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    
    const li = document.createElement("li");

    li.textContent = taskText;

   
    li.addEventListener("dblclick", function() {
        li.remove();
    });

    
    taskList.appendChild(li);

  
    taskInput.value = "";

    taskInput.focus();
}


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
