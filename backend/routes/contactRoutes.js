const express = require('express');
const router = express.Router();
const prisma = require('../config/db');

router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    await prisma.contact.create({
      data: { name, email, subject, message }
    });
    res.status(201).json({ message: 'Message envoyé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;