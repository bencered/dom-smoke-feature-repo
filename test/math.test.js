import test from 'node:test'
import assert from 'node:assert/strict'
import { add, multiply } from '../src/math.js'

test('add adds two numbers', () => {
  assert.equal(add(2, 3), 5)
})

test('multiply returns positive result', () => {
  assert.equal(multiply(3, 4), 12)
  assert.equal(multiply(2, 5), 10)
})

test('multiply returns zero when operand is zero', () => {
  assert.equal(multiply(5, 0), 0)
  assert.equal(multiply(0, 3), 0)
})
