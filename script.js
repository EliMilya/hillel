const searchInput = document.getElementById('search');
const statusSelect = document.getElementById('status');
const taskList = document.getElementById('taskList');

function renderTasks() {
    const searchValue = searchInput.value.toLowerCase();
    const statusValue = statusSelect.value;

    const filteredTasks = TASKS.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchValue);
        const matchesStatus = statusValue === 'all' || task.status === statusValue;
        return matchesSearch && matchesStatus;
    });

    taskList.innerHTML = '';
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <div class="task-title">${task.title}</div>
            <span class="task-status status-${task.status}">${task.status === 'done' ? 'Виконано' : 'Очікує'}</span>
        `;
        li.addEventListener('click', () => {
            const url = new URL(window.location);
            url.searchParams.set('status', statusSelect.value);
            url.searchParams.set('search', searchInput.value);
            history.pushState(null, '', url);
            window.location.href = `task.html?id=${task.id}`;
        });
        taskList.appendChild(li);
    });
}

function updateFiltersFromURL() {
    const url = new URL(window.location);
    const status = url.searchParams.get('status');
    const search = url.searchParams.get('search');

    if (status) {
        statusSelect.value = status;
    }
    if (search) {
        searchInput.value = search;
    }
    renderTasks();
}

searchInput.addEventListener('input', () => {
    const url = new URL(window.location);
    url.searchParams.set('search', searchInput.value);
    url.searchParams.set('status', statusSelect.value);
    history.pushState(null, '', url);
    renderTasks();
});

statusSelect.addEventListener('change', () => {
    const url = new URL(window.location);
    url.searchParams.set('status', statusSelect.value);
    url.searchParams.set('search', searchInput.value);
    history.pushState(null, '', url);
    renderTasks();
});

window.addEventListener('popstate', updateFiltersFromURL);
updateFiltersFromURL();