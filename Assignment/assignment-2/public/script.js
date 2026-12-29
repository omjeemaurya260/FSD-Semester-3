const API_URL = '/api/books';

const bookForm = document.getElementById('book-form');
const bookIdInput = document.getElementById('book-id');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const yearInput = document.getElementById('year');

const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const tableBody = document.getElementById('books-table-body');
const statusMessage = document.getElementById('status-message');
const bookCount = document.getElementById('book-count');

document.addEventListener('DOMContentLoaded', () => fetchBooks());

async function fetchBooks() {
    try {
        const response = await fetch(API_URL);
        const books = await readResponse(response);
        renderTable(books);
    } catch (error) {
        showStatus(error.message, true);
    }
}

function renderTable(books) {
    tableBody.innerHTML = '';
    bookCount.textContent = `${books.length} ${books.length === 1 ? 'book' : 'books'}`;

    if (books.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 5;
        cell.className = 'empty-state';
        cell.textContent = 'Your collection is empty. Add your first book above.';
        row.appendChild(cell);
        tableBody.appendChild(row);
        return;
    }

    books.forEach((book) => {
        const tr = document.createElement('tr');
        for (const value of [book.id, book.title, book.author, book.year]) {
            const cell = document.createElement('td');
            cell.textContent = value;
            tr.appendChild(cell);
        }
        const actions = document.createElement('td');
        actions.className = 'action-cells';
        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.className = 'btn btn-edit';
        editButton.textContent = 'Edit';
        editButton.dataset.action = 'edit';
        editButton.dataset.id = book.id;
        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'btn btn-delete';
        deleteButton.textContent = 'Delete';
        deleteButton.dataset.action = 'delete';
        deleteButton.dataset.id = book.id;
        actions.append(editButton, deleteButton);
        tr.appendChild(actions);
        tableBody.appendChild(tr);
    });
}

bookForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = bookIdInput.value;
    const bookData = {
        title: titleInput.value.trim(),
        author: authorInput.value.trim(),
        year: yearInput.value.trim()
    };

    try {
        const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookData)
        });
        const savedBook = await readResponse(response);
        resetForm();
        showStatus(`“${savedBook.title}” ${id ? 'updated' : 'added'} successfully.`);
        await fetchBooks();
    } catch (error) {
        showStatus(error.message, true);
    }
});

tableBody.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === 'edit') {
        try {
            const response = await fetch(`${API_URL}/${id}`);
            const book = await readResponse(response);
            startEdit(book);
        } catch (error) {
            showStatus(error.message, true);
        }
    } else if (button.dataset.action === 'delete') {
        await deleteBook(id);
    }
});

function startEdit(book) {
    bookIdInput.value = book.id;
    titleInput.value = book.title;
    authorInput.value = book.author;
    yearInput.value = book.year;
    formTitle.textContent = 'Edit book';
    submitBtn.textContent = 'Update book';
    cancelBtn.classList.remove('hidden');
    titleInput.focus();
}

cancelBtn.addEventListener('click', resetForm);

function resetForm() {
    bookIdInput.value = '';
    bookForm.reset();
    formTitle.textContent = 'Add a book';
    submitBtn.textContent = 'Save book';
    cancelBtn.classList.add('hidden');
}

async function deleteBook(id) {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        const result = await readResponse(response);
        showStatus(result.message);
        await fetchBooks();
    } catch (error) {
        showStatus(error.message, true);
    }
}

async function readResponse(response) {
    const body = await response.json();
    if (!response.ok) throw new Error(body.message || 'The request failed.');
    return body;
}

function showStatus(message, isError = false) {
    statusMessage.textContent = message;
    statusMessage.classList.toggle('error', isError);
}