// In-memory model for Authors
const authors = [];
let nextId = 1;

function listAll() {
  return authors;
}

function getById(id) {
  return authors.find((a) => a.id === id) || null;
}

function create({ name }) {
  const author = { id: nextId++, name };
  authors.push(author);
  return author;
}

module.exports = { listAll, getById, create };
