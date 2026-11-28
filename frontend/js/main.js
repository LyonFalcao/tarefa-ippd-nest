// Elementos de navegação
const btnTasks = document.getElementById('btn-tasks');
const btnBooks = document.getElementById('btn-books');

// Seções
const tasksSection = document.getElementById('tasks-section');
const booksSection = document.getElementById('books-section');

// Área de feedback
const feedback = document.getElementById('feedback');

// Alterna entre as seções
function showSection(section) {
    const showTasks = section === 'tasks';

    tasksSection.hidden = !showTasks;
    booksSection.hidden = showTasks;

    btnTasks.classList.toggle('active', showTasks);
    btnBooks.classList.toggle('active', !showTasks);

    feedback.textContent = '';
}

// Navegação
btnTasks.addEventListener('click', () => {
    showSection('tasks');
    loadTasks();
});

btnBooks.addEventListener('click', () => {
    showSection('books');
    loadBooks();
});

// Exibe mensagens de sucesso ou erro
function showFeedback(message, isError = false) {
    feedback.textContent = message;

    feedback.style.color = isError ? '#c0392b' : '#32845a';
    feedback.style.backgroundColor = isError ? '#fce4e4' : '#e2f5e9';

    // Remove a mensagem após 4 segundos
    setTimeout(() => {
        feedback.textContent = '';
        feedback.style.backgroundColor = '';
    }, 4000);
}

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', () => {
    showSection('tasks');
    loadTasks();
});
