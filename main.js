// // Do your work here...
// console.log('Hello, world!');

// Data storage
let books = JSON.parse(localStorage.getItem('books')) || [];

// Save books to localStorage
function saveBooks() {
  localStorage.setItem('books', JSON.stringify(books));
}

// Update submit button text based on checkbox
function updateSubmitText() {
  const isComplete = document.getElementById('bookFormIsComplete').checked;
  const span = document.querySelector('#bookFormSubmit span');
  span.textContent = isComplete ? 'Selesai dibaca' : 'Belum selesai dibaca';
}

// Render all books
function renderBooks() {
  const incompleteList = document.getElementById('incompleteBookList');
  const completeList = document.getElementById('completeBookList');

  const incompleteBooks = books.filter(book => !book.isComplete);
  const completeBooks = books.filter(book => book.isComplete);

  renderBookList(incompleteList, incompleteBooks, 'Belum ada buku yang belum selesai dibaca');
  renderBookList(completeList, completeBooks, 'Belum ada buku yang sudah selesai dibaca');
}

// Render filtered books for search
function renderFilteredBooks(filteredBooks) {
  const incompleteList = document.getElementById('incompleteBookList');
  const completeList = document.getElementById('completeBookList');

  const incompleteBooks = filteredBooks.filter(book => !book.isComplete);
  const completeBooks = filteredBooks.filter(book => book.isComplete);

  renderBookList(incompleteList, incompleteBooks, 'Tidak ada buku yang cocok dengan pencarian');
  renderBookList(completeList, completeBooks, 'Tidak ada buku yang cocok dengan pencarian');
}

// Helper function to render a book list
function renderBookList(container, bookList, emptyMessage) {
  container.innerHTML = '';

  if (bookList.length === 0) {
    container.innerHTML = `<div class="empty-state">${emptyMessage}</div>`;
  } else {
    bookList.forEach(book => {
      const item = createBookItem(book);
      container.appendChild(item);
    });
  }
}

// Create book item element
function createBookItem(book) {
  const div = document.createElement('div');
  div.className = 'book-item';
  div.setAttribute('data-bookid', book.id);
  div.setAttribute('data-testid', 'bookItem');
  div.innerHTML = `
    <h3 data-testid="bookItemTitle">${book.title}</h3>
    <div class="book-meta">
      <p class="book-author" data-testid="bookItemAuthor">Penulis: ${book.author}</p>
      <span class="book-year" data-testid="bookItemYear">Tahun: ${book.year}</span>
    </div>
    <div class="book-actions">
      <button class="complete-btn" data-testid="bookItemIsCompleteButton">${book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca'}</button>
      <button class="delete-btn" data-testid="bookItemDeleteButton">Hapus Buku</button>
      <button class="edit-btn" data-testid="bookItemEditButton">Edit Buku</button>
    </div>
  `;

  // Add event listeners
  const completeBtn = div.querySelector('.complete-btn');
  const deleteBtn = div.querySelector('.delete-btn');
  const editBtn = div.querySelector('.edit-btn');

  completeBtn.addEventListener('click', () => toggleComplete(book.id));
  deleteBtn.addEventListener('click', () => deleteBook(book.id));
  editBtn.addEventListener('click', () => editBook(book.id));

  return div;
}

// Toggle complete status
function toggleComplete(id) {
  const book = books.find(b => b.id === id);
  book.isComplete = !book.isComplete;
  saveBooks();
  renderBooks();
}

// Delete book
function deleteBook(id) {
  const index = books.findIndex(b => b.id === id);
  books.splice(index, 1);
  saveBooks();
  renderBooks();
}

// Edit book - populate form
function editBook(id) {
  const book = books.find(b => b.id === id);
  document.getElementById('bookFormTitle').value = book.title;
  document.getElementById('bookFormAuthor').value = book.author;
  document.getElementById('bookFormYear').value = book.year;
  document.getElementById('bookFormIsComplete').checked = book.isComplete;
  updateSubmitText();

  const submitBtn = document.getElementById('bookFormSubmit');
  submitBtn.innerHTML = 'Update Buku';
  submitBtn.dataset.editing = id;
}

// Add new book
function addBook(title, author, year, isComplete) {
  const id = Date.now().toString();
  books.push({ id, title, author, year: parseInt(year), isComplete });
  saveBooks();
  renderBooks();
}

// Update existing book
function updateBook(id, title, author, year, isComplete) {
  const book = books.find(b => b.id === id);
  book.title = title;
  book.author = author;
  book.year = parseInt(year);
  book.isComplete = isComplete;
  saveBooks();
  renderBooks();
}

// Form submit event
document.getElementById('bookForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('bookFormTitle').value;
  const author = document.getElementById('bookFormAuthor').value;
  const year = document.getElementById('bookFormYear').value;
  const isComplete = document.getElementById('bookFormIsComplete').checked;
  const submitBtn = document.getElementById('bookFormSubmit');

  if (submitBtn.dataset.editing) {
    updateBook(submitBtn.dataset.editing, title, author, year, isComplete);
    submitBtn.innerHTML = 'Masukkan Buku ke rak <span>Belum selesai dibaca</span>';
    delete submitBtn.dataset.editing;
  } else {
    addBook(title, author, year, isComplete);
  }

  e.target.reset();
  updateSubmitText();
});

// Checkbox change event
document.getElementById('bookFormIsComplete').addEventListener('change', updateSubmitText);

// Search form submit
document.getElementById('searchBook').addEventListener('submit', (e) => {
  e.preventDefault();
  const query = document.getElementById('searchBookTitle').value.toLowerCase();
  if (query === '') {
    renderBooks();
  } else {
    const filtered = books.filter(book => book.title.toLowerCase().includes(query));
    renderFilteredBooks(filtered);
  }
});

// Initial render
renderBooks();
