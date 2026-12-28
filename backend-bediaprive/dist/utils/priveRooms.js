"use strict";
/**
 * Privé room rules. One time slot has two private rooms, each used by one
 * group at a time:
 *
 *   Privé Room 1 (small)  2 - 4 guests
 *   Privé Room 2 (big)    2 - 8 guests
 *   Both rooms together   9 - 12 guests
 *
 * A small group always gets the small room first, so the big room stays open
 * for the next group of up to 8.
 *
 * Bedia Pottery bookings share the same 12 seats but are not given a room. A
 * reserved room uses up all of its seats, however many guests are in it, so a
 * pottery class can never be sold a seat inside a private room.
 *
 * Pure, so it can be tested without a database.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.allocateRoom = exports.largestGroupFor = exports.summariseOccupancy = exports.roomLabel = exports.isPriveBooking = exports.PRIVE_FULL_REASON = exports.PRIVE_MAX_GUESTS = exports.PRIVE_MIN_GUESTS = exports.ROOM_SEATS = void 0;
exports.ROOM_SEATS = { room1: 4, room2: 8, both: 12 };
exports.PRIVE_MIN_GUESTS = 2;
exports.PRIVE_MAX_GUESTS = 12;
exports.PRIVE_FULL_REASON = 'This time is fully booked. Please choose another time';
const ROOM_LABELS = {
    room1: 'Privé Room 1',
    room2: 'Privé Room 2',
    both: 'Privé Room 1 + Room 2',
};
const roomLabel = (room) => ROOM_LABELS[room] || '';
exports.roomLabel = roomLabel;
/** Gift, pottery and events bookings all belong to Bedia Pottery. */
const isPriveBooking = (bookingType) => !bookingType || bookingType === 'normal';
exports.isPriveBooking = isPriveBooking;
/** The rooms a group may use, in the order they should be tried. */
const roomsForGroup = (guests) => {
    if (guests <= exports.ROOM_SEATS.room1)
        return ['room1', 'room2'];
    if (guests <= exports.ROOM_SEATS.room2)
        return ['room2'];
    return ['both'];
};
const isRoomFree = (room, occupancy) => room === 'both'
    ? !occupancy.room1 && !occupancy.room2
    : !occupancy[room];
/**
 * What is taken in a slot, given every booking that holds a place in it.
 *
 * Bookings made before rooms existed carry no `room`. They are placed by the
 * same rules here; when they do not fit, both rooms count as taken.
 */
const summariseOccupancy = (bookings) => {
    const occupancy = { room1: false, room2: false, potterySeats: 0, bookedSeats: 0 };
    const take = (room) => {
        if (room !== 'room2')
            occupancy.room1 = true;
        if (room !== 'room1')
            occupancy.room2 = true;
    };
    const withoutRoom = [];
    for (const booking of bookings) {
        if (!(0, exports.isPriveBooking)(booking.bookingType))
            occupancy.potterySeats += booking.totalPeople || 0;
        else if (exports.ROOM_SEATS[booking.room])
            take(booking.room);
        else
            withoutRoom.push(booking);
    }
    for (const booking of withoutRoom) {
        take(roomsForGroup(booking.totalPeople || 0).find((room) => isRoomFree(room, occupancy)) || 'both');
    }
    occupancy.bookedSeats =
        occupancy.potterySeats +
            (occupancy.room1 ? exports.ROOM_SEATS.room1 : 0) +
            (occupancy.room2 ? exports.ROOM_SEATS.room2 : 0);
    return occupancy;
};
exports.summariseOccupancy = summariseOccupancy;
const findRoom = (guests, occupancy) => roomsForGroup(guests).find((room) => isRoomFree(room, occupancy) &&
    occupancy.bookedSeats + exports.ROOM_SEATS[room] <= exports.PRIVE_MAX_GUESTS) || null;
/** Biggest group that can still book this slot: 12, 8, 4 or 0. */
const largestGroupFor = (occupancy) => [exports.ROOM_SEATS.both, exports.ROOM_SEATS.room2, exports.ROOM_SEATS.room1].find((guests) => findRoom(guests, occupancy)) || 0;
exports.largestGroupFor = largestGroupFor;
/** The room for this group, or the reason it cannot be booked. */
const allocateRoom = (guests, occupancy) => {
    if (!Number.isInteger(guests) || guests < exports.PRIVE_MIN_GUESTS) {
        return { room: null, reason: `Minimum ${exports.PRIVE_MIN_GUESTS} guests required` };
    }
    if (guests > exports.PRIVE_MAX_GUESTS) {
        return { room: null, reason: `Maximum ${exports.PRIVE_MAX_GUESTS} guests per booking` };
    }
    const room = findRoom(guests, occupancy);
    if (room)
        return { room, reason: null };
    const largest = (0, exports.largestGroupFor)(occupancy);
    return {
        room: null,
        reason: largest
            ? `Only a room for up to ${largest} guests is available at this time`
            : exports.PRIVE_FULL_REASON,
    };
};
exports.allocateRoom = allocateRoom;
