const form = document.querySelector(".form");
const input = document.querySelector(".form_input");
const priority = document.querySelector(".form_select");
const tbody = document.querySelector("tbody");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

form.addEventListener("submit", function(e){
    e.preventDefault();

    const task = {
        id: Date.now(),
        description: input.value,
        priority: priority.value,
        date: new Date().toLocaleDateString(),
        completed: false
    };

    tasks.push(task);

    saveTasks();
    displayTasks();

    form.reset();
});

function displayTasks(){
    tbody.innerHTML = "";

    tasks.forEach(task => {

        const tr = document.createElement("tr");

       

        if(task.completed){
          tr.classList.add("done");
        }

        tr.innerHTML = `
        <td>${task.description}</td>
        <td>${task.priority}</td>
        <td>${task.date}</td>
        <td class="task_actions">
        <button class="btn_done" onclick="toggleTask(${task.id})">✔</button>
        <button class="btn_delete" onclick="deleteTask(${task.id})">🗑</button>
        </td>
        `;

        tbody.appendChild(tr);
    });
}

function deleteTask(id){
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

function toggleTask(id){
    tasks = tasks.map(task => {
        if(task.id === id){
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks();
    displayTasks();
}

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}