const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const apiController = require('../controllers/apiController');

router.get('/contacts', auth, apiController.listContacts);
router.get('/reminders', auth, apiController.listReminders);

module.exports = router;
