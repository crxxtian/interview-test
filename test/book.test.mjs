import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeBook } from '../src/book.mjs';

test('sorts bids and asks and calculates the spread', () => {
  const summary = summarizeBook({
    bids: [{ price: 10.2, size: 1 }, { price: 10.4, size: 2 }],
    asks: [{ price: 10.8, size: 3 }, { price: 10.6, size: 4 }],
  });

  assert.deepEqual(summary.bids.map((level) => level.price), [10.4, 10.2]);
  assert.deepEqual(summary.asks.map((level) => level.price), [10.6, 10.8]);
  assert.equal(summary.spread, 0.2);
});

test('handles a missing side of the book', () => {
  const summary = summarizeBook({ bids: [], asks: [{ price: 10, size: 1 }] });
  assert.equal(summary.bestBid, null);
  assert.equal(summary.spread, null);
});
