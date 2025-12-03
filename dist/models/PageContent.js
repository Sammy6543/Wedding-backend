"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageContentModel = void 0;
const mongoose_1 = require("mongoose");
const pageContentSchema = new mongoose_1.Schema({
    slug: { type: String, required: true, unique: true },
    sections: { type: mongoose_1.Schema.Types.Mixed, default: {} },
    published: { type: Boolean, default: true },
    lastUpdatedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });
exports.PageContentModel = (0, mongoose_1.model)('PageContent', pageContentSchema);
//# sourceMappingURL=PageContent.js.map