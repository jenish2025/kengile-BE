import { Request, Response, NextFunction } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { inquiries } from '../db/schema';
import { CreateInquiryInput, UpdateInquiryInput } from '../validators/inquiry.validator';

export class InquiryController {
  // Create a new inquiry
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const inquiryData: CreateInquiryInput = req.body;

      const [newInquiry] = await db
        .insert(inquiries)
        .values({
          ...inquiryData,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();

      res.status(201).json({
        success: true,
        message: 'Inquiry created successfully',
        data: newInquiry,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all inquiries
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const allInquiries = await db.select().from(inquiries).orderBy(inquiries.createdAt);

      res.status(200).json({
        success: true,
        message: 'Inquiries retrieved successfully',
        data: allInquiries,
        count: allInquiries.length,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get inquiry by ID
  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);

      const [inquiry] = await db.select().from(inquiries).where(eq(inquiries.id, id));

      if (!inquiry) {
        return res.status(404).json({
          success: false,
          message: 'Inquiry not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Inquiry retrieved successfully',
        data: inquiry,
      });
    } catch (error) {
      next(error);
    }
  }

  // Update inquiry
  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);
      const updateData: UpdateInquiryInput = req.body;

      const [updatedInquiry] = await db
        .update(inquiries)
        .set({
          ...updateData,
          updatedAt: new Date(),
        })
        .where(eq(inquiries.id, id))
        .returning();

      if (!updatedInquiry) {
        return res.status(404).json({
          success: false,
          message: 'Inquiry not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Inquiry updated successfully',
        data: updatedInquiry,
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete inquiry
  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id);

      const [deletedInquiry] = await db
        .delete(inquiries)
        .where(eq(inquiries.id, id))
        .returning();

      if (!deletedInquiry) {
        return res.status(404).json({
          success: false,
          message: 'Inquiry not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Inquiry deleted successfully',
        data: deletedInquiry,
      });
    } catch (error) {
      next(error);
    }
  }
}

