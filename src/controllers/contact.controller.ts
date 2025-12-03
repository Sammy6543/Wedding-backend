import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ContactMessageModel } from '../models/ContactMessage';

export const submitContact = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  const record = await ContactMessageModel.create(req.body);
  res.status(201).json({ success: true, data: record });
});

export const listMessages = asyncHandler(async (_req: Request, res: Response) => {
  const messages = await ContactMessageModel.find().sort({ createdAt: -1 });
  res.json({ success: true, data: messages });
});

export const updateMessageStatus = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const record = await ContactMessageModel.findByIdAndUpdate(id, { status }, { new: true });
  res.json({ success: true, data: record });
});

