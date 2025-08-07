export interface MedicalTemplate {
  id: string
  name: string
  category: string
  fields: TemplateField[]
}

export interface TemplateField {
  id: string
  label: string
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'number'
  options?: string[]
  required?: boolean
  placeholder?: string
}

export const medicalTemplates: MedicalTemplate[] = [
  {
    id: 'anamnese-geral',
    name: 'Anamnese Geral',
    category: 'Anamnese',
    fields: [
      {
        id: 'queixa-principal',
        label: 'Queixa Principal',
        type: 'textarea',
        required: true,
        placeholder: 'Descreva a queixa principal do paciente...'
      },
      {
        id: 'historia-doenca-atual',
        label: 'História da Doença Atual',
        type: 'textarea',
        required: true,
        placeholder: 'Descreva o histórico da doença atual...'
      },
      {
        id: 'historia-patologica-pregressa',
        label: 'História Patológica Pregressa',
        type: 'textarea',
        placeholder: 'Doenças anteriores, cirurgias, internações...'
      },
      {
        id: 'medicamentos-uso',
        label: 'Medicamentos em Uso',
        type: 'textarea',
        placeholder: 'Liste os medicamentos que o paciente utiliza...'
      },
      {
        id: 'alergias',
        label: 'Alergias',
        type: 'textarea',
        placeholder: 'Alergias conhecidas...'
      },
      {
        id: 'historia-familiar',
        label: 'História Familiar',
        type: 'textarea',
        placeholder: 'Histórico familiar de doenças...'
      },
      {
        id: 'historia-social',
        label: 'História Social',
        type: 'textarea',
        placeholder: 'Tabagismo, etilismo, atividade física...'
      }
    ]
  },
  {
    id: 'exame-fisico',
    name: 'Exame Físico',
    category: 'Exame',
    fields: [
      {
        id: 'estado-geral',
        label: 'Estado Geral',
        type: 'select',
        options: ['Bom', 'Regular', 'Ruim'],
        required: true
      },
      {
        id: 'pressao-arterial',
        label: 'Pressão Arterial (mmHg)',
        type: 'text',
        placeholder: '120/80'
      },
      {
        id: 'frequencia-cardiaca',
        label: 'Frequência Cardíaca (bpm)',
        type: 'number',
        placeholder: '72'
      },
      {
        id: 'temperatura',
        label: 'Temperatura (°C)',
        type: 'number',
        placeholder: '36.5'
      },
      {
        id: 'peso',
        label: 'Peso (kg)',
        type: 'number',
        placeholder: '70'
      },
      {
        id: 'altura',
        label: 'Altura (cm)',
        type: 'number',
        placeholder: '170'
      },
      {
        id: 'exame-cabeca-pescoco',
        label: 'Cabeça e Pescoço',
        type: 'textarea',
        placeholder: 'Descreva os achados do exame...'
      },
      {
        id: 'exame-cardiovascular',
        label: 'Sistema Cardiovascular',
        type: 'textarea',
        placeholder: 'Ausculta cardíaca, pulsos...'
      },
      {
        id: 'exame-respiratorio',
        label: 'Sistema Respiratório',
        type: 'textarea',
        placeholder: 'Ausculta pulmonar, expansibilidade...'
      },
      {
        id: 'exame-abdomen',
        label: 'Abdome',
        type: 'textarea',
        placeholder: 'Inspeção, palpação, ausculta...'
      }
    ]
  },
  {
    id: 'hipotese-diagnostica',
    name: 'Hipótese Diagnóstica',
    category: 'Diagnóstico',
    fields: [
      {
        id: 'hipotese-principal',
        label: 'Hipótese Diagnóstica Principal',
        type: 'textarea',
        required: true,
        placeholder: 'Principal suspeita diagnóstica...'
      },
      {
        id: 'hipoteses-diferenciais',
        label: 'Hipóteses Diagnósticas Diferenciais',
        type: 'textarea',
        placeholder: 'Outras possibilidades diagnósticas...'
      },
      {
        id: 'cid-10',
        label: 'CID-10',
        type: 'text',
        placeholder: 'Código CID-10'
      }
    ]
  },
  {
    id: 'plano-terapeutico',
    name: 'Plano Terapêutico',
    category: 'Tratamento',
    fields: [
      {
        id: 'medicamentos-prescritos',
        label: 'Medicamentos Prescritos',
        type: 'textarea',
        placeholder: 'Liste os medicamentos prescritos com posologia...'
      },
      {
        id: 'exames-solicitados',
        label: 'Exames Solicitados',
        type: 'textarea',
        placeholder: 'Exames laboratoriais, imagem, etc...'
      },
      {
        id: 'orientacoes-gerais',
        label: 'Orientações Gerais',
        type: 'textarea',
        placeholder: 'Orientações sobre dieta, atividade física, cuidados...'
      },
      {
        id: 'retorno',
        label: 'Retorno',
        type: 'text',
        placeholder: 'Prazo para retorno...'
      }
    ]
  },
  {
    id: 'receita-medica',
    name: 'Receita Médica',
    category: 'Prescrição',
    fields: [
      {
        id: 'medicamento-1',
        label: 'Medicamento 1',
        type: 'text',
        placeholder: 'Nome do medicamento'
      },
      {
        id: 'posologia-1',
        label: 'Posologia 1',
        type: 'text',
        placeholder: 'Como tomar'
      },
      {
        id: 'medicamento-2',
        label: 'Medicamento 2',
        type: 'text',
        placeholder: 'Nome do medicamento'
      },
      {
        id: 'posologia-2',
        label: 'Posologia 2',
        type: 'text',
        placeholder: 'Como tomar'
      },
      {
        id: 'medicamento-3',
        label: 'Medicamento 3',
        type: 'text',
        placeholder: 'Nome do medicamento'
      },
      {
        id: 'posologia-3',
        label: 'Posologia 3',
        type: 'text',
        placeholder: 'Como tomar'
      }
    ]
  }
]

