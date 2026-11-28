// Elementos do formulário
const bookForm = document.getElementById('book-form');
const bookId = document.getElementById('book-id');
const bookTitle = document.getElementById('book-title');
const bookAuthor = document.getElementById('book-author');
const bookYear = document.getElementById('book-year');
const bookRead = document.getElementById('book-read');
const bookSubmit = document.getElementById('book-submit');
const booksList = document.getElementById('books-list');

// Carrega e exibe todos os livros
async function loadBooks() {
    try {
        const books = await api.getAll('books');

        booksList.innerHTML = '';

        if (books.length === 0) {
            booksList.innerHTML = '<p>Nenhum livro cadastrado.</p>';
            return;
        }

        books.forEach(book => {
            const record = document.createElement('article');
            record.className = 'record';

            const title = document.createElement('h3');
            title.textContent = book.title;

            const author = document.createElement('p');
            author.textContent = `Autor: ${book.author}`;

            const year = document.createElement('p');
            year.textContent = book.publishedYear
                ? `Ano de publicação: ${book.publishedYear}`
                : 'Ano de publicação não informado';

            const status = document.createElement('p');
            status.textContent = book.read
                ? 'Status: Lido'
                : 'Status: Não lido';

            const actions = document.createElement('div');
            actions.className = 'record-actions';

            const editButton = document.createElement('button');
            editButton.className = 'edit-button';
            editButton.textContent = 'Editar';
            editButton.addEventListener('click', () => editBook(book.id));

            const statusButton = document.createElement('button');
            statusButton.className = 'status-button';
            statusButton.textContent = book.read
                ? 'Marcar como não lido'
                : 'Marcar como lido';
            statusButton.addEventListener('click', () =>
                toggleBookStatus(book)
            );

            const deleteButton = document.createElement('button');
            deleteButton.className = 'delete-button';
            deleteButton.textContent = 'Excluir';
            deleteButton.addEventListener('click', () => deleteBook(book.id));

            actions.append(editButton, statusButton, deleteButton);
            record.append(title, author, year, status, actions);

            booksList.appendChild(record);
        });

    } catch (error) {
        showFeedback(error.message, true);
    }
}

// Cadastra ou substitui um livro
bookForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const data = {
        title: bookTitle.value.trim(),
        author: bookAuthor.value.trim(),
        publishedYear: bookYear.value
            ? Number(bookYear.value)
            : undefined,
        read: bookRead.checked
    };

    try {
        if (bookId.value) {
            await api.replace('books', bookId.value, data);
            showFeedback('Livro atualizado com sucesso!');
        } else {
            await api.create('books', data);
            showFeedback('Livro cadastrado com sucesso!');
        }

        resetBookForm();
        await loadBooks();

    } catch (error) {
        showFeedback(error.message, true);
    }
});

// Carrega os dados de um livro no formulário
async function editBook(id) {
    try {
        const book = await api.getOne('books', id);

        bookId.value = book.id;
        bookTitle.value = book.title;
        bookAuthor.value = book.author;
        bookYear.value = book.publishedYear || '';
        bookRead.checked = book.read;

        bookSubmit.textContent = 'Salvar alterações';

        bookForm.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        showFeedback(error.message, true);
    }
}

// Atualiza parcialmente o status de leitura
async function toggleBookStatus(book) {
    try {
        await api.update('books', book.id, {
            read: !book.read
        });

        showFeedback('Status de leitura atualizado!');
        await loadBooks();

    } catch (error) {
        showFeedback(error.message, true);
    }
}

// Exclui um livro
async function deleteBook(id) {
    const confirmed = confirm('Deseja realmente excluir este livro?');

    if (!confirmed) return;

    try {
        await api.remove('books', id);

        showFeedback('Livro excluído com sucesso!');
        await loadBooks();

        if (bookId.value === id) {
            resetBookForm();
        }

    } catch (error) {
        showFeedback(error.message, true);
    }
}

// Limpa o formulário
function resetBookForm() {
    bookForm.reset();
    bookId.value = '';
    bookSubmit.textContent = 'Cadastrar livro';
}
