"use client"

import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'

interface PatientModalProps {
  isOpen: boolean
  onClose: () => void
  patient?: any
  mode: 'add' | 'edit'
}

export default function PatientModal({ isOpen, onClose, patient, mode }: PatientModalProps) {
  const { addPatient, updatePatient } = useApp()
  
  const [formData, setFormData] = useState({
    name: patient?.name || '',
    email: patient?.email || '',
    phone: patient?.phone || '',
    birthDate: patient?.birthDate || '',
    isActive: patient?.isActive ?? true,
    medicalHistory: patient?.medicalHistory || []
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (mode === 'add') {
      addPatient(formData)
    } else if (mode === 'edit' && patient) {
      updatePatient(patient.id, formData)
    }
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      birthDate: '',
      isActive: true,
      medicalHistory: []
    })
    
    onClose()
  }

  const handleClose = () => {
    // Reset form when closing
    setFormData({
      name: patient?.name || '',
      email: patient?.email || '',
      phone: patient?.phone || '',
      birthDate: patient?.birthDate || '',
      isActive: patient?.isActive ?? true,
      medicalHistory: patient?.medicalHistory || []
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed !mt-0 inset-0  bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-secondary rounded-xl p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
          {mode === 'add' ? 'Novo Paciente' : 'Editar Paciente'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Nome Completo
            </label>
            <input
              type="text"
              required
              className="input"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Email
            </label>
            <input
              type="email"
              required
              className="input"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Telefone
            </label>
            <input
              type="tel"
              required
              className="input"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Data de Nascimento
            </label>
            <input
              type="date"
              required
              className="input"
              value={formData.birthDate}
              onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id={`isActive-${mode}`}
              checked={formData.isActive}
              onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
            />
            <label htmlFor={`isActive-${mode}`} className="text-sm text-light-text dark:text-dark-text">
              Paciente ativo
            </label>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primary flex-1">
              {mode === 'add' ? 'Salvar' : 'Atualizar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}