// Função para simular IA preenchendo campos baseado na transcrição
export const fillTemplateWithAI = (transcription: string, template: MedicalTemplate): Record<string, string> => {
  const filledData: Record<string, string> = {}
  
  // Simulação de IA - em produção seria uma chamada para API de IA
  const lowerTranscription = transcription.toLowerCase()
  
  template.fields.forEach(field => {
    switch (field.id) {
      case 'queixa-principal':
        if (lowerTranscription.includes('dor de cabeça') || lowerTranscription.includes('cefaleia')) {
          filledData[field.id] = 'Paciente relata cefaleia há alguns dias'
        } else if (lowerTranscription.includes('dor no peito')) {
          filledData[field.id] = 'Paciente queixa-se de dor torácica'
        } else if (lowerTranscription.includes('febre')) {
          filledData[field.id] = 'Paciente apresenta quadro febril'
        }
        break
        
      case 'historia-doenca-atual':
        if (lowerTranscription.includes('3 dias') || lowerTranscription.includes('três dias')) {
          filledData[field.id] = 'Quadro iniciado há aproximadamente 3 dias, com evolução progressiva'
        }
        break
        
      case 'pressao-arterial':
        const bpMatch = transcription.match(/(\d{2,3})\/(\d{2,3})/g)
        if (bpMatch) {
          filledData[field.id] = bpMatch[0]
        }
        break
        
      case 'temperatura':
        const tempMatch = transcription.match(/(\d{2}[.,]\d)°?[Cc]?/g)
        if (tempMatch) {
          filledData[field.id] = tempMatch[0].replace(',', '.')
        }
        break
        
      case 'estado-geral':
        if (lowerTranscription.includes('bem') || lowerTranscription.includes('bom estado')) {
          filledData[field.id] = 'Bom'
        } else if (lowerTranscription.includes('regular')) {
          filledData[field.id] = 'Regular'
        }
        break
        
      case 'hipotese-principal':
        if (lowerTranscription.includes('cefaleia') || lowerTranscription.includes('dor de cabeça')) {
          filledData[field.id] = 'Cefaleia tensional'
        } else if (lowerTranscription.includes('hipertensão')) {
          filledData[field.id] = 'Hipertensão arterial sistêmica'
        }
        break
    }
  })
  
  return filledData
}
