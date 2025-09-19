const express = require('express');
const { getTrafficUpdate } = require('../controllers/chatbotController');

const router = express.Router();

router.post('/', getTrafficUpdate);

module.exports = router;
