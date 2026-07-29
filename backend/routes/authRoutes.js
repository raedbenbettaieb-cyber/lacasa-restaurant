const express = require('express');
const router = express.Router();
const { adminLogin, getAdmins, createAdmin } = require('../controllers/authController');
const { protectAdmin } = require('../middleware/auth');

router.post('/login', adminLogin);
router.get('/admins', protectAdmin, getAdmins);
router.post('/admins', protectAdmin, createAdmin);

module.exports = router;