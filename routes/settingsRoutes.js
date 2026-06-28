const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const settingsController = require('../controllers/settingsController');
router.get('/', auth, settingsController.index);
router.put('/', auth, settingsController.update);
module.exports = router;
