import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { PageContentModel } from '../models/PageContent';
import { SiteSettingsModel } from '../models/SiteSettings';

export const getPageContent = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;
  const page = await PageContentModel.findOne({ slug });
  if (!page) {
    return res.status(404).json({ success: false, message: 'Page content not found' });
  }
  res.json({ success: true, data: page });
});

export const upsertPageContent = asyncHandler(async (req: Request, res: Response) => {
  const { slug } = req.params;
  const { sections } = req.body;
  if (!sections || typeof sections !== 'object') {
    return res.status(400).json({ success: false, message: 'Sections payload required' });
  }

  const page = await PageContentModel.findOneAndUpdate(
    { slug },
    { sections, lastUpdatedBy: req.user?.id },
    { upsert: true, new: true },
  );

  res.json({ success: true, data: page });
});

export const getSiteSettings = asyncHandler(async (_req: Request, res: Response) => {
  const settings = await SiteSettingsModel.findOne();
  res.json({ success: true, data: settings });
});

export const updateSiteSettings = asyncHandler(async (req: Request, res: Response) => {
  const payload = req.body;
  const settings = await SiteSettingsModel.findOneAndUpdate({}, payload, {
    new: true,
    upsert: true,
  });
  res.json({ success: true, data: settings });
});

