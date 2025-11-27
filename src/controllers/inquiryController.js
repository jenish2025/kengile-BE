const Inquiry = require('../models/Inquiry');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');

/**
 * @desc    Create a new inquiry
 * @route   POST /api/inquiries
 * @access  Public
 */
const createInquiry = asyncHandler(async (req, res) => {
  const { name, email, phoneNumber, description } = req.body;

  // Check if inquiry with same email already exists recently (within 1 hour)
  const existingInquiry = await Inquiry.findOne({
    email,
    createdAt: { $gte: new Date(Date.now() - 60 * 60 * 1000) }
  });

  if (existingInquiry) {
    throw new ApiError(
      429,
      'An inquiry from this email was already submitted recently. Please try again later.'
    );
  }

  // Create inquiry
  const inquiry = await Inquiry.create({
    name,
    email,
    phoneNumber,
    description
  });

  res.status(201).json(
    new ApiResponse(
      201,
      {
        inquiry: {
          id: inquiry._id,
          name: inquiry.name,
          email: inquiry.email,
          phoneNumber: inquiry.phoneNumber,
          description: inquiry.description,
          status: inquiry.status,
          createdAt: inquiry.createdAt
        }
      },
      'Inquiry submitted successfully. We will get back to you soon!'
    )
  );
});

/**
 * @desc    Get all inquiries
 * @route   GET /api/inquiries
 * @access  Public (should be protected in production)
 */
const getAllInquiries = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;

  const query = status ? { status } : {};
  
  const inquiries = await Inquiry.find(query)
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .exec();

  const count = await Inquiry.countDocuments(query);

  res.status(200).json(
    new ApiResponse(200, {
      inquiries,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    })
  );
});

/**
 * @desc    Get inquiry by ID
 * @route   GET /api/inquiries/:id
 * @access  Public (should be protected in production)
 */
const getInquiryById = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findById(req.params.id);

  if (!inquiry) {
    throw new ApiError(404, 'Inquiry not found');
  }

  res.status(200).json(new ApiResponse(200, { inquiry }));
});

module.exports = {
  createInquiry,
  getAllInquiries,
  getInquiryById
};
