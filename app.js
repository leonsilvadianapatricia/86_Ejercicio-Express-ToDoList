// Manejo de tareas con localStorage
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const listEl = document.getElementById('todo-list');
const countEl = document.getElementById('count');
const clearCompletedBtn = document.getElementById('clear-completed');
const clearAllBtn = document.getElementById('clear-all');

let todos = [];

function save() {
  localStorage.setItem('todos_v1', JSON.stringify(todos));
}

function load() {
  const raw = localStorage.getItem('todos_v1');
  todos = raw ? JSON.parse(raw) : [];
}

function updateCount() {
  const total = todos.length;
  countEl.textContent = `${total} ${total === 1 ? 'tarea' : 'tareas'}`;
}

function render() {
  listEl.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = todo.id;

    const left = document.createElement('div');
    left.className = 'left';

    const doneBtn = document.createElement('button');
    doneBtn.className = 'btn small complete';
    doneBtn.textContent = todo.done ? '✔' : '○';
    doneBtn.title = 'Marcar como completada';

    const text = document.createElement('div');
    text.className = 'todo-text' + (todo.done ? ' completed' : '');
    text.textContent = todo.text;

    left.appendChild(doneBtn);
    left.appendChild(text);

    const btns = document.createElement('div');
    btns.className = 'btns';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn';
    editBtn.textContent = 'Editar';

    const delBtn = document.createElement('button');
    delBtn.className = 'btn';
    delBtn.textContent = 'Eliminar';

    btns.appendChild(editBtn);
    btns.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(btns);

    // Handlers
    doneBtn.addEventListener('click', () => toggleDone(todo.id));
    delBtn.addEventListener('click', () => removeTodo(todo.id));
    editBtn.addEventListener('click', () => startEdit(todo.id, text, li));

    listEl.appendChild(li);
  });
  updateCount();
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const todo = { id: Date.now().toString(), text: trimmed, done: false };
  todos.unshift(todo);
  save();
  render();
}

function toggleDone(id) {
  const t = todos.find(x => x.id === id);
  if (!t) return;
  t.done = !t.done;
  save();
  render();
}

function removeTodo(id) {
  todos = todos.filter(x => x.id !== id);
  save();
  render();
}

function startEdit(id, textEl, li) {
  const t = todos.find(x => x.id === id);
  if (!t) return;
  // Reemplazar el texto por un input
  const inputEdit = document.createElement('input');
  inputEdit.className = 'edit-input';
  inputEdit.value = t.text;
  textEl.replaceWith(inputEdit);
  inputEdit.focus();

  // Cambiar botones a "Guardar" y "Cancelar"
  const btns = li.querySelector('.btns');
  btns.innerHTML = '';

  const saveBtn = document.createElement('button');
  saveBtn.className = 'btn';
  saveBtn.textContent = 'Guardar';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'btn';
  cancelBtn.textContent = 'Cancelar';

  btns.appendChild(saveBtn);
  btns.appendChild(cancelBtn);

  function finishSave() {
    const val = inputEdit.value.trim();
    if (val) {
      t.text = val;
      save();
    }
    render();
  }

  saveBtn.addEventListener('click', finishSave);
  cancelBtn.addEventListener('click', render);

  inputEdit.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') finishSave();
    if (e.key === 'Escape') render();
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTodo(input.value);
  input.value = '';
  input.focus();
});

clearCompletedBtn.addEventListener('click', () => {
  todos = todos.filter(t => !t.done);
  save();
  render();
});

clearAllBtn.addEventListener('click', () => {
  if (!confirm('¿Borrar todas las tareas?')) return;
  todos = [];
  save();
  render();
});

// Inicialización
load();
render();

// Export para pruebas manuales en consola (opcional)
window.TODOS = {get:() => todos, save, load, render};
