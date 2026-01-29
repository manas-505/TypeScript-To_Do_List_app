window.onload = () => {

  alert("app.ts is running");

  // ----------------------------
  // Task structure
  // ----------------------------
  interface Task {
    id: number;
    name: string;
    dueDate: string;
    completed: boolean;
  }

  // ----------------------------
  // Get HTML elements
  // ----------------------------
  const taskNameInput = document.getElementById("taskName") as HTMLInputElement;
  const dueDateInput = document.getElementById("dueDate") as HTMLInputElement;
  const addTaskBtn = document.getElementById("addTaskBtn") as HTMLButtonElement;
  const taskList = document.getElementById("taskList") as HTMLUListElement;

  // ----------------------------
  // Load tasks from localStorage
  // ----------------------------
  let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");

  // ----------------------------
  // Save tasks
  // ----------------------------
  function saveTasks(): void {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  // ----------------------------
  // Display tasks
  // ----------------------------
  function renderTasks(): void {
    taskList.innerHTML = "";

    tasks.forEach(task => {
      const li = document.createElement("li");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;

      checkbox.onchange = () => {
        task.completed = checkbox.checked;
        saveTasks();
        renderTasks();
      };

      const text = document.createElement("span");
      text.textContent = `${task.name} (Due: ${task.dueDate})`;

      if (task.completed) {
        text.classList.add("completed");
      }

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";

      deleteBtn.onclick = () => {
        tasks = tasks.filter(t => t.id !== task.id);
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
  addTaskBtn.onclick = () => {
    if (taskNameInput.value === "" || dueDateInput.value === "") {
      alert("Please enter task name and due date");
      return;
    }

    const newTask: Task = {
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
