'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { EnquiryDrawer } from './enquiry-drawer'

export type EnquiryMode = 'account' | 'sales'
export type EnquiryPack = 0 | 1 | 2 | 'custom' | null

type OpenOptions = { pack?: EnquiryPack; mode?: EnquiryMode }

type EnquiryContextValue = { openEnquiry: (options?: OpenOptions) => void }

const EnquiryContext = createContext<EnquiryContextValue | null>(null)

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [session, setSession] = useState({ id: 0, pack: null as EnquiryPack, mode: 'account' as EnquiryMode })

  const openEnquiry = useCallback((options?: OpenOptions) => {
    setSession((prev) => ({
      id: prev.id + 1,
      pack: options?.pack ?? null,
      mode: options?.mode ?? 'account',
    }))
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ openEnquiry }), [openEnquiry])

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryDrawer
        key={session.id}
        open={open}
        onOpenChange={setOpen}
        initialPack={session.pack}
        mode={session.mode}
      />
    </EnquiryContext.Provider>
  )
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error('useEnquiry must be used within EnquiryProvider')
  return ctx
}
