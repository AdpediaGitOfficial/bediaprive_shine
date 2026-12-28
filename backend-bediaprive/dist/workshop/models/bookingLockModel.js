"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
/**
 * One document per booking date, present only while a booking for that date is
 * being checked and saved. See repos/bookingLockRepo.js.
 */
const bookingLockSchema = new mongoose_1.Schema({
    _id: { type: String }, // "YYYY-MM-DD"
    owner: { type: String, required: true },
    expiresAt: { type: Date, required: true },
}, { versionKey: false });
exports.default = (0, mongoose_1.model)('bookingLocks', bookingLockSchema);
