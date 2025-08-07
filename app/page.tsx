"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/contexts/AppContext'

export default function HomePage() {
  const { isAuthenticated } = useApp()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    } else {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-light-secondary to-white dark:from-dark-primary dark:to-dark-secondary">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-light-accent dark:border-dark-accent mx-auto"></div>
        <p className="mt-4 text-light-text-secondary dark:text-dark-text-secondary">
          Carregando...
        </p>
      </div>
    </div>
  )
}
