const express = require('express');
const controller = require('../controllers/books.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const { validateBook } = require('../models/books.model');

const router = express.Router();

router
  .route('/')
  .get(controller.list)
  .post(validate(validateBook), controller.create)
  .all(methodNotAllowed(['GET', 'POST']));

router
  .route('/:id')
  .get(controller.getOne)
  .put(validate(validateBook), controller.replace)
  .patch(validate(validateBook, { partial: true }), controller.update)
  .delete(controller.remove)
  .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

module.exports = router;
