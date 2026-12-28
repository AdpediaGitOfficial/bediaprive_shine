"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { allocateRoom, largestGroupFor, summariseOccupancy } = require("./priveRooms");
const prive = (totalPeople, room) => ({ bookingType: 'normal', totalPeople, room });
const pottery = (totalPeople, bookingType = 'pottery') => ({ bookingType, totalPeople });
const roomFor = (guests, ...bookings) => allocateRoom(guests, summariseOccupancy(bookings)).room;
describe('an empty slot', () => {
    it.each([
        [2, 'room1'], [3, 'room1'], [4, 'room1'],
        [5, 'room2'], [8, 'room2'],
        [9, 'both'], [11, 'both'], [12, 'both'],
    ])('%i guests get %s', (guests, room) => expect(roomFor(guests)).toBe(room));
    it.each([0, 1, 13, 2.5, NaN])('%p guests are refused', (guests) => expect(roomFor(guests)).toBeNull());
});
describe('a slot with one room taken', () => {
    it('a small group moves to the big room', () => expect(roomFor(2, prive(2, 'room1'))).toBe('room2'));
    it('a big group still gets the big room', () => expect(roomFor(8, prive(2, 'room1'))).toBe('room2'));
    it('a small group still gets the small room', () => expect(roomFor(4, prive(6, 'room2'))).toBe('room1'));
    it('5 to 8 guests cannot book without the big room', () => expect(roomFor(5, prive(6, 'room2'))).toBeNull());
    it('9 to 12 guests need both rooms', () => {
        expect(roomFor(9, prive(2, 'room1'))).toBeNull();
        expect(roomFor(12, prive(5, 'room2'))).toBeNull();
    });
});
it('is full once both rooms are taken', () => {
    expect(roomFor(2, prive(2, 'room1'), prive(2, 'room2'))).toBeNull();
    expect(roomFor(2, prive(9, 'both'))).toBeNull();
});
it('reports the biggest group that still fits', () => {
    const largest = (...bookings) => largestGroupFor(summariseOccupancy(bookings));
    expect(largest()).toBe(12);
    expect(largest(prive(2, 'room1'))).toBe(8);
    expect(largest(prive(6, 'room2'))).toBe(4);
    expect(largest(prive(12, 'both'))).toBe(0);
});
it('places bookings made before rooms existed', () => {
    expect(summariseOccupancy([prive(3)])).toMatchObject({ room1: true, room2: false });
    expect(summariseOccupancy([prive(6)])).toMatchObject({ room1: false, room2: true });
    expect(summariseOccupancy([prive(3), prive(2, 'room1')])).toMatchObject({ room1: true, room2: true });
    expect(summariseOccupancy([prive(10)])).toMatchObject({ bookedSeats: 12 });
});
describe('Bedia Pottery bookings in the same slot', () => {
    it('leave room for a private group only when its whole room fits', () => {
        expect(roomFor(6, pottery(4))).toBe('room2');
        expect(roomFor(6, pottery(5))).toBeNull();
        expect(roomFor(3, pottery(8))).toBe('room1');
        expect(roomFor(2, pottery(9))).toBeNull();
        expect(roomFor(12, pottery(1))).toBeNull();
    });
    it('see every seat of a private room as taken', () => {
        expect(summariseOccupancy([prive(2, 'room1'), pottery(3)]).bookedSeats).toBe(7);
    });
});
