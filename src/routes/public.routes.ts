import { Router } from 'express';
import { listEvents } from '../controllers/event.controller';
import { listGalleryItems } from '../controllers/gallery.controller';
import { getPageContent, getSiteSettings } from '../controllers/content.controller';
import { submitContact } from '../controllers/contact.controller';
import { publicLimiter } from '../middleware/rateLimiter';
import { authenticate } from '../middleware/authMiddleware';
import { UserModel } from '../models/User';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/content/:slug', publicLimiter, getPageContent);
router.get('/events', publicLimiter, listEvents);
router.get('/gallery', publicLimiter, listGalleryItems);
router.get('/site-settings', publicLimiter, getSiteSettings);
router.post('/contact', publicLimiter, submitContact);

router.get(
  '/permissions/me',
  authenticate,
  asyncHandler(async (req, res) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    const user = await UserModel.findById(req.user.id);
    res.json({
      success: true,
      data: {
        permissions: user?.permissions ?? [],
        allowedFrontendModules: user?.allowedFrontendModules ?? [],
      },
    });
  }),
);

export default router;

