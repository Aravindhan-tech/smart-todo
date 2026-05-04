let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value;

  if (taskText === "") return;

  const task = {
    text: taskText,
    done: false
  };

  tasks.push(task);
  input.value = "";
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerText = task.text;

    if (task.done) {
      li.classList.add("completed");
    }

    li.onclick = () => toggleTask(index);

    list.appendChild(li);
  });

  updateProgress();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function updateProgress() {
  const done = tasks.filter(t => t.done).length;
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  document.getElementById("progress").innerText =
    "Progress: " + percent + "%";
}