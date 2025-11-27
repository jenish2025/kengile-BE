const express = require('express');
const router = express.Router();
const {
  createInquiry,
  getAllInquiries,
  getInquiryById
} = require('../controllers/inquiryController');
const { inquiryValidationRules } = require('../validators/inquiryValidator');
const validate = require('../middlewares/validate');

/**
 * @route   POST /api/inquiries
 * @desc    Create a new inquiry from landing page
 * @access  Public
 */
router.post('/', inquiryValidationRules(), validate, createInquiry);

/**
 * @route   GET /api/inquiries
 * @desc    Get all inquiries with pagination
 * @access  Public (should be protected in production)
 */
router.get('/', getAllInquiries);

/**
 * @route   GET /api/inquiries/:id
 * @desc    Get inquiry by ID
 * @access  Public (should be protected in production)
 */
router.get('/:id', getInquiryById);

module.exports = router;
