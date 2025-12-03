"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEvent = exports.updateEvent = exports.createEvent = exports.listEvents = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const Event_1 = require("../models/Event");
exports.listEvents = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const isPublicOnly = req.query.public === 'true';
    const filter = isPublicOnly ? { isPublic: true } : {};
    const events = await Event_1.EventModel.find(filter).sort({ order: 1, startDate: 1 });
    res.json({ success: true, data: events });
});
exports.createEvent = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { title, startDate, location } = req.body;
    if (!title || !startDate || !location) {
        return res.status(400).json({ success: false, message: 'Missing event fields' });
    }
    const event = await Event_1.EventModel.create(req.body);
    res.status(201).json({ success: true, data: event });
});
exports.updateEvent = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    const event = await Event_1.EventModel.findByIdAndUpdate(id, req.body, { new: true });
    if (!event) {
        return res.status(404).json({ success: false, message: 'Event not found' });
    }
    res.json({ success: true, data: event });
});
exports.deleteEvent = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { id } = req.params;
    await Event_1.EventModel.findByIdAndDelete(id);
    res.json({ success: true });
});
//# sourceMappingURL=event.controller.js.map