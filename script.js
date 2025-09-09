// Add a new task
function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <label>
      <input type="checkbox"> <span>${taskText}</span>
    </label>
    <button class="delete-btn">❌</button>
  `;

  document.getElementById("taskList").appendChild(li);

  // clear input
  input.value = "";
  input.focus();

  // attach delete functionality
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });
}

// Delete existing tasks on load
document.querySelectorAll(".delete-btn").forEach(button => {
  button.addEventListener("click", function() {
    this.parentElement.remove();
  });
});

// Strike-through effect when checking
document.addEventListener("change", (e) => {
  if (e.target.type === "checkbox") {
    const span = e.target.nextElementSibling;
    if (span) {
      span.style.textDecoration = e.target.checked ? "line-through" : "none";
      span.style.color = e.target.checked ? "gray" : "black";
    }
  }
});
