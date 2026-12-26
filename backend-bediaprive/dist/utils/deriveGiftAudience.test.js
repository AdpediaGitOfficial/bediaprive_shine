"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const deriveGiftAudience_1 = require("./deriveGiftAudience");
describe('deriveGiftAudience', () => {
    it('returns the singular form for a trailing " - Adults" suffix', () => {
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('Air-Dry Clay - Adults')).toBe('adult');
    });
    it('returns the singular form for a trailing " - Kids" suffix', () => {
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('Ceramic Clay - Kids')).toBe('kid');
    });
    it('is case-insensitive for the audience suffix', () => {
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('Ceramic Clay - adults')).toBe('adult');
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('Air-Dry Clay - KIDS')).toBe('kid');
    });
    it('accepts an already-singular suffix', () => {
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('Air-Dry Clay - Adult')).toBe('adult');
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('Air-Dry Clay - Kid')).toBe('kid');
    });
    it('returns an empty string when there is no audience suffix', () => {
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('Ceramic Clay')).toBe('');
    });
    it('does not match an internal hyphen', () => {
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('Air-Dry Clay')).toBe('');
    });
    it('returns an empty string for undefined/null/empty input', () => {
        expect((0, deriveGiftAudience_1.deriveGiftAudience)(undefined)).toBe('');
        expect((0, deriveGiftAudience_1.deriveGiftAudience)(null)).toBe('');
        expect((0, deriveGiftAudience_1.deriveGiftAudience)('')).toBe('');
    });
});
