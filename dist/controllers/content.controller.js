"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSiteSettings = exports.getSiteSettings = exports.upsertPageContent = exports.getPageContent = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const PageContent_1 = require("../models/PageContent");
const SiteSettings_1 = require("../models/SiteSettings");
exports.getPageContent = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { slug } = req.params;
    const page = await PageContent_1.PageContentModel.findOne({ slug });
    if (!page) {
        return res.status(404).json({ success: false, message: 'Page content not found' });
    }
    res.json({ success: true, data: page });
});
exports.upsertPageContent = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { slug } = req.params;
    const { sections } = req.body;
    if (!sections || typeof sections !== 'object') {
        return res.status(400).json({ success: false, message: 'Sections payload required' });
    }
    const page = await PageContent_1.PageContentModel.findOneAndUpdate({ slug }, { sections, lastUpdatedBy: req.user?.id }, { upsert: true, new: true });
    res.json({ success: true, data: page });
});
exports.getSiteSettings = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    const settings = await SiteSettings_1.SiteSettingsModel.findOne();
    res.json({ success: true, data: settings });
});
exports.updateSiteSettings = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const payload = req.body;
    const settings = await SiteSettings_1.SiteSettingsModel.findOneAndUpdate({}, payload, {
        new: true,
        upsert: true,
    });
    res.json({ success: true, data: settings });
});
//# sourceMappingURL=content.controller.js.map