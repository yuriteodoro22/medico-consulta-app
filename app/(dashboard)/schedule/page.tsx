"use client"

import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Calendar, Clock, Plus, Save, X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function SchedulePage() {
  const { consultations, addConsultation, patients } = useApp()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [workingHours, setWorkingHours] = useState({
    monday: { enabled: true, start: '08:00', end: '18:00' },
    tuesday: { enabled: true, start: '08:00', end: '18:00' },
    wednesday: { enabled: true, start: '08:00', end: '18:00' },
    thursday: { enabled: true, start: '08:00', end: '18:00' },
    friday: { enabled: true, start: '08:00', end: '18:00' },
    saturday: { enabled: false, start: '08:00', end: '12:00' },
    sunday: { enabled: false, start: '08:00', end: '12:00' }
  })

  const [newAppointment, setNewAppointment] = useState({
    patientId: '',
    date: '',
    time: '',
    type: 'routine' as const
  })

  const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

  // Get calendar days
  const getCalendarDays = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())
    
    const days = []
    const current = new Date(startDate)
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
    
    return days
  }

  // Get consultations for a specific date
  const getConsultationsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0]
    return consultations.filter(c => c.date === dateStr).sort((a, b) => a.time.localeCompare(b.time))
  }

  // Check if date is in current month
  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth()
  }

  // Check if date is today
  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  // Navigate months
  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  // Handle date selection
  const selectDate = (date: Date) => {
    setSelectedDate(date)
    setNewAppointment({
      ...newAppointment,
      date: date.toISOString().split('T')[0]
    })
    setShowScheduleModal(true)
  }

  // Save working hours
  const saveWorkingHours = () => {
    // In a real app, this would save to backend
    alert('Horários de trabalho salvos com sucesso!')
  }

  // Add new appointment
  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault()
    const patient = patients.find(p => p.id === newAppointment.patientId)
    if (patient) {
      addConsultation({
        patientId: newAppointment.patientId,
        patientName: patient.name,
        date: newAppointment.date,
        time: newAppointment.time,
        status: 'scheduled',
        type: newAppointment.type
      })
      setNewAppointment({
        patientId: '',
        date: '',
        time: '',
        type: 'routine'
      })
      setShowScheduleModal(false)
    }
  }

  const calendarDays = getCalendarDays()

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col 2xl:flex-row 2xl:items-center 2xl:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">
            Agendamento
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Gerencie seus horários de atendimento e consultas
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="2xl:col-span-2">
          <div className="card">
            {/* Calendar Header */}
            <div className="flex flex-col 2xl:flex-row 2xl:items-center 2xl:justify-between mb-6">
              <h2 className="text-xl font-semibold text-light-text dark:text-dark-text">
                {currentDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={previousMonth}
                  className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextMonth}
                  className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Day headers */}
              {daysOfWeek.map(day => (
                <div key={day} className="p-2 text-center text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
                  {day}
                </div>
              ))}
              
              {/* Calendar days */}
              {calendarDays.map((date, index) => {
                const dayConsultations = getConsultationsForDate(date)
                const isCurrentMonthDay = isCurrentMonth(date)
                const isTodayDay = isToday(date)
                
                return (
                  <div
                    key={index}
                    className={`min-h-[80px] p-1 border border-light-border dark:border-dark-border cursor-pointer hover:bg-light-secondary dark:hover:bg-dark-primary transition-colors ${
                      !isCurrentMonthDay ? 'opacity-30' : ''
                    } ${isTodayDay ? 'bg-light-accent/10 dark:bg-dark-accent/10' : ''}`}
                    onClick={() => selectDate(date)}
                  >
                    <div className={`text-sm font-medium mb-1 ${
                      isTodayDay ? 'text-light-accent dark:text-dark-accent' : 'text-light-text dark:text-dark-text'
                    }`}>
                      {date.getDate()}
                    </div>
                    <div className="space-y-1">
                      {dayConsultations.slice(0, 2).map(consultation => (
                        <div
                          key={consultation.id}
                          className="text-xs p-1 rounded bg-light-accent/20 dark:bg-dark-accent/20 text-light-accent dark:text-dark-accent truncate"
                        >
                          {consultation.time} - {consultation.patientName.split(' ')[0]}
                        </div>
                      ))}
                      {dayConsultations.length > 2 && (
                        <div className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                          +{dayConsultations.length - 2} mais
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">
                Horários de Trabalho
              </h3>
              <button
                onClick={saveWorkingHours}
                className="btn-primary flex items-center gap-2 text-sm px-3 py-1"
              >
                <Save className="h-4 w-4" />
                Salvar
              </button>
            </div>
            
            <div className="space-y-4">
              {Object.entries(workingHours).map(([day, hours]) => {
                const dayIndex = dayNames.indexOf(day)
                const dayName = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'][dayIndex]
                
                return (
                  <div key={day} className="flex items-center gap-3">
                    <div className="flex items-center gap-2 min-w-[80px]">
                      <input
                        type="checkbox"
                        checked={hours.enabled}
                        onChange={(e) => setWorkingHours({
                          ...workingHours,
                          [day]: { ...hours, enabled: e.target.checked }
                        })}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                      />
                      <span className="text-sm font-medium text-light-text dark:text-dark-text">
                        {dayName}
                      </span>
                    </div>
                    
                    {hours.enabled && (
                      <div className="flex items-center gap-2 flex-1">
                        <input
                          type="time"
                          value={hours.start}
                          onChange={(e) => setWorkingHours({
                            ...workingHours,
                            [day]: { ...hours, start: e.target.value }
                          })}
                          className="input text-sm py-1"
                        />
                        <span className="text-light-text-secondary dark:text-dark-text-secondary">às</span>
                        <input
                          type="time"
                          value={hours.end}
                          onChange={(e) => setWorkingHours({
                            ...workingHours,
                            [day]: { ...hours, end: e.target.value }
                          })}
                          className="input text-sm py-1"
                        />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="card">
            <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
              Agenda de Hoje
            </h3>
            
            <div className="space-y-3">
              {getConsultationsForDate(new Date()).map(consultation => (
                <div
                  key={consultation.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-light-secondary dark:bg-dark-primary"
                >
                  <div className="flex items-center justify-center w-10 h-10 bg-light-accent dark:bg-dark-accent rounded-full">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-light-text dark:text-dark-text">
                      {consultation.patientName}
                    </p>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      {consultation.time}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    consultation.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                    consultation.status === 'in-progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                    consultation.status === 'scheduled' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                    'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                  }`}>
                    {consultation.status === 'completed' ? 'Concluída' :
                     consultation.status === 'in-progress' ? 'Em andamento' :
                     consultation.status === 'scheduled' ? 'Agendada' :
                     'Cancelada'}
                  </span>
                </div>
              ))}
              
              {getConsultationsForDate(new Date()).length === 0 && (
                <p className="text-center text-light-text-secondary dark:text-dark-text-secondary py-4">
                  Nenhuma consulta agendada para hoje
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Appointment Modal */}
      {showScheduleModal && selectedDate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-dark-secondary rounded-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">
                Agendar Consulta
              </h3>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="p-1 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
              {selectedDate.toLocaleDateString('pt-BR', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            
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
                  onClick={() => setShowScheduleModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-primary flex-1">
                  Agendar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
