const input = document.getElementById("taskInput");
const timeInput = document.getElementById("taskTime");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// сохранить
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// проверка просрочки
function isOverdue(time) {
  if (!time) return false;
  return new Date(time) < new Date();
}

// рендер
function render() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.done) li.classList.add("done");
    if (isOverdue(task.time) && !task.done) li.classList.add("overdue");

    li.innerHTML = `
      <div class="task-info">
        <span onclick="toggleTask(${index})">${task.text}</span>
        <span class="time">⏰ ${task.time ? new Date(task.time).toLocaleString() : "без времени"}</span>
      </div>

      <button class="delete" onclick="deleteTask(${index})">✖</button>
    `;

    list.appendChild(li);
  });

  save();
}

// добавить
addBtn.addEventListener("click", () => {
  if (!input.value.trim()) return;

  tasks.push({
    text: input.value,
    time: timeInput.value,
    done: false
  });

  input.value = "";
  timeInput.value = "";

  render();
});

// переключить выполнение
function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  render();
}

// удалить
function deleteTask(i) {
  tasks.splice(i, 1);
  render();
}

// автообновление статуса дедлайнов
setInterval(render, 60000);

render();