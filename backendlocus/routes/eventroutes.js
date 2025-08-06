const router = require('express').Router();
const auth = require('../middlewares/auth.js');
const { createEvent, getAllEvents, updateEvent, deleteEvent } = require('../controllers/eventcontrollers');

router.get('/', getAllEvents);
router.post('/', auth, createEvent);
router.put('/:id', auth, updateEvent);
router.delete('/:id', auth, deleteEvent);

module.exports = router;
