"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePermissions = exports.deleteUser = exports.updateUser = exports.createUser = exports.listUsers = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const User_1 = require("../models/User");
const password_1 = require("../utils/password");
const permission_service_1 = require("../services/permission.service");
exports.listUsers = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    const users = await User_1.UserModel.find().sort({ createdAt: -1 });
    res.json({ success: true, data: users });
});
exports.createUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { firstName, lastName, email, password, mobile, role = 'admin' } = req.body;
    if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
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
        mobile,
        passwordHash,
        role,
        permissions,
        allowedFrontendModules: (0, permission_service_1.formatAllowedModules)(permissions),
    });
    res.status(201).json({ success: true, data: user });
});
exports.updateUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const { firstName, lastName, mobile, isActive, role } = req.body;
    const user = await User_1.UserModel.findById(id);
    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (firstName)
        user.firstName = firstName;
    if (lastName)
        user.lastName = lastName;
    if (mobile)
        user.mobile = mobile;
    if (typeof isActive === 'boolean')
        user.isActive = isActive;
    if (role)
        user.role = role;
    await user.save();
    res.json({ success: true, data: user });
});
exports.deleteUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    await User_1.UserModel.findByIdAndDelete(id);
    res.json({ success: true });
});
exports.updatePermissions = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const { permissions, allowedFrontendModules } = req.body;
    const user = await User_1.UserModel.findById(id);
    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (Array.isArray(permissions)) {
        user.permissions = permissions;
        user.permissionsVersion += 1;
    }
    if (Array.isArray(allowedFrontendModules)) {
        user.allowedFrontendModules = allowedFrontendModules;
    }
    else {
        user.allowedFrontendModules = (0, permission_service_1.formatAllowedModules)(user.permissions);
    }
    await user.save();
    res.json({ success: true, data: user });
});
//# sourceMappingURL=user.controller.js.map