"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const event_controller_1 = require("../controllers/event.controller");
const gallery_controller_1 = require("../controllers/gallery.controller");
const content_controller_1 = require("../controllers/content.controller");
const contact_controller_1 = require("../controllers/contact.controller");
const rateLimiter_1 = require("../middleware/rateLimiter");
const authMiddleware_1 = require("../middleware/authMiddleware");
const User_1 = require("../models/User");
const asyncHandler_1 = require("../utils/asyncHandler");
const router = (0, express_1.Router)();
router.get('/content/:slug', rateLimiter_1.publicLimiter, content_controller_1.getPageContent);
router.get('/events', rateLimiter_1.publicLimiter, event_controller_1.listEvents);
router.get('/gallery', rateLimiter_1.publicLimiter, gallery_controller_1.listGalleryItems);
router.get('/site-settings', rateLimiter_1.publicLimiter, content_controller_1.getSiteSettings);
router.post('/contact', rateLimiter_1.publicLimiter, contact_controller_1.submitContact);
router.get('/permissions/me', authMiddleware_1.authenticate, (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    const user = await User_1.UserModel.findById(req.user.id);
    res.json({
        success: true,
        data: {
            permissions: user?.permissions ?? [],
            allowedFrontendModules: user?.allowedFrontendModules ?? [],
        },
    });
}));
exports.default = router;
//# sourceMappingURL=public.routes.js.map