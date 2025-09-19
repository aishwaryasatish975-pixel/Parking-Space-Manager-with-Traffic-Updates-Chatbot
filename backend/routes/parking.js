const express = require('express');
const { getSpots, bookSpot, freeSpot } = require('../controllers/parkingController');

const router = express.Router();

router.get('/', getSpots);
router.post('/book/:id', bookSpot);
router.post('/free/:id', freeSpot);

module.exports = router;
