const router = require('express').Router();
const auth = require('../middlewares/auth.js');
const { registerUser, getRegistrations } = require('../controllers/regiscontrollers');

router.post('/:eventId', auth, registerUser);
router.get('/:id/registrations', getRegistrations);

module.exports = router;
