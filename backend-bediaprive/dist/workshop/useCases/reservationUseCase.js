"use strict";
/**
 * Holding, confirming and releasing places. Every flow that takes a place goes
 * through here, so the rules are applied once, in the same way, while the date
 * is locked.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmPaidBookings = exports.releaseOwnHolds = exports.reserveBookings = exports.assertPlaceFor = exports.CHECKOUT_MINUTES = void 0;
const appError_1 = __importDefault(require("../../common/appError"));
const httpStatus_1 = require("../../common/httpStatus");
const stripe_1 = require("../../config/stripe");
const blockedTimes_1 = require("../../utils/blockedTimes");
const priveRooms_1 = require("../../utils/priveRooms");
const slotCapacity_1 = require("../../utils/slotCapacity");
const slotOverlap_1 = require("../../utils/slotOverlap");
const bookingLockRepo_1 = require("../repos/bookingLockRepo");
const workshopRepo_1 = require("../repos/workshopRepo");
/** How long the payment page stays open. Stripe's minimum is 30 minutes. */
exports.CHECKOUT_MINUTES = 31;
/**
 * The place is held a little longer than the payment page, so a payment made
 * in the last second is confirmed before the place is offered again.
 */
const HOLD_MINUTES = exports.CHECKOUT_MINUTES + 5;
/**
 * The room for this booking (null for Bedia Pottery bookings, which only take
 * seats). Throws when there is no place. Call it with the date locked.
 */
const assertPlaceFor = async ({ bookingType, bookingDate, slot, guests, excludeIds }) => {
    const range = { startTime: slot.startTime, endTime: slot.endTime };
    const occupancy = await (0, workshopRepo_1.fetchSlotOccupancy)(bookingDate, range, { excludeIds });
    if ((0, priveRooms_1.isPriveBooking)(bookingType)) {
        const { room, reason } = (0, priveRooms_1.allocateRoom)(guests, occupancy);
        if (!room)
            throw new appError_1.default(reason, httpStatus_1.HttpStatus.BAD_REQUEST);
        return room;
    }
    // Events get 25 seats only while nothing else holds the slot; otherwise
    // they share the ordinary studio capacity like any other booking.
    const booked = occupancy.bookedSeats;
    if ((0, slotCapacity_1.isEventBlockedByExistingBookings)(bookingType, booked, guests)) {
        throw new appError_1.default(slotCapacity_1.EVENT_SLOT_NOT_EXCLUSIVE_REASON, httpStatus_1.HttpStatus.BAD_REQUEST);
    }
    const remaining = Math.max(0, (0, slotCapacity_1.resolveSlotCapacity)(bookingType, booked) - booked);
    if (guests > remaining) {
        throw new appError_1.default(remaining ? `Only ${remaining} seats remaining` : 'Slot fully booked', httpStatus_1.HttpStatus.BAD_REQUEST);
    }
    return null;
};
exports.assertPlaceFor = assertPlaceFor;
/**
 * Saves the bookings of one checkout and holds their places while the customer
 * pays. Each draft is `{ data, slot }`; a gift voucher has no slot and holds
 * nothing. Either every booking is saved or none keeps its place.
 */
const reserveBookings = async (drafts) => {
    const dated = drafts.filter((draft) => draft.slot);
    for (const { data } of dated) {
        const dateKey = (0, blockedTimes_1.toDateKey)(data.bookingDate);
        if (!dateKey)
            throw new appError_1.default('Booking date is required', httpStatus_1.HttpStatus.BAD_REQUEST);
        data.bookingDate = dateKey;
    }
    return await (0, bookingLockRepo_1.withBookingDateLock)(dated.map(({ data }) => data.bookingDate), async () => {
        const created = [];
        try {
            for (const { data, slot } of drafts) {
                const reservation = {};
                if (slot) {
                    const room = await (0, exports.assertPlaceFor)({
                        bookingType: data.bookingType,
                        bookingDate: data.bookingDate,
                        slot,
                        guests: data.totalPeople,
                    });
                    if (room)
                        reservation.room = room;
                    reservation.startTime = slot.startTime;
                    reservation.endTime = slot.endTime;
                    reservation.holdExpiresAt = new Date(Date.now() + HOLD_MINUTES * 60 * 1000);
                }
                created.push(await (0, workshopRepo_1.createWorkshopBookingRepo)({ ...data, ...reservation }));
            }
            return created;
        }
        catch (error) {
            await (0, workshopRepo_1.releaseBookingsRepo)(created.map((booking) => booking._id));
            throw error;
        }
    });
};
exports.reserveBookings = reserveBookings;
/**
 * A customer who leaves the payment page and books again must not be told the
 * room is taken by their own unpaid booking. Their earlier payment page is
 * closed first, so the released place cannot still be paid for.
 */
