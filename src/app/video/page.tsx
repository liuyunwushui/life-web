'use client'

import { useState } from 'react'
import { useAppContext } from '@/contexts/AppContext'
import { chatWithLlm } from '@/services/llmService'

const templates = ['Cyber Dance', 'Movie Clip', 'Meme Walk', 'Anime Hero']

export default function VideoPage() {
  const { t } = useAppContext()
  const [mode, setMode] = useState<'prompt' | 'template'>('prompt')
  const [usdtBalance] = useState(26.5)
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  async function generateVideoCopy() {
    if (!prompt.trim()) return
    setLoading(true)
    try {
      const llmResult = await chatWithLlm({
        prompt: `为图生视频生成一个3-10秒的镜头脚本: ${prompt}`,
        scene: 'video-studio',
      })
      setResult(llmResult.text || '已提交视频任务，稍后在时间线查看。')
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      setResult(`生成失败: ${message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page">
      <h1>{t('video.title')}</h1>
      <div className="card">
        <p>
          {t('video.balance')}: <strong>{usdtBalance.toFixed(2)}</strong>
        </p>
        <button>{t('video.recharge')}</button>
      </div>

      <div className="card">
        <div className="tabs">
          <button className={mode === 'prompt' ? 'active' : ''} onClick={() => setMode('prompt')}>
            {t('video.promptMode')}
          </button>
          <button
            className={mode === 'template' ? 'active' : ''}
            onClick={() => setMode('template')}
          >
            {t('video.templateMode')}
          </button>
        </div>

        {mode === 'prompt' ? (
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={3}
            placeholder={t('video.placeholder')}
          />
        ) : (
          <div className="chips">
            {templates.map((item) => (
              <button key={item} onClick={() => setPrompt(item)}>
                {item}
              </button>
            ))}
          </div>
        )}
        <button onClick={generateVideoCopy} disabled={loading}>
          {loading ? t('common.loading') : t('video.run')}
        </button>
        {result ? <p>{result}</p> : null}
      </div>
    </section>
  )
}
