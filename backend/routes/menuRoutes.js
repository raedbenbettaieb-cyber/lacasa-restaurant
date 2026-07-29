const express = require('express');
const router = express.Router();
const { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem } = require('../controllers/menuController');
const { protectAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getMenuItems);
router.post('/', protectAdmin, upload.single('image'), createMenuItem);
router.put('/:id', protectAdmin, upload.single('image'), updateMenuItem);
router.delete('/:id', protectAdmin, deleteMenuItem);

module.exports = router;