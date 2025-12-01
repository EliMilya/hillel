const urlParams = new URLSearchParams(window.location.search);
const taskId = parseInt(urlParams.get('id'));

const task = TASKS.find(t => t.id === taskId);

if (task) {
    document.getElementById('taskTitle').textContent = task.title;
    const statusElement = document.getElementById('taskStatus');
    statusElement.textContent = task.status === 'done' ? 'Виконано' : 'Очікує';
    statusElement.className = `task-status status-${task.status}`;
} else {
    document.getElementById('taskDetails').innerHTML = '<p>Задача не знайдена</p>';
}

document.getElementById('backButton').addEventListener('click', () => {
    history.back();
});