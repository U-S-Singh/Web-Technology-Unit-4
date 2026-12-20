const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#tasks");
const status = document.querySelector("#status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) {
    status.textContent = "Please enter a task.";
    return;
  }

  const item = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = title;

  const complete = document.createElement("button");
  complete.type = "button";
  complete.textContent = "Complete";
  complete.addEventListener("click", () => {
    label.classList.toggle("done");
    complete.textContent = label.classList.contains("done") ? "Undo" : "Complete";
  });

  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Remove";
  remove.addEventListener("click", () => item.remove());

  item.append(label, complete, remove);
  list.append(item);
  input.value = "";
  input.focus();
  status.textContent = "Task added.";
});
