"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGalleryItem = exports.updateGalleryItem = exports.createGalleryItem = exports.listGalleryItems = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const GalleryItem_1 = require("../models/GalleryItem");
exports.listGalleryItems = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    const items = await GalleryItem_1.GalleryItemModel.find().sort({ order: 1 });
    res.json({ success: true, data: items });
});
exports.createGalleryItem = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { title, assetUrl, imageUrl, mediaType } = req.body;
    const resolvedUrl = assetUrl ?? imageUrl;
    if (!title || !resolvedUrl) {
        return res.status(400).json({ success: false, message: 'Title and media URL required' });
    }
    const item = await GalleryItem_1.GalleryItemModel.create({
        ...req.body,
        assetUrl: resolvedUrl,
        mediaType: mediaType ?? 'image',
    });
    res.status(201).json({ success: true, data: item });
});
exports.updateGalleryItem = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const updates = { ...req.body };
    if (updates.imageUrl && !updates.assetUrl) {
        updates.assetUrl = updates.imageUrl;
    }
    const item = await GalleryItem_1.GalleryItemModel.findByIdAndUpdate(id, updates, { new: true });
    if (!item) {
        return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }
    res.json({ success: true, data: item });
});
exports.deleteGalleryItem = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    await GalleryItem_1.GalleryItemModel.findByIdAndDelete(id);
    res.json({ success: true });
});
//# sourceMappingURL=gallery.controller.js.map