'use client'

import { createContext, useContext, useState } from 'react'
import { translate, type Locale } from '@/i18n'
import { connectWallet } from '@/services/walletService'
import type { WalletState } from '@/types/wallet'

interface AppContextValue {
  locale: Locale
  t: (key: string) => string
  toggleLocale: () => void
  wallet: WalletState
  isConnected: boolean
  shortAddress: string
  connect: () => Promise<void>
  disconnect: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('zh-CN')
  const [wallet, setWallet] = useState<WalletState>({
    address: '',
    chainId: null,
    isConnecting: false,
  })

  const isConnected = Boolean(wallet.address)
  const shortAddress = wallet.address
    ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`
    : ''

  const t = (key: string) => translate(locale, key)

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'zh-CN' ? 'en-US' : 'zh-CN'))
  }

  const connect = async () => {
    setWallet((prev) => ({ ...prev, isConnecting: true }))
    try {
      const payload = await connectWallet()
      setWallet({
        address: payload.address,
        chainId: payload.chainId,
        isConnecting: false,
      })
    } finally {
      setWallet((prev) => ({ ...prev, isConnecting: false }))
    }
  }

  const disconnect = () => {
    setWallet({
      address: '',
      chainId: null,
      isConnecting: false,
    })
  }

  const value: AppContextValue = {
    locale,
    t,
    toggleLocale,
    wallet,
    isConnected,
    shortAddress,
    connect,
    disconnect,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
