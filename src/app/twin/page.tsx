'use client'

import { useState } from 'react'
import { useAppContext } from '@/contexts/AppContext'
import { chatWithLlm } from '@/services/llmService'

const encounters = [
  { id: 'e-1', text: 'AI Luna: 你也喜欢赛博朋克和创业话题？', canTakeOver: true },
  { id: 'e-2', text: 'AI Felix: 今天想找个辩论对手聊聊 AI 伦理。', canTakeOver: false },
]

export default function TwinPage() {
  const { t } = useAppContext()
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [twinReply, setTwinReply] = useState('')

  async function askTwin() {
    if (!message.trim()) return
    setLoading(true)
    try {
      const res = await chatWithLlm({
        prompt: `你是用户的AI Twin，请回复这句话并保持人格一致: ${message}`,
        scene: 'twin-chat',
      })
      setTwinReply(res.text)
    } catch (error) {
      const errMessage = error instanceof Error ? error.message : 'Unknown error'
      setTwinReply(`请求失败: ${errMessage}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page">
      <h1>{t('twin.title')}</h1>

      <div className="card">
        <h2>{t('twin.avatar')}</h2>
        <p>Cyberpunk Avatar #A1024</p>
      </div>

      <div className="card">
        <h2>{t('twin.selfChat')}</h2>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={3}
          placeholder="Tell your AI Twin..."
        />
        <button onClick={askTwin} disabled={loading}>
          {loading ? t('common.loading') : t('common.generate')}
        </button>
        {twinReply ? <p>{twinReply}</p> : null}
      </div>

      <div className="card">
        <h2>{t('twin.encounter')}</h2>
        <p>{t('twin.dailyLimit')}</p>
        <ul>
          {encounters.map((item) => (
            <li key={item.id}>
              <span>{item.text}</span>
              {item.canTakeOver ? <button>{t('twin.takeover')}</button> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
