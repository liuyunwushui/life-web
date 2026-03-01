'use client'

import { useAppContext } from '@/contexts/AppContext'

const contacts = ['AI Luna', 'Neo', 'Alice']
const sessions = [
  { id: '1', name: 'AI Luna', message: '今晚要不要让 AI 先聊一轮？' },
  { id: '2', name: 'Neo', message: '我刚发布了一个视频模板。' },
]

export default function ImPage() {
  const { t } = useAppContext()

  return (
    <section className="page">
      <h1>{t('im.title')}</h1>

      <div className="card">
        <h2>{t('im.contacts')}</h2>
        <div className="chips">
          {contacts.map((person) => (
            <span className="chip" key={person}>
              {person}
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>{t('im.sessions')}</h2>
        <ul>
          {sessions.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong>
              <p>{item.message}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
