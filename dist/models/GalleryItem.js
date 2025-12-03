"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GalleryItemModel = void 0;
const mongoose_1 = require("mongoose");
const galleryItemSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String },
    assetUrl: { type: String, required: true },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
    thumbnailUrl: { type: String },
    tags: { type: [String], default: [] },
    isDownloadDisabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });
exports.GalleryItemModel = (0, mongoose_1.model)('GalleryItem', galleryItemSchema);
//# sourceMappingURL=GalleryItem.js.map