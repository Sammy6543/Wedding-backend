"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiteSettingsModel = void 0;
const mongoose_1 = require("mongoose");
const siteSettingsSchema = new mongoose_1.Schema({
    branding: {
        primaryColor: { type: String, default: '#F472B6' },
        secondaryColor: { type: String, default: '#FDBA74' },
        logoUrl: { type: String },
        heroImage: { type: String },
    },
    security: {
        disableDownloads: { type: Boolean, default: true },
        disableScreenshotHints: { type: Boolean, default: true },
        autoLogoutHours: { type: Number, default: 24 },
    },
    privacy: {
        showGuestList: { type: Boolean, default: true },
        showStory: { type: Boolean, default: true },
    },
}, { timestamps: true });
exports.SiteSettingsModel = (0, mongoose_1.model)('SiteSettings', siteSettingsSchema);
//# sourceMappingURL=SiteSettings.js.map