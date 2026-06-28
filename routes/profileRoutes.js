const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const profileController = require('../controllers/profileController');
router.get('/', auth, profileController.show);
router.get('/edit', auth, profileController.edit);
router.put('/', auth, profileController.update);
module.exports = router;
