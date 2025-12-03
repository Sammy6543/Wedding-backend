"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authMiddleware_1 = require("../middleware/authMiddleware");
const user_controller_1 = require("../controllers/user.controller");
const event_controller_1 = require("../controllers/event.controller");
const gallery_controller_1 = require("../controllers/gallery.controller");
const content_controller_1 = require("../controllers/content.controller");
const contact_controller_1 = require("../controllers/contact.controller");
const media_controller_1 = require("../controllers/media.controller");
const storage_1 = require("../config/storage");
const router = (0, express_1.Router)();
router.use(authMiddleware_1.authenticate, (0, authMiddleware_1.requireRole)('admin'));
// Users
router.get('/users', user_controller_1.listUsers);
router.post('/users', user_controller_1.createUser);
router.patch('/users/:id', user_controller_1.updateUser);
router.delete('/users/:id', user_controller_1.deleteUser);
router.patch('/users/:id/permissions', user_controller_1.updatePermissions);
// Media uploads
router.post('/media/upload', storage_1.upload.single('file'), media_controller_1.uploadMedia);
// Events
router.get('/events', event_controller_1.listEvents);
router.post('/events', event_controller_1.createEvent);
router.patch('/events/:id', event_controller_1.updateEvent);
router.delete('/events/:id', event_controller_1.deleteEvent);
// Gallery
router.get('/gallery', gallery_controller_1.listGalleryItems);
router.post('/gallery', gallery_controller_1.createGalleryItem);
router.patch('/gallery/:id', gallery_controller_1.updateGalleryItem);
router.delete('/gallery/:id', gallery_controller_1.deleteGalleryItem);
// Content
router.get('/content/:slug', content_controller_1.getPageContent);
router.put('/content/:slug', content_controller_1.upsertPageContent);
// Site settings
router.get('/site-settings', content_controller_1.getSiteSettings);
router.put('/site-settings', content_controller_1.updateSiteSettings);
// Contact messages
router.get('/messages', contact_controller_1.listMessages);
router.patch('/messages/:id', contact_controller_1.updateMessageStatus);
exports.default = router;
//# sourceMappingURL=admin.routes.js.map