const releaseOwnHolds = async (customer, drafts) => {
    for (const { data, slot } of drafts) {
        if (!slot)
            continue;
        const holds = await (0, workshopRepo_1.findCustomerHoldsRepo)(customer, (0, blockedTimes_1.toDateKey)(data.bookingDate));
        for (const hold of holds) {
            if (!(0, slotOverlap_1.doSlotsOverlap)({ startTime: hold.startTime, endTime: hold.endTime }, { startTime: slot.startTime, endTime: slot.endTime }))
                continue;
            const order = await (0, workshopRepo_1.findOrderByBookingIdRepo)(hold._id);
            if (!order?.stripeSessionId)
                continue;
            try {
                await stripe_1.stripe.checkout.sessions.expire(order.stripeSessionId);
            }
            catch (error) {
                // Already paid or already closed: leave the hold as it is.
                console.log('EARLIER PAYMENT PAGE NOT CLOSED:', error?.message);
                continue;
            }
            await (0, workshopRepo_1.releaseBookingsRepo)(order.items.map((item) => item.bookingId));
        }
    }
};
exports.releaseOwnHolds = releaseOwnHolds;
const resolveBookingSlot = async (booking) => {
    if (booking.startTime && booking.endTime) {
        return { startTime: booking.startTime, endTime: booking.endTime };
    }
    const workshop = await (0, workshopRepo_1.getWorkshopByIdRepo)(booking.workshopId);
    return workshop?.defaultSlots?.find((slot) => String(slot._id) === String(booking.slotId)) || null;
};
/**
 * Turns paid bookings into confirmed ones. Safe to run again when Stripe
 * repeats an event.
 *
 * Normally the place is still held. When the payment arrives after the hold
 * ended, the place is checked again; if it has gone, the booking is marked
 * `roomConflict` instead of being confirmed over another group. Returns the
 * ids of those bookings, so the studio can be told.
 */
const confirmPaidBookings = async (bookingIds) => {
    const dates = (await (0, workshopRepo_1.getBookingsByIdsRepo)(bookingIds)).map((booking) => (0, blockedTimes_1.toDateKey)(booking.bookingDate));
    return await (0, bookingLockRepo_1.withBookingDateLock)(dates, async () => {
        const conflictIds = [];
        for (const booking of await (0, workshopRepo_1.getBookingsByIdsRepo)(bookingIds)) {
            if (booking.paymentStatus === 'paid') {
                if (booking.roomConflict)
                    conflictIds.push(String(booking._id));
                continue;
            }
            const isHeld = booking.bookingStatus === 'pending' &&
                !booking.isDeleted &&
                booking.holdExpiresAt > new Date();
            let room = booking.room;
            const slot = booking.bookingDate && !isHeld ? await resolveBookingSlot(booking) : null;
            if (slot) {
                try {
                    room = await (0, exports.assertPlaceFor)({
                        bookingType: booking.bookingType,
                        bookingDate: (0, blockedTimes_1.toDateKey)(booking.bookingDate),
                        slot,
                        guests: booking.totalPeople,
                        excludeIds: [booking._id],
                    });
                }
                catch (error) {
                    if (!(error instanceof appError_1.default))
                        throw error;
                    await (0, workshopRepo_1.markBookingRoomConflictRepo)(booking._id);
                    conflictIds.push(String(booking._id));
                    continue;
                }
            }
            await (0, workshopRepo_1.markBookingConfirmedRepo)(booking._id, room);
        }
        return conflictIds;
    });
};
exports.confirmPaidBookings = confirmPaidBookings;
