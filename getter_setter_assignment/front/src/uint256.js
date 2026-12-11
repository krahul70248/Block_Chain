// Keep values as bigint: Number cannot represent the full Solidity uint256 range.
const MAX_UINT256 = (1n << 256n) - 1n

export function parseUint256(input) {
  if (typeof input !== 'string' || !/^[0-9]+$/.test(input)) {
    throw new Error('Enter a non-negative whole number in decimal notation')
  }
  const digits = input.replace(/^0+(?=\d)/, '')
  if (digits.length > 78) throw new Error('Value exceeds uint256 maximum')
  const value = BigInt(digits)
  if (value > MAX_UINT256) throw new Error('Value exceeds uint256 maximum')
  return value
}
