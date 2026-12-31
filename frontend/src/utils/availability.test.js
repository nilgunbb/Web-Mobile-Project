// Run with: node --test src/utils/availability.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { getAvailability, getQuantityError, getStockErrorMessage } from './availability.js';

const listing = { status: 'active', availableQuantity: 3, expired: false, requestable: true };
const now = new Date('2027-01-02T12:00:00Z');
const statusOf = (changes, period) => getAvailability({ ...listing, ...changes }, period, now).status;

test('active listing with stock can be reserved', () => {
  const result = getAvailability(listing, undefined, now);
  assert.equal(result.status, 'available');
  assert.equal(result.remaining, 3);
  assert.equal(result.canReserve, true);
});

test('each unavailable state is recognised', () => {
  assert.equal(statusOf({ availableQuantity: 0, requestable: false }), 'sold_out');
  assert.equal(statusOf({ status: 'archived', requestable: false }), 'archived');
  assert.equal(statusOf({ status: 'inactive', requestable: false }), 'paused');
  assert.equal(statusOf({ requestable: false }), 'paused');
  assert.equal(statusOf({ availableQuantity: 0, requestable: false }, null), 'no_window');
});

test('expired food cannot be reserved even if packages remain', () => {
  const result = getAvailability({ ...listing, expired: true, requestable: false }, undefined, now);
  assert.equal(result.status, 'expired');
  assert.equal(result.canReserve, false);
});

test('the window expires exactly at its end time', () => {
  assert.equal(statusOf({}, { endAt: '2027-01-02T12:00:00Z' }), 'expired');
  assert.equal(statusOf({}, { endAt: '2027-01-02T12:00:01Z' }), 'available');
});

test('quantity must be a whole number within stock', () => {
  assert.equal(getQuantityError('3', 3), '');
  for (const bad of ['', '0', '-1', '1.5', 'abc', '4']) assert.notEqual(getQuantityError(bad, 3), '');
  assert.equal(getQuantityError('4', 3), 'Only 3 left. Choose a smaller quantity.');
});

test('backend stock error shows the numbers', () => {
  const error = { code: 'INSUFFICIENT_CAPACITY', message: 'x', details: { requestedQuantity: 2, availableQuantity: 1 } };
  assert.equal(getStockErrorMessage(error), 'Not enough packages: 2 requested, 1 left.');
  assert.equal(getStockErrorMessage({ code: 'OTHER', message: 'Server text' }), 'Server text');
});
