"use client"

import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Plus, Search, Filter, Edit, Trash2, Eye, Phone, Mail, Calendar, User, MoreVertical } from 'lucide-react'
import PatientModal from '@/components/PatientModal'

export default function PatientsPage() {
  const { patients, deletePatient } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [showEditModal, setShowEditModal] = useState(false)

  // Filter patients
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'active' && patient.isActive) ||
                         (filterStatus === 'inactive' && !patient.isActive)
    return matchesSearch && matchesFilter
  })



  const calculateAge = (birthDate: string) => {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">
            Pacientes
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Gerencie seus pacientes e histórico médico
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Novo Paciente
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-light-text-secondary dark:text-dark-text-secondary" />
              <input
                type="text"
                placeholder="Buscar pacientes..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              className="input"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
            >
              <option value="all">Todos</option>
              <option value="active">Ativos</option>
              <option value="inactive">Inativos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="bg-blue-500 p-3 rounded-xl">
              <User className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-light-text dark:text-dark-text">
                {patients.length}
              </p>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Total de Pacientes
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="bg-green-500 p-3 rounded-xl">
              <User className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-light-text dark:text-dark-text">
                {patients.filter(p => p.isActive).length}
              </p>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Pacientes Ativos
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="bg-gray-500 p-3 rounded-xl">
              <User className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-light-text dark:text-dark-text">
                {patients.filter(p => !p.isActive).length}
              </p>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Pacientes Inativos
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Patients List */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border">
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Paciente
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Contato
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Idade
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Status
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Última Consulta
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-light-border dark:border-dark-border hover:bg-light-secondary dark:hover:bg-dark-primary">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-light-accent dark:bg-dark-accent rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">
                          {patient.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-light-text dark:text-dark-text">
                          {patient.name}
                        </p>
                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                          {patient.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-light-text-secondary dark:text-dark-text-secondary" />
                        <span className="text-light-text dark:text-dark-text">{patient.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-light-text-secondary dark:text-dark-text-secondary" />
                        <span className="text-light-text dark:text-dark-text">{patient.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-light-text dark:text-dark-text">
                      {calculateAge(patient.birthDate)} anos
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      patient.isActive 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                    }`}>
                      {patient.isActive ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-light-text dark:text-dark-text">
                      {patient.lastConsultation 
                        ? new Date(patient.lastConsultation).toLocaleDateString('pt-BR')
                        : 'Nunca'
                      }
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedPatient(patient)
                          setShowEditModal(true)
                        }}
                        className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary hover:text-light-accent dark:hover:text-dark-accent"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deletePatient(patient.id)}
                        className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PatientModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        mode="add"
      />

      <PatientModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setSelectedPatient(null)
        }}
        patient={selectedPatient}
        mode="edit"
      />
    </div>
  )
}
