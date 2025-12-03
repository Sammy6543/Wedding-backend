"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateMessageStatus = exports.listMessages = exports.submitContact = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ContactMessage_1 = require("../models/ContactMessage");
exports.submitContact = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    const record = await ContactMessage_1.ContactMessageModel.create(req.body);
    res.status(201).json({ success: true, data: record });
});
exports.listMessages = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    const messages = await ContactMessage_1.ContactMessageModel.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
});
exports.updateMessageStatus = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const record = await ContactMessage_1.ContactMessageModel.findByIdAndUpdate(id, { status }, { new: true });
    res.json({ success: true, data: record });
});
//# sourceMappingURL=contact.controller.js.map