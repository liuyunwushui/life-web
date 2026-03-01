import { BrowserProvider } from 'ethers'
import type { EthereumProvider } from '@/types/wallet'

function getEthereumProvider(): EthereumProvider | null {
  const { ethereum } = window as Window & { ethereum?: EthereumProvider }
  return ethereum ?? null
}

export async function connectWallet() {
  const ethereum = getEthereumProvider()
  if (!ethereum) {
    throw new Error('MetaMask/EVM wallet not found')
  }

  const provider = new BrowserProvider(ethereum as never)
  const accounts = (await ethereum.request({
    method: 'eth_requestAccounts',
  })) as string[]
  const network = await provider.getNetwork()

  return {
    address: accounts[0] ?? '',
    chainId: Number(network.chainId),
  }
}
