function methodNotAllowed(allowed) {
  return (req, res) => {
    res
      .status(405)
      .set('Allow', allowed.join(', '))
      .json({ error: { status: 405, message: 'Method not allowed' } });
  };
}

module.exports = methodNotAllowed;
