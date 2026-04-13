const dueDate = new Date("2026-03-01T18:00:00Z");

const timeEl = document.getElementById("timeRemaining");
const checkbox = document.getElementById("todoCheckbox");
const statusText = document.getElementById("statusText");
const card = document.querySelector("[data-testid='test-todo-card']");

function updateTimeRemaining() {
  const now = new Date();
  const diff = dueDate - now;

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  let text = "";

  if (diff <= 0) {
    const overdueHours = Math.abs(hours);
    text = overdueHours < 1
      ? "Due now!"
      : 'Overdue by ${overdueHours} hour(s)';
  } else if (days > 0) {
    text = 'Due in ${days} day(s)';
  } else if (hours > 0) {
    text = 'Due in ${hours} hour(s)';
  } else {
    text = 'Due in ${minutes} minute(s)';
  }

  timeEl.textContent = text;
}

updateTimeRemaining();
setInterval(updateTimeRemaining, 60000);

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    card.classList.add("completed");
    statusText.textContent = "Done";
  } else {
    card.classList.remove("completed");
    statusText.textContent = "Pending";
  }
});

document.querySelector("[data-testid='test-todo-edit-button']")
  .addEventListener("click", () => {
    console.log("edit clicked");
  });

document.querySelector("[data-testid='test-todo-delete-button']")
  .addEventListener("click", () => {
    alert("Delete clicked");
  });