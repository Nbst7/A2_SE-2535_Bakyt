const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'books.json');
const MIN_YEAR = 1450;

const isText = (value) => typeof value === 'string' && value.trim() !== '';

const FIELDS = {
  title: { required: true, isValid: isText, message: 'title must be a non-empty string' },
  author: { required: true, isValid: isText, message: 'author must be a non-empty string' },
  year: {
    required: false,
    isValid: (value) =>
      Number.isInteger(value) && value >= MIN_YEAR && value <= new Date().getFullYear(),
    message: `year must be an integer from ${MIN_YEAR} to the current year`,
  },
  isRead: {
    required: false,
    isValid: (value) => typeof value === 'boolean',
    message: 'isRead must be a boolean',
  },
};

function validateBook(body, { partial = false } = {}) {
  const errors = [];
  for (const [name, rule] of Object.entries(FIELDS)) {
    if (body[name] === undefined) {
      if (rule.required && !partial) {
        errors.push(`${name} is required`);
      }
    } else if (!rule.isValid(body[name])) {
      errors.push(rule.message);
    }
  }
  return errors;
}

// Keeps only the fields of the variant, so id and dates from the client are ignored.
function pickFields(body) {
  const entries = Object.keys(FIELDS)
    .filter((name) => body[name] !== undefined)
    .map((name) => [name, body[name]]);
  return Object.fromEntries(entries);
}

async function writeAll(books) {
  await fs.writeFile(DATA_FILE, JSON.stringify(books, null, 2));
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error;
    }
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await writeAll([]);
    return [];
  }
}

// Changes run one at a time, so parallel requests cannot overwrite each other.
let queue = Promise.resolve();

function inQueue(task) {
  const result = queue.then(task);
  // The caller still receives the error; this only keeps the queue usable.
  queue = result.catch(() => {});
  return result;
}

async function findAll(author) {
  const books = await readAll();
  if (author === undefined) {
    return books;
  }
  const wanted = String(author).toLowerCase();
  return books.filter((book) => book.author.toLowerCase() === wanted);
}

async function findById(id) {
  const books = await readAll();
  return books.find((book) => book.id === id);
}

function create(body) {
  return inQueue(async () => {
    const books = await readAll();
    const now = new Date().toISOString();
    const book = { id: crypto.randomUUID(), ...pickFields(body), createdAt: now, updatedAt: now };
    books.push(book);
    await writeAll(books);
    return book;
  });
}

function change(id, buildBook) {
  return inQueue(async () => {
    const books = await readAll();
    const index = books.findIndex((book) => book.id === id);
    if (index === -1) {
      return null;
    }
    books[index] = { ...buildBook(books[index]), updatedAt: new Date().toISOString() };
    await writeAll(books);
    return books[index];
  });
}

function replace(id, body) {
  return change(id, (old) => ({ id: old.id, ...pickFields(body), createdAt: old.createdAt }));
}

function update(id, body) {
  return change(id, (old) => ({ ...old, ...pickFields(body) }));
}

function remove(id) {
  return inQueue(async () => {
    const books = await readAll();
    const rest = books.filter((book) => book.id !== id);
    if (rest.length === books.length) {
      return false;
    }
    await writeAll(rest);
    return true;
  });
}

module.exports = { validateBook, findAll, findById, create, replace, update, remove };
