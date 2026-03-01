export interface WalletState {
  address: string
  chainId: number | null
  isConnecting: boolean
}

export interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
}
