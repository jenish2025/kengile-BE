import { z } from 'zod';

export const createInquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(255, 'Name is too long'),
  email: z.string().email('Invalid email address').max(255, 'Email is too long'),
  mobile: z
    .string()
    .min(10, 'Mobile number must be at least 10 digits')
    .max(20, 'Mobile number is too long')
    .regex(/^[0-9+\-\s()]+$/, 'Invalid mobile number format'),
  description: z
    .union([
      z.string().min(10, 'Description must be at least 10 characters if provided'),
      z.literal('').transform(() => undefined),
    ])
    .optional(),
});

export const updateInquirySchema = z.object({
  name: z.string().min(2).max(255).optional(),
  email: z.string().email().max(255).optional(),
  mobile: z.string().min(10).max(20).regex(/^[0-9+\-\s()]+$/).optional(),
  description: z.string().min(10, 'Description must be at least 10 characters').optional().nullable(),
});

export const idParamSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID must be a number'),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type UpdateInquiryInput = z.infer<typeof updateInquirySchema>;

