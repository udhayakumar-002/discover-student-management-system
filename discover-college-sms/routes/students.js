const express = require('express');
const router = express.Router();

// Dummy student route example
router.get('/', (req, res) => {
    res.json([{ id: 1, name: 'John Doe', email: 'john@example.com' }]);
});

module.exports = router;
