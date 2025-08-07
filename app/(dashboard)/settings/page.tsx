"use client"

import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { User, Bell, Shield, Palette, Save, Eye, EyeOff, Camera, Mail, Phone, MapPin, FileText } from 'lucide-react'

export default function SettingsPage() {
  const { user, theme, toggleTheme } = useApp()
  const [activeTab, setActiveTab] = useState('profile')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '(11) 99999-9999',
    address: 'Rua das Flores, 123 - São Paulo, SP',
    crm: user?.crm || '',
    specialty: user?.specialty || '',
    bio: 'Médico especialista com mais de 10 anos de experiência.'
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    appointmentReminders: true,
    patientUpdates: true,
    systemUpdates: false
  })

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    dataSharing: false,
    analyticsTracking: true,
    marketingEmails: false
  })

  const tabs = [
    { id: 'profile', name: 'Perfil', icon: User },
    { id: 'notifications', name: 'Notificações', icon: Bell },
    { id: 'privacy', name: 'Privacidade', icon: Shield },
    { id: 'appearance', name: 'Aparência', icon: Palette }
  ]

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to backend
    alert('Perfil atualizado com sucesso!')
  }

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('As senhas não coincidem')
      return
    }
    // In a real app, this would update password
    alert('Senha alterada com sucesso!')
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handleSaveNotifications = () => {
    // In a real app, this would save to backend
    alert('Configurações de notificação salvas!')
  }

  const handleSavePrivacy = () => {
    // In a real app, this would save to backend
    alert('Configurações de privacidade salvas!')
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">
          Configurações
        </h1>
        <p className="text-light-text-secondary dark:text-dark-text-secondary mt-1">
          Gerencie suas preferências e configurações da conta
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-light-accent dark:bg-dark-accent text-white'
                        : 'text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-secondary dark:hover:bg-dark-primary hover:text-light-text dark:hover:text-dark-text'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="card">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-light-accent dark:bg-dark-accent rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">
                        {profileData.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white dark:bg-dark-secondary border-2 border-light-border dark:border-dark-border rounded-full flex items-center justify-center hover:bg-light-secondary dark:hover:bg-dark-primary">
                      <Camera className="h-4 w-4 text-light-text-secondary dark:text-dark-text-secondary" />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-light-text dark:text-dark-text">
                      {profileData.name}
                    </h3>
                    <p className="text-light-text-secondary dark:text-dark-text-secondary">
                      {profileData.specialty}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        className="input"
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="input"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        className="input"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                        CRM
                      </label>
                      <input
                        type="text"
                        className="input"
                        value={profileData.crm}
                        onChange={(e) => setProfileData({...profileData, crm: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                      Especialidade
                    </label>
                    <select
                      className="input"
                      value={profileData.specialty}
                      onChange={(e) => setProfileData({...profileData, specialty: e.target.value})}
                    >
                      <option value="Clínica Geral">Clínica Geral</option>
                      <option value="Cardiologia">Cardiologia</option>
                      <option value="Dermatologia">Dermatologia</option>
                      <option value="Pediatria">Pediatria</option>
                      <option value="Ginecologia">Ginecologia</option>
                      <option value="Ortopedia">Ortopedia</option>
                      <option value="Neurologia">Neurologia</option>
                      <option value="Psiquiatria">Psiquiatria</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                      Endereço
                    </label>
                    <input
                      type="text"
                      className="input"
                      value={profileData.address}
                      onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                      Biografia
                    </label>
                    <textarea
                      className="input h-24 resize-none"
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      placeholder="Conte um pouco sobre sua experiência profissional..."
                    />
                  </div>

                  <div className="flex justify-end">
                    <button type="submit" className="btn-primary flex items-center gap-2">
                      <Save className="h-4 w-4" />
                      Salvar Alterações
                    </button>
                  </div>
                </form>
              </div>

              {/* Change Password */}
              <div className="card">
                <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">
                  Alterar Senha
                </h3>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                      Senha Atual
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        className="input pr-10"
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      >
                        {showCurrentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                      Nova Senha
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        className="input pr-10"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        {showNewPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                      Confirmar Nova Senha
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        className="input pr-10"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button type="submit" className="btn-primary">
                      Alterar Senha
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-6">
                Configurações de Notificação
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-light-text dark:text-dark-text">
                      Notificações por Email
                    </h4>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Receba notificações importantes por email
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationSettings.emailNotifications}
                    onChange={(e) => setNotificationSettings({
                      ...notificationSettings,
                      emailNotifications: e.target.checked
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-light-text dark:text-dark-text">
                      Notificações Push
                    </h4>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Receba notificações push no navegador
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationSettings.pushNotifications}
                    onChange={(e) => setNotificationSettings({
                      ...notificationSettings,
                      pushNotifications: e.target.checked
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-light-text dark:text-dark-text">
                      Lembretes de Consulta
                    </h4>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Receba lembretes sobre consultas agendadas
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationSettings.appointmentReminders}
                    onChange={(e) => setNotificationSettings({
                      ...notificationSettings,
                      appointmentReminders: e.target.checked
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-light-text dark:text-dark-text">
                      Atualizações de Pacientes
                    </h4>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Notificações sobre mudanças nos dados dos pacientes
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationSettings.patientUpdates}
                    onChange={(e) => setNotificationSettings({
                      ...notificationSettings,
                      patientUpdates: e.target.checked
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-light-text dark:text-dark-text">
                      Atualizações do Sistema
                    </h4>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Notificações sobre atualizações e manutenções
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationSettings.systemUpdates}
                    onChange={(e) => setNotificationSettings({
                      ...notificationSettings,
                      systemUpdates: e.target.checked
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-6">
                <button onClick={handleSaveNotifications} className="btn-primary flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Salvar Configurações
                </button>
              </div>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-6">
                Configurações de Privacidade
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-light-text dark:text-dark-text mb-2">
                    Visibilidade do Perfil
                  </h4>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
                    Controle quem pode ver suas informações
                  </p>
                  <select
                    className="input"
                    value={privacySettings.profileVisibility}
                    onChange={(e) => setPrivacySettings({
                      ...privacySettings,
                      profileVisibility: e.target.value
                    })}
                  >
                    <option value="public">Público</option>
                    <option value="private">Privado</option>
                    <option value="contacts">Apenas Contatos</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-light-text dark:text-dark-text">
                      Compartilhamento de Dados
                    </h4>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Permitir compartilhamento de dados para melhorias
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={privacySettings.dataSharing}
                    onChange={(e) => setPrivacySettings({
                      ...privacySettings,
                      dataSharing: e.target.checked
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-light-text dark:text-dark-text">
                      Rastreamento de Analytics
                    </h4>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Permitir coleta de dados de uso para análises
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={privacySettings.analyticsTracking}
                    onChange={(e) => setPrivacySettings({
                      ...privacySettings,
                      analyticsTracking: e.target.checked
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-light-text dark:text-dark-text">
                      Emails de Marketing
                    </h4>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Receber emails promocionais e de marketing
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={privacySettings.marketingEmails}
                    onChange={(e) => setPrivacySettings({
                      ...privacySettings,
                      marketingEmails: e.target.checked
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-6">
                <button onClick={handleSavePrivacy} className="btn-primary flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Salvar Configurações
                </button>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === 'appearance' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-6">
                Configurações de Aparência
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-light-text dark:text-dark-text mb-4">
                    Tema
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => theme === 'dark' && toggleTheme()}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        theme === 'light'
                          ? 'border-light-accent dark:border-dark-accent bg-light-accent/10 dark:bg-dark-accent/10'
                          : 'border-light-border dark:border-dark-border hover:border-light-accent dark:hover:border-dark-accent'
                      }`}
                    >
                      <div className="w-full h-20 bg-white rounded-lg mb-3 border border-gray-200"></div>
                      <p className="font-medium text-light-text dark:text-dark-text">Tema Claro</p>
                    </button>
                    
                    <button
                      onClick={() => theme === 'light' && toggleTheme()}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        theme === 'dark'
                          ? 'border-light-accent dark:border-dark-accent bg-light-accent/10 dark:bg-dark-accent/10'
                          : 'border-light-border dark:border-dark-border hover:border-light-accent dark:hover:border-dark-accent'
                      }`}
                    >
                      <div className="w-full h-20 bg-gray-800 rounded-lg mb-3 border border-gray-600"></div>
                      <p className="font-medium text-light-text dark:text-dark-text">Tema Escuro</p>
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-light-text dark:text-dark-text mb-2">
                    Informações do Tema
                  </h4>
                  <div className="p-4 bg-light-secondary dark:bg-dark-primary rounded-lg">
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Tema atual: <span className="font-medium text-light-text dark:text-dark-text">
                        {theme === 'light' ? 'Claro' : 'Escuro'}
                      </span>
                    </p>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                      O tema é aplicado automaticamente em todo o sistema e é salvo nas suas preferências.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
