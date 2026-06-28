const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const guest = require('../middleware/guest');
const { registerValidation, handleValidationErrors } = require('../middleware/validation');

router.get('/login', guest, authController.loginGet);
router.post('/login', guest, authController.loginPost);
router.get('/register', guest, authController.registerGet);
router.post('/register', guest, registerValidation, handleValidationErrors, authController.registerPost);
router.get('/logout', authController.logout);
module.exports = router;
