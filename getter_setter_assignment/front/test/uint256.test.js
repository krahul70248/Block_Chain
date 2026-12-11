import test from 'node:test'
import assert from 'node:assert/strict'
import { parseUint256 } from '../src/uint256.js'

test('accepts zero and leading zeros', () => {
  assert.equal(parseUint256('0'), 0n)
  assert.equal(parseUint256('00042'), 42n)
})
test('preserves integers above JavaScript safe integer limit', () => {
  assert.equal(parseUint256('9007199254740993'), 9007199254740993n)
})
test('accepts maximum Solidity uint256', () => {
  const max = (1n << 256n) - 1n
  assert.equal(parseUint256(max.toString()), max)
})
test('rejects overflow', () => {
  assert.throws(() => parseUint256((1n << 256n).toString()), /maximum/)
  assert.throws(() => parseUint256('9'.repeat(1000)), /maximum/)
})
for (const input of ['', ' ', '-1', '+1', '1.5', '1e3', '0xff', '42\n', null, 42]) {
  test('rejects invalid input ' + JSON.stringify(input), () => {
    assert.throws(() => parseUint256(input), /whole number/)
  })
}
