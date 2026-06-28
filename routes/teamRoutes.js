const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const teamController = require('../controllers/teamController');

router.get('/', auth, teamController.index);
router.post('/', auth, teamController.create);

module.exports = router;
