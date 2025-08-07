"use client"

import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Plus, Search, Filter, Play, Edit, Trash2, Clock, Calendar, User, Stethoscope, Mic, MicOff, Save, FileText } from 'lucide-react'
import { medicalTemplates, fillTemplateWithAI, MedicalTemplate } from '@/data/medicalTemplates'
import { X, Sparkles } from 'lucide-react'
import AppointmentModal from '@/components/AppointmentModal'

export default function ConsultationsPage() {
  const { consultations, patients, addConsultation, updateConsultation, deleteConsultation, setCurrentConsultation } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'scheduled' | 'in-progress' | 'completed' | 'cancelled'>('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showConsultationModal, setShowConsultationModal] = useState(false)
  const [selectedConsultation, setSelectedConsultation] = useState<any>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [notes, setNotes] = useState('')



  const [selectedTemplate, setSelectedTemplate] = useState<MedicalTemplate | null>(null)
  const [templateData, setTemplateData] = useState<Record<string, string>>({})
  const [transcriptionHistory, setTranscriptionHistory] = useState<Array<{timestamp: string, text: string}>>([])

  // Filter consultations
  const filteredConsultations = consultations.filter(consultation => {
    const matchesSearch = consultation.patientName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || consultation.status === filterStatus
    return matchesSearch && matchesFilter
  })



  const startConsultation = (consultation: any) => {
    setSelectedConsultation(consultation)
    setCurrentConsultation(consultation)
    setNotes(consultation.notes || '')
    setShowConsultationModal(true)
    updateConsultation(consultation.id, { status: 'in-progress' })
  }

  const saveConsultationNotes = () => {
    if (selectedConsultation) {
      updateConsultation(selectedConsultation.id, { 
        notes: notes,
        status: 'completed'
      })
      setShowConsultationModal(false)
      setSelectedConsultation(null)
      setNotes('')
      setSelectedTemplate(null)
      setTemplateData({})
    }
  }

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true)
      // Simular transcrição em tempo real
      const interval = setInterval(() => {
        const transcriptions = [
          "Paciente relata dor de cabeça há 3 dias",
          "Dor é pulsátil, localizada na região frontal",
          "Não apresenta febre, náuseas ou vômitos",
          "Pressão arterial 140/90 mmHg",
          "Paciente em bom estado geral"
        ]
        
        const randomTranscription = transcriptions[Math.floor(Math.random() * transcriptions.length)]
        const timestamp = new Date().toLocaleTimeString()
        
        setTranscriptionHistory(prev => [...prev, { timestamp, text: randomTranscription }])
        setNotes(prev => prev + (prev ? '\n\n' : '') + `[${timestamp}] ${randomTranscription}`)
      }, 2000)
      
      // Parar após 10 segundos
      setTimeout(() => {
        clearInterval(interval)
        setIsRecording(false)
      }, 10000)
    } else {
      setIsRecording(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled': return 'Agendada'
      case 'in-progress': return 'Em andamento'
      case 'completed': return 'Concluída'
      case 'cancelled': return 'Cancelada'
      default: return status
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">
            Consultas
          </h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
            Gerencie suas consultas e atendimentos
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Nova Consulta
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
                placeholder="Buscar consultas..."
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
              <option value="all">Todas</option>
              <option value="scheduled">Agendadas</option>
              <option value="in-progress">Em andamento</option>
              <option value="completed">Concluídas</option>
              <option value="cancelled">Canceladas</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="bg-yellow-500 p-3 rounded-xl">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-light-text dark:text-dark-text">
                {consultations.filter(c => c.status === 'scheduled').length}
              </p>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Agendadas
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="bg-blue-500 p-3 rounded-xl">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-light-text dark:text-dark-text">
                {consultations.filter(c => c.status === 'in-progress').length}
              </p>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Em Andamento
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="bg-green-500 p-3 rounded-xl">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-light-text dark:text-dark-text">
                {consultations.filter(c => c.status === 'completed').length}
              </p>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Concluídas
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="bg-purple-500 p-3 rounded-xl">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-light-text dark:text-dark-text">
                {consultations.length}
              </p>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Total
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Consultations List */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border">
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Paciente
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Data/Hora
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Tipo
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Status
                </th>
                <th className="text-left py-3 px-4 font-medium text-light-text dark:text-dark-text">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredConsultations.map((consultation) => (
                <tr key={consultation.id} className="border-b border-light-border dark:border-dark-border hover:bg-light-secondary dark:hover:bg-dark-primary">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-light-accent dark:bg-dark-accent rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">
                          {consultation.patientName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-light-text dark:text-dark-text">
                          {consultation.patientName}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-light-text-secondary dark:text-dark-text-secondary" />
                        <span className="text-light-text dark:text-dark-text">
                          {new Date(consultation.date).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-light-text-secondary dark:text-dark-text-secondary" />
                        <span className="text-light-text dark:text-dark-text">{consultation.time}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-light-text dark:text-dark-text capitalize">
                      {consultation.type === 'routine' ? 'Rotina' : 
                       consultation.type === 'follow-up' ? 'Retorno' : 
                       'Emergência'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(consultation.status)}`}>
                      {getStatusText(consultation.status)}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {consultation.status === 'scheduled' && (
                        <button
                          onClick={() => startConsultation(consultation)}
                          className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary hover:text-green-500"
                          title="Iniciar consulta"
                        >
                          <Play className="h-4 w-4" />
                        </button>
                      )}
                      {consultation.status === 'in-progress' && (
                        <button
                          onClick={() => startConsultation(consultation)}
                          className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary hover:text-blue-500"
                          title="Continuar consulta"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteConsultation(consultation.id)}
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

      {/* Add Consultation Modal */}
      {showAddModal && (
        <AppointmentModal
           isOpen={showAddModal}
           onClose={() => setShowAddModal(false)}
           title="Nova Consulta"
         />
      )}

      {/* Enhanced Consultation Modal */}
      {showConsultationModal && selectedConsultation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-dark-secondary rounded-xl w-full max-w-7xl max-h-[95vh] flex">
            {/* Patient Info Sidebar */}
            <div className="w-80 bg-light-secondary dark:bg-dark-primary p-6 overflow-y-auto">
              <div className="space-y-6">
                {/* Patient Header */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-light-accent dark:bg-dark-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">
                      {selectedConsultation.patientName.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-light-text dark:text-dark-text">
                    {selectedConsultation.patientName}
                  </h3>
                  <p className="text-light-text-secondary dark:text-dark-text-secondary">
                    {new Date(selectedConsultation.date).toLocaleDateString('pt-BR')} - {selectedConsultation.time}
                  </p>
                </div>

                {/* Patient Details */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-light-text dark:text-dark-text mb-2">
                      Informações Pessoais
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-light-text-secondary dark:text-dark-text-secondary">Idade:</span>
                        <span className="text-light-text dark:text-dark-text">45 anos</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-light-text-secondary dark:text-dark-text-secondary">Sexo:</span>
                        <span className="text-light-text dark:text-dark-text">Feminino</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-light-text-secondary dark:text-dark-text-secondary">Telefone:</span>
                        <span className="text-light-text dark:text-dark-text">(11) 99999-9999</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-light-text dark:text-dark-text mb-2">
                      Histórico Médico
                    </h4>
                    <div className="space-y-2">
                      <div className="bg-white dark:bg-dark-secondary p-3 rounded-lg">
                        <p className="text-sm font-medium text-light-text dark:text-dark-text">Hipertensão</p>
                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">Desde 2020</p>
                      </div>
                      <div className="bg-white dark:bg-dark-secondary p-3 rounded-lg">
                        <p className="text-sm font-medium text-light-text dark:text-dark-text">Diabetes Tipo 2</p>
                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">Desde 2018</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-light-text dark:text-dark-text mb-2">
                      Medicamentos Atuais
                    </h4>
                    <div className="space-y-2">
                      <div className="bg-white dark:bg-dark-secondary p-3 rounded-lg">
                        <p className="text-sm font-medium text-light-text dark:text-dark-text">Losartana 50mg</p>
                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">1x ao dia</p>
                      </div>
                      <div className="bg-white dark:bg-dark-secondary p-3 rounded-lg">
                        <p className="text-sm font-medium text-light-text dark:text-dark-text">Metformina 850mg</p>
                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">2x ao dia</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-light-text dark:text-dark-text mb-2">
                      Últimas Consultas
                    </h4>
                    <div className="space-y-2">
                      <div className="bg-white dark:bg-dark-secondary p-3 rounded-lg">
                        <p className="text-sm font-medium text-light-text dark:text-dark-text">15/01/2024</p>
                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">Consulta de rotina</p>
                      </div>
                      <div className="bg-white dark:bg-dark-secondary p-3 rounded-lg">
                        <p className="text-sm font-medium text-light-text dark:text-dark-text">10/12/2023</p>
                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">Retorno</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-light-border dark:border-dark-border">
                <h3 className="text-xl font-semibold text-light-text dark:text-dark-text">
                  Consulta em Andamento
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleRecording}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      isRecording 
                        ? 'bg-red-500 text-white animate-pulse' 
                        : 'bg-light-accent dark:bg-dark-accent text-white hover:opacity-90'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <MicOff className="h-4 w-4" />
                        Parar Gravação
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4" />
                        Gravar Áudio
                      </>
                    )}
                  </button>
                  {isRecording && (
                    <span className="px-3 py-1 bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400 rounded-full text-sm font-medium">
                      Gravando...
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setShowConsultationModal(false)
                      setSelectedConsultation(null)
                      setNotes('')
                      setSelectedTemplate(null)
                      setTemplateData({})
                    }}
                    className="p-2 rounded-lg hover:bg-light-secondary dark:hover:bg-dark-primary text-light-text-secondary dark:text-dark-text-secondary"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 flex overflow-hidden">
                {/* Templates and Forms */}
                <div className="flex-1 p-6 overflow-y-auto max-h-full">
                  <div className="space-y-6">
                    {/* Template Selection */}
                    <div>
                      <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                        Selecionar Template
                      </label>
                      <select
                        className="input"
                        value={selectedTemplate?.id || ''}
                        onChange={(e) => {
                          const template = medicalTemplates.find(t => t.id === e.target.value)
                          setSelectedTemplate(template || null)
                          if (template) {
                            setTemplateData({})
                          }
                        }}
                      >
                        <option value="">Selecione um template...</option>
                        {medicalTemplates.map(template => (
                          <option key={template.id} value={template.id}>
                            {template.name} ({template.category})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* AI Fill Button */}
                    {selectedTemplate && notes && (
                      <div className="flex justify-end">
                        <button
                          onClick={() => {
                            const aiFilledData = fillTemplateWithAI(notes, selectedTemplate)
                            setTemplateData(prev => ({ ...prev, ...aiFilledData }))
                          }}
                          className="btn-primary flex items-center gap-2"
                        >
                          <Sparkles className="h-4 w-4" />
                          Preencher com IA
                        </button>
                      </div>
                    )}

                    {/* Template Form */}
                    {selectedTemplate && (
                      <div className="card">
                        <h4 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
                          {selectedTemplate.name}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedTemplate.fields.map(field => (
                            <div key={field.id} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                              <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                                {field.label}
                                {field.required && <span className="text-red-500 ml-1">*</span>}
                              </label>
                              {field.type === 'textarea' ? (
                                <textarea
                                  className="input h-24 resize-none"
                                  placeholder={field.placeholder}
                                  value={templateData[field.id] || ''}
                                  onChange={(e) => setTemplateData(prev => ({
                                    ...prev,
                                    [field.id]: e.target.value
                                  }))}
                                />
                              ) : field.type === 'select' ? (
                                <select
                                  className="input"
                                  value={templateData[field.id] || ''}
                                  onChange={(e) => setTemplateData(prev => ({
                                    ...prev,
                                    [field.id]: e.target.value
                                  }))}
                                >
                                  <option value="">Selecione...</option>
                                  {field.options?.map(option => (
                                    <option key={option} value={option}>
                                      {option}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <input
                                  type={field.type}
                                  className="input"
                                  placeholder={field.placeholder}
                                  value={templateData[field.id] || ''}
                                  onChange={(e) => setTemplateData(prev => ({
                                    ...prev,
                                    [field.id]: e.target.value
                                  }))}
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Free Notes */}
                    <div>
                      <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                        Anotações Livres
                      </label>
                      <textarea
                        className="w-full h-32 px-3 py-2 border border-light-border dark:border-dark-border rounded-lg bg-white dark:bg-dark-primary text-light-text dark:text-dark-text placeholder-light-text-secondary dark:placeholder-dark-text-secondary focus:ring-2 focus:ring-light-accent/50 dark:focus:ring-dark-accent/50 focus:border-light-accent dark:focus:border-dark-accent transition-all duration-200 resize-none"
                        placeholder="Digite suas anotações ou use o botão de gravação para transcrever áudio..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Transcription Panel */}
                <div className="w-80 bg-light-secondary dark:bg-dark-primary p-6 border-l border-light-border dark:border-dark-border overflow-y-auto">
                  <h4 className="font-semibold text-light-text dark:text-dark-text mb-4">
                    Transcrição em Tempo Real
                  </h4>
                  <div className="space-y-3">
                    {transcriptionHistory.map((entry, index) => (
                      <div key={index} className="bg-white dark:bg-dark-secondary p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-light-accent dark:bg-dark-accent rounded-full"></div>
                          <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                            {entry.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-light-text dark:text-dark-text">
                          {entry.text}
                        </p>
                      </div>
                    ))}
                    {isRecording && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            Ouvindo...
                          </span>
                        </div>
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          Aguardando fala...
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 p-6 border-t border-light-border dark:border-dark-border">
                <button
                  type="button"
                  onClick={() => {
                    setShowConsultationModal(false)
                    setSelectedConsultation(null)
                    setNotes('')
                    setSelectedTemplate(null)
                    setTemplateData({})
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancelar
                </button>
                <button 
                  onClick={saveConsultationNotes}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  Finalizar Consulta
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
