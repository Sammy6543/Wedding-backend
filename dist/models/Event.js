"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventModel = void 0;
const mongoose_1 = require("mongoose");
const eventSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    location: { type: String, required: true },
    coverImage: { type: String },
    mapsLink: { type: String },
    image: { type: String },
    isPublic: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });
exports.EventModel = (0, mongoose_1.model)('Event', eventSchema);
//# sourceMappingURL=Event.js.map