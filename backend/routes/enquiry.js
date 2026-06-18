const express = require('express');
const validateEnquiry = require('../middleware/validateEnquiry');
const { createEnquiry } = require('../controllers/enquiryController');

const router = express.Router();

// POST /api/enquiry
router.post('/enquiry', validateEnquiry, createEnquiry);

module.exports = router;
