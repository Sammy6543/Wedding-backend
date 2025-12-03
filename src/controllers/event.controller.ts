import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { EventModel } from '../models/Event';

export const listEvents = asyncHandler(async (req: Request, res: Response) => {
  const isPublicOnly = req.query.public === 'true';
  const filter = isPublicOnly ? { isPublic: true } : {};
  const events = await EventModel.find(filter).sort({ order: 1, startDate: 1 });
  res.json({ success: true, data: events });
});

export const createEvent = asyncHandler(async (req: Request, res: Response) => {
  const { title, startDate, location } = req.body;
  if (!title || !startDate || !location) {
    return res.status(400).json({ success: false, message: 'Missing event fields' });
  }
  const event = await EventModel.create(req.body);
  res.status(201).json({ success: true, data: event });
});

export const updateEvent = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const event = await EventModel.findByIdAndUpdate(id, req.body, { new: true });
  if (!event) {
    return res.status(404).json({ success: false, message: 'Event not found' });
  }
  res.json({ success: true, data: event });
});

export const deleteEvent = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  await EventModel.findByIdAndDelete(id);
  res.json({ success: true });
});

