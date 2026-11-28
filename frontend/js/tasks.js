// Elementos do formulário
const taskForm = document.getElementById('task-form');
const taskId = document.getElementById('task-id');
const taskTitle = document.getElementById('task-title');
const taskDescription = document.getElementById('task-description');
const taskCompleted = document.getElementById('task-completed');
const taskSubmit = document.getElementById('task-submit');
const tasksList = document.getElementById('tasks-list');

// Carrega e exibe todas as tarefas
async function loadTasks() {
    try {
        const tasks = await api.getAll('tasks');

        tasksList.innerHTML = '';

        if (tasks.length === 0) {
            tasksList.innerHTML = '<p>Nenhuma tarefa cadastrada.</p>';
            return;
        }

        tasks.forEach(task => {
            const record = document.createElement('article');
            record.className = 'record';

            const title = document.createElement('h3');
            title.textContent = task.title;

            const description = document.createElement('p');
            description.textContent = task.description || 'Sem descrição';

            const status = document.createElement('p');
            status.textContent = task.completed
                ? 'Status: Concluída'
                : 'Status: Pendente';

            const actions = document.createElement('div');
            actions.className = 'record-actions';

            const editButton = document.createElement('button');
            editButton.className = 'edit-button';
            editButton.textContent = 'Editar';
            editButton.addEventListener('click', () => editTask(task.id));

            const statusButton = document.createElement('button');
            statusButton.className = 'status-button';
            statusButton.textContent = task.completed
                ? 'Marcar como pendente'
                : 'Concluir';
            statusButton.addEventListener('click', () =>
                toggleTaskStatus(task)
            );

            const deleteButton = document.createElement('button');
            deleteButton.className = 'delete-button';
            deleteButton.textContent = 'Excluir';
            deleteButton.addEventListener('click', () => deleteTask(task.id));

            actions.append(editButton, statusButton, deleteButton);
            record.append(title, description, status, actions);

            tasksList.appendChild(record);
        });

    } catch (error) {
        showFeedback(error.message, true);
    }
}

// Cadastra ou substitui uma tarefa
taskForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const data = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        completed: taskCompleted.checked
    };

    try {
        if (taskId.value) {
            await api.replace('tasks', taskId.value, data);
            showFeedback('Tarefa atualizada com sucesso!');
        } else {
            await api.create('tasks', data);
            showFeedback('Tarefa cadastrada com sucesso!');
        }

        resetTaskForm();
        await loadTasks();

    } catch (error) {
        showFeedback(error.message, true);
    }
});

// Carrega os dados de uma tarefa no formulário
async function editTask(id) {
    try {
        const task = await api.getOne('tasks', id);

        taskId.value = task.id;
        taskTitle.value = task.title;
        taskDescription.value = task.description || '';
        taskCompleted.checked = task.completed;

        taskSubmit.textContent = 'Salvar alterações';

        taskForm.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        showFeedback(error.message, true);
    }
}

// Atualiza parcialmente o status da tarefa
async function toggleTaskStatus(task) {
    try {
        await api.update('tasks', task.id, {
            completed: !task.completed
        });

        showFeedback('Status atualizado com sucesso!');
        await loadTasks();

    } catch (error) {
        showFeedback(error.message, true);
    }
}

// Exclui uma tarefa
async function deleteTask(id) {
    const confirmed = confirm('Deseja realmente excluir esta tarefa?');

    if (!confirmed) return;

    try {
        await api.remove('tasks', id);

        showFeedback('Tarefa excluída com sucesso!');
        await loadTasks();

        if (taskId.value === id) {
            resetTaskForm();
        }

    } catch (error) {
        showFeedback(error.message, true);
    }
}

// Limpa o formulário
function resetTaskForm() {
    taskForm.reset();
    taskId.value = '';
    taskSubmit.textContent = 'Cadastrar tarefa';
}
