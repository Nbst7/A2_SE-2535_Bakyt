function getInfo(req, res) {
  res.json({
    data: {
      name: 'Nurzhan Bakyt',
      group: 'SE-2535',
      variant: 1,
      resource: 'books',
      endpoints: [
        'GET /',
        'GET /api/books',
        'GET /api/books/:id',
        'POST /api/books',
        'PUT /api/books/:id',
        'PATCH /api/books/:id',
        'DELETE /api/books/:id',
      ],
    },
  });
}

module.exports = { getInfo };
