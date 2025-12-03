"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadMedia = void 0;
const path_1 = __importDefault(require("path"));
const asyncHandler_1 = require("../utils/asyncHandler");
const media_service_1 = require("../services/media.service");
exports.uploadMedia = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    const optimized = await (0, media_service_1.optimizeMedia)(req.file.path, req.file.mimetype);
    const relativePath = `/uploads/${path_1.default.basename(optimized.path)}`;
    res.status(201).json({
        success: true,
        data: {
            url: relativePath,
            mediaType: optimized.mediaType,
            mimeType: optimized.mimeType,
            size: optimized.size,
            originalName: req.file.originalname,
        },
    });
});
//# sourceMappingURL=media.controller.js.map