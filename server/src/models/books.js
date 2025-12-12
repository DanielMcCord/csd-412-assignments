// In-memory model for Books
const books = [];
let nextId = 1;

function listAll() {
  return books;
}

function getById(id) {
  return books.find((b) => b.id === id) || null;
}

function create({ title, authorId, publisherId }) {
  const book = { id: nextId++, title, authorId, publisherId };
  books.push(book);
  return book;
}

module.exports = { listAll, getById, create };
