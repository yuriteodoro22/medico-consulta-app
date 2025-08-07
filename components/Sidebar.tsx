"use client"

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useApp } from '@/contexts/AppContext'
import { LayoutDashboard, Users, Calendar, Stethoscope, Settings, LogOut, Menu, X, Sun, Moon, User } from 'lucide-react'

const menuItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard
  },
  {
    name: 'Pacientes',
    href: '/patients',
    icon: Users
  },
  {
    name: 'Consultas',
    href: '/consultations',
    icon: Stethoscope
  },
  {
    name: 'Agendamento',
    href: '/schedule',
    icon: Calendar
  },
  {
    name: 'Configurações',
    href: '/settings',
    icon: Settings
  }
]

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout, theme, toggleTheme } = useApp()

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-dark-secondary shadow-lg border border-light-border dark:border-dark-border"
      >
        <Menu className="h-6 w-6 text-light-text dark:text-dark-text" />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-dark-secondary border-r border-light-border dark:border-dark-border transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-light-border dark:border-dark-border">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-light-accent dark:bg-dark-accent rounded-lg flex items-center justify-center">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">MediConsulta</span>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-1 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary"
            >
              <X className="h-5 w-5 text-light-text dark:text-dark-text" />
            </button>
          </div>

          {/* User info */}
          <div className="p-6 border-b border-light-border dark:border-dark-border">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-light-accent dark:bg-dark-accent flex items-center justify-center">
                <User className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-light-text dark:text-dark-text truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary truncate">
                  {user?.crm}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-light-border dark:border-dark-border space-y-2">
            <button
              onClick={toggleTheme}
              className="sidebar-item w-full"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
              <span className="font-medium">
                {theme === 'light' ? 'Modo Escuro' : 'Modo Claro'}
              </span>
            </button>
            
            <button
              onClick={handleLogout}
              className="sidebar-item w-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut className="h-5 w-5" />
              <span className="font-medium">Sair</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
