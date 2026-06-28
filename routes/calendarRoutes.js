const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const calendarController = require('../controllers/calendarController');

router.get('/', auth, calendarController.index);
router.get('/ics', auth, calendarController.ics);

module.exports = router;
