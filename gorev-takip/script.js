const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "list-group-item";

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.className = "btn btn-sm btn-success";
        completeButton.textContent = task.completed ? "Geri Al" : "Tamamla";
        completeButton.addEventListener("click", () => toggleTask(index));

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn btn-sm btn-danger";
        deleteButton.textContent = "Sil";
        deleteButton.addEventListener("click", () => deleteTask(index));

        actions.append(completeButton, deleteButton);
        li.append(taskText, actions);
        taskList.appendChild(li);
    });

    taskCount.textContent = tasks.length + " görev";
    emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
    saveTasks();
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const text = taskInput.value.trim();

    if (!text) return;

    tasks.push({ text: text, completed: false });
    taskInput.value = "";
    showTasks();
});

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    showTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    showTasks();
}

showTasks();
