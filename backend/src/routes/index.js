const express = require('express');
const router = express.Router();

router.use('/menu', require('./menu'));
router.use('/reservations', require('./reservations'));

module.exports = router;