"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfile = exports.logout = exports.me = exports.refresh = exports.login = exports.register = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const User_1 = require("../models/User");
const password_1 = require("../utils/password");
const permission_service_1 = require("../services/permission.service");
const jwt_1 = require("../utils/jwt");
const env_1 = require("../config/env");
function buildTokens(userId, role, permissionsVersion) {
    const payload = { sub: userId, role, permissionsVersion };
    return {
        accessToken: (0, jwt_1.signAccessToken)(payload),
        refreshToken: (0, jwt_1.signRefreshToken)(payload),
    };
}
exports.register = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { firstName, lastName, email, password, mobile, role = 'user', adminSetupCode } = req.body;
    if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    if (role === 'admin') {
        if (!env_1.env.adminSetupCode || adminSetupCode !== env_1.env.adminSetupCode) {
            return res.status(403).json({ success: false, message: 'Invalid admin setup code' });
        }
    }
    const existing = await User_1.UserModel.findOne({ email: email.toLowerCase() });
    if (existing) {
        return res.status(409).json({ success: false, message: 'Email already registered' });
    }
    const passwordHash = await (0, password_1.hashPassword)(password);
    const permissions = (0, permission_service_1.getDefaultPermissions)(role);
    const user = await User_1.UserModel.create({
        firstName,
        lastName,
        email,
        passwordHash,
        role,
        mobile,
        permissions,
        allowedFrontendModules: (0, permission_service_1.formatAllowedModules)(permissions),
    });
    const tokens = buildTokens(user.id, user.role, user.permissionsVersion);
    res.status(201).json({
        success: true,
        data: {
            user,
            ...tokens,
        },
    });
});
exports.login = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { emailOrMobile, password } = req.body;
    if (!emailOrMobile || !password) {
        return res.status(400).json({ success: false, message: 'Email/mobile and password required' });
    }
    const query = emailOrMobile.includes('@') ? { email: emailOrMobile.toLowerCase() } : { mobile: emailOrMobile };
    const user = await User_1.UserModel.findOne(query);
    if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const matches = await (0, password_1.comparePassword)(password, user.passwordHash);
    if (!matches) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    user.lastLoginAt = new Date();
    await user.save();
    const tokens = buildTokens(user.id, user.role, user.permissionsVersion);
    res.json({
        success: true,
        data: {
            user,
            ...tokens,
        },
    });
});
exports.refresh = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        return res.status(400).json({ success: false, message: 'Refresh token missing' });
    }
    const payload = (0, jwt_1.verifyRefreshToken)(refreshToken);
    const user = await User_1.UserModel.findById(payload.sub);
    if (!user) {
        return res.status(401).json({ success: false, message: 'User not found' });
    }
    const tokens = buildTokens(user.id, user.role, user.permissionsVersion);
    res.json({
        success: true,
        data: {
            user,
            ...tokens,
        },
    });
});
exports.me = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ success: false, message: 'Not authenticated' });
    }
    const user = await User_1.UserModel.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({
        success: true,
        data: user,
    });
});
exports.logout = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    res.json({ success: true, message: 'Logged out' });
});
exports.updateProfile = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    const { firstName, lastName, mobile, password } = req.body;
    const user = await User_1.UserModel.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (firstName)
        user.firstName = firstName;
    if (lastName)
        user.lastName = lastName;
    if (mobile)
        user.mobile = mobile;
    if (password) {
        user.passwordHash = await (0, password_1.hashPassword)(password);
    }
    await user.save();
    res.json({ success: true, data: user });
});
//# sourceMappingURL=auth.controller.js.map