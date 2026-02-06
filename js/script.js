const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

const searchText = document.getElementById("searchText");
const searchDate = document.getElementById("searchDate");
const statusFilter = document.getElementById("statusFilter");
const filterBtn = document.getElementById("filterBtn");
const deleteAllBtn = document.querySelector(".delete-btn");

// Tambah Task
addBtn.addEventListener("click", () => {
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Tolong masukan Kegiatan dan Tanggal!");
    return;
  }

  if (todoList.querySelector(".empty")) {
    todoList.innerHTML = "";
  }

  const row = document.createElement("tr");
  row.innerHTML = `
    <td class="task">${task}</td>
    <td class="date">${date}</td>
    <td class="status pending">Pending</td>
    <td>
      <button class="toggle-status">✔</button>
      <button class="delete-one">❌</button>
    </td>
  `;

  // Toggle status
  row.querySelector(".toggle-status").addEventListener("click", () => {
    const statusCell = row.querySelector(".status");
    if (statusCell.innerText === "Pending") {
      statusCell.innerText = "Done";
      statusCell.className = "status done";
    } else {
      statusCell.innerText = "Pending";
      statusCell.className = "status pending";
    }
  });

  // Delete one
  row.querySelector(".delete-one").addEventListener("click", () => {
    row.remove();
    checkEmpty();
  });

  todoList.appendChild(row);
  todoInput.value = "";
  dateInput.value = "";
});

// Filter
filterBtn.addEventListener("click", () => {
  const keyword = searchText.value.toLowerCase();
  const dateValue = searchDate.value;
  const statusValue = statusFilter.value;

  const rows = todoList.querySelectorAll("tr");
  let found = false;

  rows.forEach(row => {
    if (row.querySelector(".empty")) return;

    const task = row.querySelector(".task").innerText.toLowerCase();
    const date = row.querySelector(".date").innerText;
    const status = row.querySelector(".status").innerText;

    const matchText = keyword === "" || task.includes(keyword);
    const matchDate = dateValue === "" || date === dateValue;
    const matchStatus = statusValue === "all" || status === statusValue;

    if (matchText && matchDate && matchStatus) {
      row.style.display = "";
      found = true;
    } else {
      row.style.display = "none";
    }
  });

  const msg = todoList.querySelector(".empty");
  if (!found) {
    if (!msg) showMessage("Data tidak ditemukan");
  } else {
    if (msg) msg.return();
  }
});

// Delete All
deleteAllBtn.addEventListener("click", () => {
  todoList.innerHTML = "";
  showMessage("No task found");
});

// Helper
function showMessage(text) {
  todoList.innerHTML = `
    <tr>
      <td colspan="4" class="empty">${text}</td>
    </tr>
  `;
}

function checkEmpty() {
  if (todoList.children.length === 0) {
    showMessage("No task found");
  }
}

