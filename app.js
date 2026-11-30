const STORAGE_KEY = 'taskflow_tasks_v1';

const defaultTasks = [
  { _id: '1', title: 'Design System Architecture', description: 'Define data models, REST routes, and UI screens', priority: 'high', status: 'completed' },
  { _id: '2', title: 'Build Express & MongoDB API', description: 'Implement CRUD endpoints with validation', priority: 'high', status: 'completed' },
  { _id: '3', title: 'Deploy Full-Stack Application', description: 'Publish live demo and update README documentation', priority: 'medium', status: 'todo' }
];

function getTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTasks));
    return defaultTasks;
  }
  return JSON.parse(saved);
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  renderTasks();
}

document.getElementById('taskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const tasks = getTasks();
  tasks.unshift({
    _id: Date.now().toString(),
    title: document.getElementById('titleInput').value.trim(),
    description: document.getElementById('descInput').value.trim(),
    priority: document.getElementById('priorityInput').value,
    status: 'todo'
  });
  e.target.reset();
  saveTasks(tasks);
});

function toggleTask(id) {
  const tasks = getTasks().map((t) =>
    t._id === id ? { ...t, status: t.status === 'completed' ? 'todo' : 'completed' } : t
  );
  saveTasks(tasks);
}

function deleteTask(id) {
  const tasks = getTasks().filter((t) => t._id !== id);
  saveTasks(tasks);
}

function renderTasks() {
  const tasks = getTasks();
  document.getElementById('totalCount').textContent = tasks.length;
  document.getElementById('completedCount').textContent = tasks.filter((t) => t.status === 'completed').length;
  document.getElementById('pendingCount').textContent = tasks.filter((t) => t.status !== 'completed').length;

  const list = document.getElementById('taskList');
  if (!tasks.length) {
    list.innerHTML = `<p class="text-center text-sm text-slate-400 py-8">No tasks yet. Add one above!</p>`;
    return;
  }

  list.innerHTML = tasks.map((t) => `
    <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
      <div>
        <h3 class="font-semibold ${t.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-800'}">${t.title}</h3>
        ${t.description ? `<p class="text-xs text-slate-500 mt-0.5">${t.description}</p>` : ''}
        <span class="inline-block mt-2 text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 capitalize">${t.priority} • ${t.status}</span>
      </div>
      <div class="flex gap-2">
        <button onclick="toggleTask('${t._id}')" class="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 font-medium">
          ${t.status === 'completed' ? 'Undo' : 'Done'}
        </button>
        <button onclick="deleteTask('${t._id}')" class="text-xs px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-medium">
          Delete
        </button>
      </div>
    </div>
  `).join('');
}

renderTasks();
