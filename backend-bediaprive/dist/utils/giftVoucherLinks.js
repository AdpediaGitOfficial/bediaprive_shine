"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildRedeemUrl = void 0;
/**
 * The redeem link printed on the voucher and made clickable on page 3.
 *
 * Gift vouchers are only ever redeemed on the pottery site, so this is always
 * POTTERY_FRONTEND_URL — never FRONTEND_URL, which on the Prive deployment
 * points at bediaprive.com. Pottery and Prive share one Stripe webhook, so a
 * pottery gift booking is routinely processed by the Prive app, and reading
 * FRONTEND_URL there printed a bediaprive.com link on a Bedia Pottery voucher.
 *
 * FRONTEND_URL remains the fallback for a deployment that has not set
 * POTTERY_FRONTEND_URL yet, matching buildTrackingUrl and the Stripe redirects.
 */
const buildRedeemUrl = (bookingId) => {
    const base = (process.env.POTTERY_FRONTEND_URL || process.env.FRONTEND_URL || '');
    // Trailing slashes are easy to leave in a .env and would build "//redeem".
    return `${base.replace(/\/+$/, '')}/redeem?ref=${String(bookingId ?? '')}`;
};
exports.buildRedeemUrl = buildRedeemUrl;
