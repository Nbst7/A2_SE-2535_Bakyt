function sendBadRequest(res, message, details) {
  res.status(400).json({ error: { status: 400, message, details } });
}

function validate(rules, options) {
  return (req, res, next) => {
    const { body } = req;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendBadRequest(res, 'Request body must be a JSON object');
    }
    const errors = rules(body, options);
    if (errors.length > 0) {
      return sendBadRequest(res, 'Validation failed', errors);
    }
    next();
  };
}

module.exports = validate;
