const inp = document.querySelector("input");
const btn = document.querySelector("#add");
const todoBox = document.querySelector(".todo-list");

let editingItem = null;

function createTodo(text) {
  const li = document.createElement("div");
  li.className = "li";
  li.innerHTML = `<h3></h3><div><button class="btn edit">Edit</button><button class="btn del">Delete</button></div>`;
  li.querySelector("h3").textContent = text;

  li.querySelector(".del").onclick = () => {
    if (editingItem === li) resetForm();
    li.remove();
  };

  li.querySelector(".edit").onclick = () => {
    inp.value = li.querySelector("h3").textContent;
    editingItem = li;
    btn.textContent = "Update";
    inp.focus();
  };

  return li;
}

function resetForm() {
  editingItem = null;
  inp.value = "";
  btn.textContent = "Add";
}

btn.addEventListener("click", () => {
  const value = inp.value.trim();
  if (!value) return;

  if (editingItem) editingItem.querySelector("h3").textContent = value;
  else todoBox.appendChild(createTodo(value));

  resetForm();
});