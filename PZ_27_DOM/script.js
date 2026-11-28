const heading = document.querySelector('#page-title');
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const stats = document.querySelector('#stats');
const error = document.querySelector('#error');

heading.textContent = 'Мой менеджер учебных задач';
const initialTasks = list.querySelectorAll('.task');
console.log('Исходных задач:', initialTasks.length);
let nextId = initialTasks.length + 1;
initialTasks.forEach((task, index) => { task.dataset.id = index + 1; });

function updateStats() {
    const total = list.querySelectorAll('.task').length;
    const done = list.querySelectorAll('.task.done').length;
    stats.textContent = `Всего: ${total}. Выполнено: ${done}. Осталось: ${total - done}.`;
}

function createTask(title) {
    const task = document.createElement('li');
    task.className = 'task';
    task.dataset.id = nextId++;
    const text = document.createElement('span');
    text.className = 'task__text';
    text.textContent = title;
    task.append(text);
    const actions = document.createElement('div');
    actions.className = 'task__actions';
    for (const [action, label] of [['toggle','Готово'], ['up','Наверх'], ['remove','Удалить']]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.action = action;
        button.textContent = label;
        actions.append(button);
    }
    task.append(actions);
    return task;
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) {
        error.textContent = 'Введите название задачи.';
        return;
    }
    list.append(createTask(title));
    input.value = '';
    error.textContent = '';
    updateStats();
});

list.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const task = button.closest('.task');
    if (button.dataset.action === 'toggle') task.classList.toggle('done');
    if (button.dataset.action === 'up') list.prepend(task);
    if (button.dataset.action === 'remove') task.remove();
    updateStats();
});

updateStats();
