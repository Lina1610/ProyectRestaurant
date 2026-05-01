const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');

router.get('/', reservationController.getAll);
router.get('/:id', reservationController.getById);
router.post('/', reservationController.create);
router.patch('/:id', reservationController.updateStatus);
router.post('/:id/cancel', reservationController.cancel);

module.exports = router;