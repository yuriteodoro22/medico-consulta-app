"use client"

import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { useRouter } from 'next/navigation'
import { Users, Calendar, Clock, TrendingUp, Activity, UserCheck, UserX, CalendarDays, Stethoscope } from 'lucide-react'
import PatientModal from '@/components/PatientModal'
import AppointmentModal from '@/components/AppointmentModal'

export default function DashboardPage() {
  const { user, patients, consultations } = useApp()
  const router = useRouter()
  const [showAddModal, setShowAddModal] = useState(false)
  const [showAppointmentModal, setShowAppointmentModal] = useState(false)

  // Calculate statistics
  const activePatients = patients.filter(p => p.isActive).length
  const inactivePatients = patients.filter(p => !p.isActive).length
  const totalConsultations = consultations.length
  const todayConsultations = consultations.filter(c => {
    const today = new Date().toISOString().split('T')[0]
    return c.date === today
  }).length
  const scheduledConsultations = consultations.filter(c => c.status === 'scheduled').length

  // Get next consultation
  const nextConsultation = consultations
    .filter(c => c.status === 'scheduled')
    .sort((a, b) => new Date(`${a.date} ${a.time}`).getTime() - new Date(`${b.date} ${b.time}`).getTime())[0]



  const stats = [
    {
      name: 'Total de Pacientes',
      value: patients.length,
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: 'Pacientes Ativos',
      value: activePatients,
      icon: UserCheck,
      color: 'bg-green-500',
      change: '+8%',
      changeType: 'positive'
    },
    {
      name: 'Pacientes Inativos',
      value: inactivePatients,
      icon: UserX,
      color: 'bg-gray-500',
      change: '-2%',
      changeType: 'negative'
    },
    {
      name: 'Consultas Agendadas',
      value: scheduledConsultations,
      icon: Calendar,
      color: 'bg-purple-500',
      change: '+15%',
      changeType: 'positive'
    },
    {
      name: 'Consultas Hoje',
      value: todayConsultations,
      icon: Clock,
      color: 'bg-orange-500',
      change: '0%',
      changeType: 'neutral'
    },
    {
      name: 'Total de Consultas',
      value: totalConsultations,
      icon: Activity,
      color: 'bg-indigo-500',
      change: '+25%',
      changeType: 'positive'
    }
  ]

  const recentConsultations = consultations
    .sort((a, b) => new Date(`${b.date} ${b.time}`).getTime() - new Date(`${a.date} ${a.time}`).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">
            Bem-vindo, {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Aqui está um resumo das suas atividades médicas
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            {new Date().toLocaleDateString('pt-BR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.name}
              className="card hover:shadow-md transition-shadow duration-200"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
                    {stat.name}
                  </p>
                  <p className="text-3xl font-bold text-light-text dark:text-dark-text mt-2">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600 dark:text-green-400' :
                      stat.changeType === 'negative' ? 'text-red-600 dark:text-red-400' :
                      'text-gray-600 dark:text-gray-400'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary ml-1">
                      vs mês anterior
                    </span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Next Consultation */}
      {nextConsultation && (
        <div className="card bg-gradient-to-r from-light-accent to-light-purple dark:from-dark-accent dark:to-dark-purple text-white">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-xl">
              <CalendarDays className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">Próxima Consulta</h3>
              <p className="text-white/90">
                {nextConsultation.patientName} - {new Date(`${nextConsultation.date} ${nextConsultation.time}`).toLocaleDateString('pt-BR')} às {nextConsultation.time}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/80">
                {new Date(`${nextConsultation.date} ${nextConsultation.time}`) > new Date() ? 'Em breve' : 'Agora'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Consultations */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">
              Consultas Recentes
            </h3>
            <button 
              onClick={() => router.push('/consultations')}
              className="text-light-accent dark:text-dark-accent hover:opacity-80 text-sm font-medium"
            >
              Ver todas
            </button>
          </div>
          <div className="space-y-4">
            {recentConsultations.map((consultation) => (
              <div
                key={consultation.id}
                className="flex items-center gap-4 p-3 rounded-lg bg-light-secondary dark:bg-dark-primary"
              >
                <div className={`w-3 h-3 rounded-full ${
                  consultation.status === 'completed' ? 'bg-green-500' :
                  consultation.status === 'in-progress' ? 'bg-blue-500' :
                  consultation.status === 'scheduled' ? 'bg-yellow-500' :
                  'bg-red-500'
                }`} />
                <div className="flex-1">
                  <p className="font-medium text-light-text dark:text-dark-text">
                    {consultation.patientName}
                  </p>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {new Date(`${consultation.date} ${consultation.time}`).toLocaleDateString('pt-BR')} às {consultation.time}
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
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-6">
            Ações Rápidas
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setShowAddModal(true)}
              className="p-4 rounded-lg border-2 border-dashed border-light-border dark:border-dark-border hover:border-light-accent dark:hover:border-dark-accent hover:bg-light-secondary dark:hover:bg-dark-primary transition-all duration-200 group"
            >
              <Users className="h-8 w-8 text-light-text-secondary dark:text-dark-text-secondary group-hover:text-light-accent dark:group-hover:text-dark-accent mx-auto mb-2" />
              <p className="text-sm font-medium text-light-text dark:text-dark-text">
                Novo Paciente
              </p>
            </button>
            
            <button 
              onClick={() => setShowAppointmentModal(true)}
              className="p-4 rounded-lg border-2 border-dashed border-light-border dark:border-dark-border hover:border-light-accent dark:hover:border-dark-accent hover:bg-light-secondary dark:hover:bg-dark-primary transition-all duration-200 group"
            >
              <Calendar className="h-8 w-8 text-light-text-secondary dark:text-dark-text-secondary group-hover:text-light-accent dark:group-hover:text-dark-accent mx-auto mb-2" />
              <p className="text-sm font-medium text-light-text dark:text-dark-text">
                Agendar Consulta
              </p>
            </button>
            
            <button className="p-4 rounded-lg border-2 border-dashed border-light-border dark:border-dark-border hover:border-light-accent dark:hover:border-dark-accent hover:bg-light-secondary dark:hover:bg-dark-primary transition-all duration-200 group">
              <Stethoscope className="h-8 w-8 text-light-text-secondary dark:text-dark-text-secondary group-hover:text-light-accent dark:group-hover:text-dark-accent mx-auto mb-2" />
              <p className="text-sm font-medium text-light-text dark:text-dark-text">
                Iniciar Consulta
              </p>
            </button>
            
            <button className="p-4 rounded-lg border-2 border-dashed border-light-border dark:border-dark-border hover:border-light-accent dark:hover:border-dark-accent hover:bg-light-secondary dark:hover:bg-dark-primary transition-all duration-200 group">
              <TrendingUp className="h-8 w-8 text-light-text-secondary dark:text-dark-text-secondary group-hover:text-light-accent dark:group-hover:text-dark-accent mx-auto mb-2" />
              <p className="text-sm font-medium text-light-text dark:text-dark-text">
                Relatórios
              </p>
            </button>
          </div>
        </div>
      </div>

      <PatientModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        mode="add"
      />
      
      <AppointmentModal
        isOpen={showAppointmentModal}
        onClose={() => setShowAppointmentModal(false)}
      />
    </div>
  )
}
