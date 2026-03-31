let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.setAttribute("draggable", true);

        li.innerHTML = `
      <span class="task-text ${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>
      <div class="check ${task.completed ? 'done' : ''}" onclick="toggleTask(${index})"></div>
    `;

        // DRAG EVENTS
        li.addEventListener("dragstart", () => {
            li.classList.add("dragging");
        });

        li.addEventListener("dragend", () => {
            li.classList.remove("dragging");
            updateOrder();
        });

        list.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    // SHIFT EFFECT AFTER FIRST TASK
    if (tasks.length > 0) {
        document.getElementById("container").classList.add("shift");
    }
}

function addTask() {
    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") return;

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

/* DRAG LOGIC */
const list = document.getElementById("taskList");

list.addEventListener("dragover", (e) => {
    e.preventDefault();
    const dragging = document.querySelector(".dragging");
    const afterElement = getDragAfterElement(list, e.clientY);

    if (afterElement == null) {
        list.appendChild(dragging);
    } else {
        list.insertBefore(dragging, afterElement);
    }
});

function getDragAfterElement(container, y) {
    const elements = [...container.querySelectorAll("li:not(.dragging)")];

    return elements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;

        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function updateOrder() {
    const newTasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        const text = li.querySelector(".task-text").innerText;
        const found = tasks.find(t => t.text === text);
        newTasks.push(found);
    });

    tasks = newTasks;
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function clearAllTasks() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        tasks = [];
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();

        // Reset position when empty
        document.getElementById("container").classList.remove("shift");
    }
}

// INIT
renderTasks();