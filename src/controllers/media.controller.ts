import { Request, Response } from 'express';
import path from 'path';
import { asyncHandler } from '../utils/asyncHandler';
import { optimizeMedia } from '../services/media.service';

export const uploadMedia = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  const optimized = await optimizeMedia(req.file.path, req.file.mimetype);
  const relativePath = `/uploads/${path.basename(optimized.path)}`;
  const thumbnailPath = (optimized as any).thumbnailPath
    ? `/uploads/${path.basename((optimized as any).thumbnailPath)}`
    : undefined;

  res.status(201).json({
    success: true,
    data: {
      url: relativePath,
      thumbnailUrl: thumbnailPath,
      mediaType: optimized.mediaType,
      mimeType: optimized.mimeType,
      size: optimized.size,
      originalName: req.file.originalname,
    },
  });
});

