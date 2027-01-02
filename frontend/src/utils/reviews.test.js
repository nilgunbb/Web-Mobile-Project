// Run with: node --test src/utils/reviews.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { getRatingSummary } from './reviews.js'

test('average and distribution use every review', () => {
  const summary = getRatingSummary([{ rating: 5 }, { rating: 4 }, { rating: 4 }])
  assert.equal(summary.count, 3)
  assert.equal(summary.average.toFixed(1), '4.3')
  assert.deepEqual(summary.counts, { 5: 1, 4: 2, 3: 0, 2: 0, 1: 0 })
})

test('no reviews gives an average of 0', () => {
  assert.equal(getRatingSummary([]).average, 0)
})
