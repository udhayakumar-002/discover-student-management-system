const express = require('express');
const router = express.Router();

// Dummy authentication stub
router.post('/login', (req, res) => {
    res.json({ token: 'dummy-token' });
});

module.exports = router;
