const express = require('express');
const {
  getEvents,
  saveEvent,
  getSavedEvents,
  removeSavedEvent,
} = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getEvents);
router.get('/saved', protect, getSavedEvents);
router.post('/save/:eventId', protect, saveEvent);
router.delete('/save/:eventId', protect, removeSavedEvent);

module.exports = router;
