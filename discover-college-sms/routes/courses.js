const express = require('express');
const router = express.Router();

// Dummy courses route example
router.get('/', (req, res) => {
    res.json([{ id: 1, course_name: 'B.A. English' }, { id: 2, course_name: 'B.Sc Mathematics' }]);
});

module.exports = router;
