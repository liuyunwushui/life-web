'use client'

import { useAppContext } from '@/contexts/AppContext'

export default function MePage() {
  const { t, wallet } = useAppContext()
  const displayWallet = wallet.address || t('common.notConnected')

  return (
    <section className="page">
      <h1>{t('me.title')}</h1>

      <div className="card">
        <h2>{t('me.points')}</h2>
        <ul>
          <li>Daily Sign-in +10</li>
          <li>Take Over +30</li>
          <li>Invite User +100</li>
        </ul>
      </div>

      <div className="card">
        <h2>{t('me.tasks')}</h2>
        <ul>
          <li>完成一次偶遇</li>
          <li>发布一次广场内容</li>
          <li>分享一次视频到社媒</li>
        </ul>
      </div>

      <div className="card">
        <h2>{t('me.wallet')}</h2>
        <p>{displayWallet}</p>
      </div>
    </section>
  )
}
