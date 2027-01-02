// Run with: node --test src/utils/listingForm.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { toUtc, toBaku, toForm, validateListing, toListingBody } from './listingForm.js'

const now = new Date('2027-01-03T08:00:00Z')
const form = {
  title: 'Bread',
  description: 'Fresh bread',
  categoryId: 'cat-001',
  price: '4.35',
  originalPrice: '12.9',
  quantity: '5',
  pickupLocation: 'Counter 1',
  dietaryTags: 'vegetarian, , vegetarian',
  allergens: '',
  startAt: '2027-01-05T12:00',
  endAt: '2027-01-05T15:00',
}
const errorsOf = (changes, checkWindow) =>
  Object.keys(validateListing({ ...form, ...changes }, checkWindow, now))

test('Baku time converts to UTC and back', () => {
  assert.equal(toUtc('2027-01-05T02:00'), '2027-01-04T22:00:00.000Z')
  assert.equal(toBaku('2027-01-04T22:00:00.000Z'), '2027-01-05T02:00')
})

test('AZN becomes whole qəpik and lists have no blanks or repeats', () => {
  const body = toListingBody(form)
  assert.equal(body.price, 435)
  assert.equal(body.attributes.originalPrice, 1290)
  assert.deepEqual(body.attributes.dietaryTags, ['vegetarian'])
  assert.deepEqual(body.attributes.allergens, [])
})

test('a correct form has no errors', () => {
  assert.deepEqual(errorsOf({}), [])
})

test('each wrong field is reported', () => {
  assert.deepEqual(errorsOf({ title: 'ab' }), ['title'])
  assert.deepEqual(errorsOf({ price: '-1' }), ['price'])
  assert.deepEqual(errorsOf({ originalPrice: '4.35' }), ['originalPrice'])
  assert.deepEqual(errorsOf({ quantity: '1.5' }), ['quantity'])
  assert.deepEqual(errorsOf({ endAt: '2027-01-05T12:00' }), ['endAt'])
  assert.deepEqual(errorsOf({ startAt: '2027-01-02T10:00', endAt: '2027-01-02T12:00' }), ['endAt'])
})

test('the pickup time is skipped when it did not change', () => {
  assert.deepEqual(errorsOf({ startAt: '', endAt: '' }, false), [])
})

test('an existing listing fills the form', () => {
  const listing = { ...toListingBody(form), categoryId: 'cat-001' }
  const period = { startAt: toUtc(form.startAt), endAt: toUtc(form.endAt) }
  assert.equal(toForm(listing, period).price, '4.35')
  assert.equal(toForm(listing, period).startAt, form.startAt)
  assert.equal(toForm(listing, null).startAt, '')
})
