const books = require('../models/books.model');

function sendNotFound(res) {
  res.status(404).json({ error: { status: 404, message: 'Book not found' } });
}

async function list(req, res) {
  const data = await books.findAll(req.query.author);
  res.json({ count: data.length, data });
}

async function getOne(req, res) {
  const book = await books.findById(req.params.id);
  if (!book) {
    return sendNotFound(res);
  }
  res.json({ data: book });
}

async function create(req, res) {
  const book = await books.create(req.body);
  res.status(201).set('Location', `/api/books/${book.id}`).json({ data: book });
}

async function replace(req, res) {
  const book = await books.replace(req.params.id, req.body);
  if (!book) {
    return sendNotFound(res);
  }
  res.json({ data: book });
}

async function update(req, res) {
  const book = await books.update(req.params.id, req.body);
  if (!book) {
    return sendNotFound(res);
  }
  res.json({ data: book });
}

async function remove(req, res) {
  const removed = await books.remove(req.params.id);
  if (!removed) {
    return sendNotFound(res);
  }
  res.status(204).end();
}

module.exports = { list, getOne, create, replace, update, remove };
