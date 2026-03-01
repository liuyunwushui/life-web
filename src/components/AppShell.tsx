'use client'

import { AppHeader } from '@/components/AppHeader'
import { BottomNav } from '@/components/BottomNav'

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <div className="bg-aurora" aria-hidden="true" />
      <AppHeader />
      <main className="page-container">{children}</main>
      <BottomNav />
    </div>
  )
}
