"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const rateLimiter_1 = require("../middleware/rateLimiter");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
router.post('/register', rateLimiter_1.authLimiter, auth_controller_1.register);
router.post('/login', rateLimiter_1.authLimiter, auth_controller_1.login);
router.post('/refresh', auth_controller_1.refresh);
router.get('/me', authMiddleware_1.authenticate, auth_controller_1.me);
router.patch('/profile', authMiddleware_1.authenticate, auth_controller_1.updateProfile);
router.post('/logout', authMiddleware_1.authenticate, auth_controller_1.logout);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map