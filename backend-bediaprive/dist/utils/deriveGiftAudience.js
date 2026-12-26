"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deriveGiftAudience = void 0;
/**
 * Derives the gift voucher's audience from a booking item's optionTitle.
 *
 * optionTitle looks like "Air-Dry Clay - Kids" or "Ceramic Clay - Adults".
 * deriveClayType strips that suffix to get the clay type; this keeps it, as
 * the singular form the voucher prints possessively ("1 Adult's Pottery Wheel
 * Workshop").
 *
 * The audience is also carried on giftDetails.giftFor when the customer picks
 * it at checkout, but that field is absent on bookings taken through flows
 * that never asked — and optionTitle always has it.
 */
const deriveGiftAudience = (optionTitle) => {
    const match = /\s*-\s*(Kids?|Adults?)\s*$/i.exec(optionTitle || '');
    if (!match) {
        return '';
    }
    return /^kids?$/i.test(match[1]) ? 'kid' : 'adult';
};
exports.deriveGiftAudience = deriveGiftAudience;
