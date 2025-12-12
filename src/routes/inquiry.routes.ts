import { Router } from 'express';
import { InquiryController } from '../controllers/inquiry.controller';
import { validate } from '../middleware/validate';
import {
  createInquirySchema,
  updateInquirySchema,
  idParamSchema,
} from '../validators/inquiry.validator';

const router = Router();

// Create a new inquiry
router.post('/', validate(createInquirySchema, 'body'), InquiryController.create);

// Get all inquiries
router.get('/', InquiryController.getAll);

// Get inquiry by ID
router.get('/:id', validate(idParamSchema, 'params'), InquiryController.getById);

// Update inquiry
router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(updateInquirySchema, 'body'),
  InquiryController.update
);

// Delete inquiry
router.delete('/:id', validate(idParamSchema, 'params'), InquiryController.delete);

export default router;

