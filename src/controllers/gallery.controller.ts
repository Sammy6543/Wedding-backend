import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { GalleryItemModel } from '../models/GalleryItem';

export const listGalleryItems = asyncHandler(async (_req: Request, res: Response) => {
  const items = await GalleryItemModel.find().sort({ order: 1 });
  res.json({ success: true, data: items });
});

export const createGalleryItem = asyncHandler(async (req: Request, res: Response) => {
  const { title, assetUrl, imageUrl, mediaType } = req.body;
  const resolvedUrl = assetUrl ?? imageUrl;
  if (!title || !resolvedUrl) {
    return res.status(400).json({ success: false, message: 'Title and media URL required' });
  }
  const item = await GalleryItemModel.create({
    ...req.body,
    assetUrl: resolvedUrl,
    mediaType: mediaType ?? 'image',
  });
  res.status(201).json({ success: true, data: item });
});

export const updateGalleryItem = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = { ...req.body };
  if (updates.imageUrl && !updates.assetUrl) {
    updates.assetUrl = updates.imageUrl;
  }
  const item = await GalleryItemModel.findByIdAndUpdate(id, updates, { new: true });
  if (!item) {
    return res.status(404).json({ success: false, message: 'Gallery item not found' });
  }
  res.json({ success: true, data: item });
});

export const deleteGalleryItem = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  await GalleryItemModel.findByIdAndDelete(id);
  res.json({ success: true });
});

