'use client'

import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useApp } from '@/contexts/AppContext'

interface AppointmentModalProps {
  isOpen: boolean
  onClose: () => void
  selectedDate?: Date | null
  onSubmit?: (data: any) => void
  patients?: any[]
  title?: string
  submitText?: string
}

export default function AppointmentModal({ 
  isOpen, 
  onClose, 
  selectedDate, 
  onSubmit, 
  patients: propPatients, 
  title = 'Agendar Consulta', 
  submitText = 'Agendar' 
}: AppointmentModalProps) {
  const { patients: contextPatients, addConsultation } = useApp()
  const patients = propPatients || contextPatients
  
  const [newAppointment, setNewAppointment] = useState({
    patientId: '',
    date: '',
    time: '',
    type: 'routine' as const
  })

  // Set date when selectedDate is provided (for calendar integration)
  useEffect(() => {
    if (selectedDate) {
      const dateString = selectedDate.toISOString().split('T')[0]
      setNewAppointment(prev => ({ ...prev, date: dateString }))
    }
  }, [selectedDate])

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault()
    const patient = patients.find(p => p.id === newAppointment.patientId)
    if (patient) {
      const appointmentData = {
        patientId: newAppointment.patientId,
        patientName: patient.name,
        date: newAppointment.date,
        time: newAppointment.time,
        status: 'scheduled' as const,
        type: newAppointment.type
      }
      
      if (onSubmit) {
        onSubmit(appointmentData)
      } else {
        addConsultation(appointmentData)
      }
      
      setNewAppointment({
        patientId: '',
        date: '',
        time: '',
        type: 'routine'
      })
      onClose()
    }
  }

  const handleClose = () => {
    setNewAppointment({
      patientId: '',
      date: '',
      time: '',
      type: 'routine'
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed !mt-0 inset-0 bg-black bg-opacity-50 flex items-start justify-center z-[60] p-4 pt-20">
      <div className="bg-white dark:bg-dark-secondary rounded-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">
            {selectedDate ? title : title}
          </h3>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        {selectedDate && (
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
            {selectedDate.toLocaleDateString('pt-BR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        )}
        
        <form onSubmit={handleAddAppointment} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Paciente
            </label>
            <select
              required
              className="input"
              value={newAppointment.patientId}
              onChange={(e) => setNewAppointment({...newAppointment, patientId: e.target.value})}
            >
              <option value="">Selecione um paciente</option>
              {patients.filter(p => p.isActive).map(patient => (
                <option key={patient.id} value={patient.id}>
                  {patient.name}
                </option>
              ))}
            </select>
          </div>
          
          {!selectedDate && (
            <div>
              <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                Data
              </label>
              <input
                type="date"
                required
                className="input"
                value={newAppointment.date}
                onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Horário
            </label>
            <input
              type="time"
              required
              className="input"
              value={newAppointment.time}
              onChange={(e) => setNewAppointment({...newAppointment, time: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Tipo de Consulta
            </label>
            <select
              className="input"
              value={newAppointment.type}
              onChange={(e) => setNewAppointment({...newAppointment, type: e.target.value as any})}
            >
              <option value="routine">Consulta de Rotina</option>
              <option value="follow-up">Retorno</option>
              <option value="emergency">Emergência</option>
            </select>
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
              {submitText}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}