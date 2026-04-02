const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking')
const Room = require('../models/Room')
const bookingController = require('../controllers/bookingController');
import authenticateToken from '../middleware/auth';

router.use(authenticateToken as any);

router.post('/', bookingController.createBooking);
router.delete('/:id', bookingController.deleteBooking);
router.get('/', bookingController.getUserBookings);

module.exports = router;
export {};