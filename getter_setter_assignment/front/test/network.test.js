import test from 'node:test'
import assert from 'node:assert/strict'
import { checkContractNetwork } from '../src/network.js'

const address = '0x' + 'a'.repeat(40)
function wallet(chain = '0x7a69', code = '0x6000', confirmed = chain) {
  let checks = 0
  return { request: async ({method, params}) => {
    if (method === 'eth_chainId') return checks++ ? confirmed : chain
    assert.equal(method, 'eth_getCode')
    assert.deepEqual(params, [address, 'latest'])
    return code
  }}
}
test('accepts configured network and deployed bytecode', async () => {
  await checkContractNetwork(wallet(), address, '31337')
})
test('rejects wrong network before reading bytecode', async () => {
  const calls = []
  await assert.rejects(checkContractNetwork({request: async ({method}) => { calls.push(method); return '0x1' }}, address, '31337'), /Wrong network/)
  assert.deepEqual(calls, ['eth_chainId'])
})
test('rejects empty contract code', async () => {
  await assert.rejects(checkContractNetwork(wallet('0x7a69', '0x'), address, '31337'), /No contract/)
})
test('rejects network changes during bytecode lookup', async () => {
  await assert.rejects(checkContractNetwork(wallet('0x7a69', '0x6000', '0x1'), address, '31337'), /Network changed/)
})
test('requires explicit valid deployment configuration', async () => {
  for (const bad of ['', 'bad', '0x' + '0'.repeat(40)]) {
    await assert.rejects(checkContractNetwork(wallet(), bad, '31337'), /address/)
  }
  for (const bad of ['', '0', '-1', '1e3']) {
    await assert.rejects(checkContractNetwork(wallet(), address, bad), /chain ID/)
  }
})

test('rejects coercible malformed chain IDs before asking for contract bytecode', async () => {
  for (const reply of [true, 31337, '31337', ' 0x7a69 ', '0x07a69', ['0x7a69']]) {
    const calls = []
    await assert.rejects(checkContractNetwork({request: async ({method}) => {calls.push(method); return method === 'eth_chainId' ? reply : '0x6000'}}, address, reply === true ? '1' : '31337'), /Invalid wallet chain ID/)
    assert.deepEqual(calls, ['eth_chainId'])
  }
})
test('rejects malformed chain confirmation after bytecode lookup', async () => {
  await assert.rejects(checkContractNetwork(wallet('0x7a69', '0x6000', 31337), address, '31337'), /Invalid wallet chain ID/)
})
