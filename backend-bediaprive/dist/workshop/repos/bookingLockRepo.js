"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.withBookingDateLock = void 0;
const crypto_1 = require("crypto");
const appError_1 = __importDefault(require("../../common/appError"));
const bookingLockModel_1 = __importDefault(require("../models/bookingLockModel"));
/** A crashed server must not close a date for good, so a lock lapses. */
const LOCK_LIFETIME_MS = 30 * 1000;
const LOCK_WAIT_MS = 10 * 1000;
const RETRY_MS = 40;
const DUPLICATE_KEY = 11000;
const acquire = async (date, owner) => {
    const giveUpAt = Date.now() + LOCK_WAIT_MS;
    for (;;) {
        try {
            // Matches only a lapsed lock; otherwise the upsert inserts a new one,
            // which fails on the unique _id while somebody else holds the date.
            await bookingLockModel_1.default.findOneAndUpdate({ _id: date, expiresAt: { $lte: new Date() } }, { $set: { owner, expiresAt: new Date(Date.now() + LOCK_LIFETIME_MS) } }, { upsert: true });
            return;
        }
        catch (error) {
            if (error?.code !== DUPLICATE_KEY)
                throw error;
            if (Date.now() >= giveUpAt) {
                throw new appError_1.default('We are handling many bookings right now. Please try again', 503);
            }
            await new Promise((resolve) => setTimeout(resolve, RETRY_MS));
        }
    }
};
/**
 * Runs `work` while no other booking for the same dates can be checked or
 * saved. The lock lives in the database, so it holds across several server
 * processes too. Dates are taken in order so two requests cannot wait on each
 * other for ever.
 */
const withBookingDateLock = async (dates, work) => {
    const owner = (0, crypto_1.randomUUID)();
    const held = [];
    try {
        for (const date of [...new Set(dates.filter(Boolean))].sort()) {
            await acquire(date, owner);
            held.push(date);
        }
        return await work();
    }
    finally {
        if (held.length) {
            await bookingLockModel_1.default
                .deleteMany({ _id: { $in: held }, owner })
                .catch((error) => console.error('BOOKING LOCK RELEASE FAILED:', error?.message));
        }
    }
};
exports.withBookingDateLock = withBookingDateLock;
