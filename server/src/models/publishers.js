// In-memory model for Publishers
const publishers = [];
let nextId = 1;

function listAll() {
  return publishers;
}

function getById(id) {
  return publishers.find((p) => p.id === id) || null;
}

function create({ name }) {
  const publisher = { id: nextId++, name };
  publishers.push(publisher);
  return publisher;
}

module.exports = { listAll, getById, create };
