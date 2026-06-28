const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const notificationController = require('../controllers/notificationController');
router.get('/', auth, notificationController.index);
router.post('/mark-all-read', auth, notificationController.markAllRead);
module.exports = router;
