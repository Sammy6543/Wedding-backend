"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactMessageModel = void 0;
const mongoose_1 = require("mongoose");
const contactMessageSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    message: { type: String, required: true },
    status: { type: String, enum: ['new', 'read', 'archived'], default: 'new' },
}, { timestamps: true });
exports.ContactMessageModel = (0, mongoose_1.model)('ContactMessage', contactMessageSchema);
//# sourceMappingURL=ContactMessage.js.map