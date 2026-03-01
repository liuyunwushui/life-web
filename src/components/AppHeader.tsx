'use client'

import { useAppContext } from '@/contexts/AppContext'

export function AppHeader() {
  const { locale, t, toggleLocale, wallet, isConnected, shortAddress, connect, disconnect } =
    useAppContext()

  const langLabel = locale === 'zh-CN' ? 'EN' : '中'
  const chainLabel = wallet.chainId ? `Chain ${wallet.chainId}` : 'No Chain'

  const walletButtonTitle = (() => {
    if (wallet.isConnecting) return t('common.loading')
    if (isConnected) return `${t('common.walletConnected')} ${shortAddress}`
    return t('common.connectWallet')
  })()

  async function onWalletClick() {
    if (isConnected) {
      disconnect()
      return
    }
    try {
      await connect()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      window.alert(message)
    }
  }

  return (
    <header className="app-header">
      <div className="brand">
        <strong>{t('common.appName')}</strong>
        <span className="chain-badge">{chainLabel}</span>
      </div>
      <div className="actions icon-actions">
        <button className="header-icon-btn" onClick={toggleLocale} title={t('common.switchLang')}>
          {langLabel}
        </button>
        <button
          className="header-icon-btn wallet-icon-btn"
          onClick={onWalletClick}
          title={walletButtonTitle}
          disabled={wallet.isConnecting}
        >
          W
          <span className={`status-dot${isConnected ? ' online' : ''}`} />
        </button>
      </div>
    </header>
  )
}
