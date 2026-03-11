import test from 'node:test'
import assert from 'node:assert/strict'
import { add, divide } from '../src/math.js'

test('add adds two numbers', () => {
  assert.equal(add(2, 3), 5)
})

test('divide divides two numbers', () => {
  assert.equal(divide(6, 3), 2)
})

test('divide returns null when dividing by zero', () => {
  assert.equal(divide(5, 0), null)
})
