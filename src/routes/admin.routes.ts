import { Router } from 'express';
import { authenticate, requireRole } from '../middleware/authMiddleware';
import {
  listUsers,
  createUser,
  updateUser,
  deleteUser,
  updatePermissions,
} from '../controllers/user.controller';
import {
  listEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../controllers/event.controller';
import {
  listGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/gallery.controller';
import { getPageContent, upsertPageContent, getSiteSettings, updateSiteSettings } from '../controllers/content.controller';
import { listMessages, updateMessageStatus } from '../controllers/contact.controller';
import { uploadMedia } from '../controllers/media.controller';
import { upload } from '../config/storage';

const router = Router();

router.use(authenticate, requireRole('admin'));

// Users
router.get('/users', listUsers);
router.post('/users', createUser);
router.patch('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.patch('/users/:id/permissions', updatePermissions);

// Media uploads
router.post('/media/upload', upload.single('file'), uploadMedia);

// Events
router.get('/events', listEvents);
router.post('/events', createEvent);
router.patch('/events/:id', updateEvent);
router.delete('/events/:id', deleteEvent);

// Gallery
router.get('/gallery', listGalleryItems);
router.post('/gallery', createGalleryItem);
router.patch('/gallery/:id', updateGalleryItem);
router.delete('/gallery/:id', deleteGalleryItem);

// Content
router.get('/content/:slug', getPageContent);
router.put('/content/:slug', upsertPageContent);

// Site settings
router.get('/site-settings', getSiteSettings);
router.put('/site-settings', updateSiteSettings);

// Contact messages
router.get('/messages', listMessages);
router.patch('/messages/:id', updateMessageStatus);

export default router;

