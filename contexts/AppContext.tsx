"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  crm: string
  specialty: string
}

interface Patient {
  id: string
  name: string
  email: string
  phone: string
  birthDate: string
  isActive: boolean
  createdAt: string
  lastConsultation?: string
  medicalHistory: string[]
}

interface Consultation {
  id: string
  patientId: string
  patientName: string
  date: string
  time: string
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
  notes?: string
  type: 'routine' | 'follow-up' | 'emergency'
}

interface AppContextType {
  // Theme
  theme: 'light' | 'dark'
  toggleTheme: () => void
  
  // Auth
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
  
  // Patients
  patients: Patient[]
  addPatient: (patient: Omit<Patient, 'id' | 'createdAt'>) => void
  updatePatient: (id: string, updates: Partial<Patient>) => void
  deletePatient: (id: string) => void
  
  // Consultations
  consultations: Consultation[]
  addConsultation: (consultation: Omit<Consultation, 'id'>) => void
  updateConsultation: (id: string, updates: Partial<Consultation>) => void
  deleteConsultation: (id: string) => void
  
  // Current consultation
  currentConsultation: Consultation | null
  setCurrentConsultation: (consultation: Consultation | null) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [user, setUser] = useState<User | null>(null)
  const [patients, setPatients] = useState<Patient[]>([])
  const [consultations, setConsultations] = useState<Consultation[]>([])
  const [currentConsultation, setCurrentConsultation] = useState<Consultation | null>(null)

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (savedTheme) {
      setTheme(savedTheme)
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark')
    }
  }, [])

  // Apply theme to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  // Initialize with mock data
  useEffect(() => {
    // Mock patients
    const mockPatients: Patient[] = [
      {
        id: '1',
        name: 'Maria Silva',
        email: 'maria@email.com',
        phone: '(11) 99999-9999',
        birthDate: '1985-03-15',
        isActive: true,
        createdAt: '2024-01-15',
        lastConsultation: '2024-01-20',
        medicalHistory: ['Hipertensão', 'Diabetes tipo 2']
      },
      {
        id: '2',
        name: 'João Santos',
        email: 'joao@email.com',
        phone: '(11) 88888-8888',
        birthDate: '1978-07-22',
        isActive: true,
        createdAt: '2024-01-10',
        lastConsultation: '2024-01-18',
        medicalHistory: ['Asma']
      },
      {
        id: '3',
        name: 'Ana Costa',
        email: 'ana@email.com',
        phone: '(11) 77777-7777',
        birthDate: '1992-11-08',
        isActive: false,
        createdAt: '2024-01-05',
        medicalHistory: []
      }
    ]

    // Mock consultations
    const mockConsultations: Consultation[] = [
      {
        id: '1',
        patientId: '1',
        patientName: 'Maria Silva',
        date: '2024-01-25',
        time: '09:00',
        status: 'scheduled',
        type: 'routine'
      },
      {
        id: '2',
        patientId: '2',
        patientName: 'João Santos',
        date: '2024-01-25',
        time: '10:30',
        status: 'scheduled',
        type: 'follow-up'
      },
      {
        id: '3',
        patientId: '1',
        patientName: 'Maria Silva',
        date: '2024-01-25',
        time: '14:00',
        status: 'completed',
        type: 'routine',
        notes: 'Paciente apresentou melhora significativa'
      }
    ]

    setPatients(mockPatients)
    setConsultations(mockConsultations)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call - accepts any email/password for testing
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockUser: User = {
      id: '1',
      name: 'Dr. João Silva',
      email: email,
      crm: 'CRM/SP 123456',
      specialty: 'Clínica Geral',
      avatar: '/placeholder.svg?height=40&width=40'
    }
    
    setUser(mockUser)
    localStorage.setItem('user', JSON.stringify(mockUser))
    return true
  }

  const register = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name || '',
      email: userData.email || '',
      crm: userData.crm || '',
      specialty: userData.specialty || '',
      avatar: '/placeholder.svg?height=40&width=40'
    }
    
    setUser(newUser)
    localStorage.setItem('user', JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const addPatient = (patient: Omit<Patient, 'id' | 'createdAt'>) => {
    const newPatient: Patient = {
      ...patient,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    }
    setPatients(prev => [...prev, newPatient])
  }

  const updatePatient = (id: string, updates: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
  }

  const deletePatient = (id: string) => {
    setPatients(prev => prev.filter(p => p.id !== id))
  }

  const addConsultation = (consultation: Omit<Consultation, 'id'>) => {
    const newConsultation: Consultation = {
      ...consultation,
      id: Date.now().toString()
    }
    setConsultations(prev => [...prev, newConsultation])
  }

  const updateConsultation = (id: string, updates: Partial<Consultation>) => {
    setConsultations(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c))
  }

  const deleteConsultation = (id: string) => {
    setConsultations(prev => prev.filter(c => c.id !== id))
  }

  // Check if user is authenticated on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user,
      patients,
      addPatient,
      updatePatient,
      deletePatient,
      consultations,
      addConsultation,
      updateConsultation,
      deleteConsultation,
      currentConsultation,
      setCurrentConsultation
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
