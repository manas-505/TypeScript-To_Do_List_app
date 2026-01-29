window.onload = function () {
    alert("app.ts is running");
    // ----------------------------
    // Get HTML elements
    // ----------------------------
    var taskNameInput = document.getElementById("taskName");
    var dueDateInput = document.getElementById("dueDate");
    var addTaskBtn = document.getElementById("addTaskBtn");
    var taskList = document.getElementById("taskList");
    // ----------------------------
    // Load tasks from localStorage
    // ----------------------------
    var tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    // ----------------------------
    // Save tasks
    // ----------------------------
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
    // ----------------------------
    // Display tasks
    // ----------------------------
    function renderTasks() {
        taskList.innerHTML = "";
        tasks.forEach(function (task) {
            var li = document.createElement("li");
            var checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.onchange = function () {
                task.completed = checkbox.checked;
                saveTasks();
                renderTasks();
            };
            var text = document.createElement("span");
            text.textContent = "".concat(task.name, " (Due: ").concat(task.dueDate, ")");
            if (task.completed) {
                text.classList.add("completed");
            }
            var deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.onclick = function () {
                tasks = tasks.filter(function (t) { return t.id !== task.id; });
                saveTasks();
                renderTasks();
            };
            li.append(checkbox, text, deleteBtn);
            taskList.appendChild(li);
        });
    }
    // ----------------------------
    // Add task
    // ----------------------------
    addTaskBtn.onclick = function () {
        if (taskNameInput.value === "" || dueDateInput.value === "") {
            alert("Please enter task name and due date");
            return;
        }
        var newTask = {
            id: Date.now(),
            name: taskNameInput.value,
            dueDate: dueDateInput.value,
            completed: false
        };
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskNameInput.value = "";
        dueDateInput.value = "";
    };
    // ----------------------------
    // Start app
    // ----------------------------
    renderTasks();
};
