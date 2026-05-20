let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editingIndex = -1;

document.getElementById("taskInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function renderTasks() {
  let list = document.getElementById("taskList");
  let emptyMsg = document.getElementById("emptyMsg");

  list.innerHTML = "";

  if (tasks.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.done ? 'done' : ''}" onclick="toggleTask(${index})">
        ${task.text}
      </span>

      <div>
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">X</button>
      </div>
    `;

    list.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value.trim() === "") return;

  if (editingIndex === -1) {
    tasks.push({ text: input.value, done: false });
  } else {
    tasks[editingIndex].text = input.value;
    editingIndex = -1;
  }

  input.value = "";
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function editTask(index) {
  let input = document.getElementById("taskInput");
  input.value = tasks[index].text;
  editingIndex = index;
}

function toggleMode() {
  document.body.classList.toggle("dark");
}

renderTasks();