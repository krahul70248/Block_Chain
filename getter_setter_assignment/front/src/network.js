// EIP-695 / EIP-1474 eth_chainId results are canonical hexadecimal quantities.
function parseWalletChainId(value) {
  if (typeof value !== 'string' || !/^0x(?:0|[1-9a-fA-F][0-9a-fA-F]*)$/.test(value)) {
    throw new Error('Invalid wallet chain ID')
  }
  return BigInt(value)
}
// Compare without rounding.
export async function checkContractNetwork(wallet, address, expectedChainId) {
  if (!/^0x[0-9a-fA-F]{40}$/.test(address || '') || /^0x0{40}$/.test(address)) {
    throw new Error('Configure a valid nonzero contract address')
  }
  if (!/^[1-9][0-9]*$/.test(expectedChainId || '')) {
    throw new Error('Configure a positive decimal chain ID')
  }
  const actual = await wallet.request({ method: 'eth_chainId' })
  if (parseWalletChainId(actual) !== BigInt(expectedChainId)) {
    throw new Error('Wrong network: switch to chain ' + expectedChainId)
  }
  const code = await wallet.request({ method: 'eth_getCode', params: [address, 'latest'] })
  if (typeof code !== 'string' || !/^0x(?:[0-9a-fA-F]{2})+$/.test(code)) {
    throw new Error('No contract bytecode at the configured address')
  }
  // A switch may have occurred while the asynchronous code check was running.
  const confirmed = await wallet.request({ method: 'eth_chainId' })
  if (parseWalletChainId(confirmed) !== BigInt(expectedChainId)) {
    throw new Error('Network changed during validation')
  }
}
