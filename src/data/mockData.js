// Status possíveis para RFPs
export const RFP_STATUS = {
  DRAFT: 'Rascunho',
  PUBLISHED: 'Publicada',
  RECEIVING: 'Recebendo',
  EVALUATION: 'Avaliação',
  APPROVED: 'Homologada'
}

// Status possíveis para fornecedores
export const SUPPLIER_STATUS = {
  INVITED: 'Convidado',
  RESPONDED: 'Respondeu',
  APPROVED: 'Homologado'
}

// Categorias de RFP
export const RFP_CATEGORIES = [
  'Matéria Prima',
  'Equipamentos',
  'Serviços',
  'Logística',
  'Tecnologia',
  'Consultoria'
]

// Dados mockados de fornecedores
export const mockSuppliers = [
  {
    id: 1,
    name: 'Fornecedor Alpha Ltda',
    email: 'contato@alpha.com.br',
    phone: '(11) 9999-1111',
    cnpj: '12.345.678/0001-90',
    category: 'Matéria Prima',
    status: SUPPLIER_STATUS.INVITED,
    registrationDate: '2024-01-15',
    lastContact: '2024-02-01'
  },
  {
    id: 2,
    name: 'Beta Equipamentos S.A.',
    email: 'vendas@betaequip.com.br',
    phone: '(11) 8888-2222',
    cnpj: '23.456.789/0001-01',
    category: 'Equipamentos',
    status: SUPPLIER_STATUS.RESPONDED,
    registrationDate: '2024-01-20',
    lastContact: '2024-02-05'
  },
  {
    id: 3,
    name: 'Gamma Serviços Industriais',
    email: 'comercial@gamma.com.br',
    phone: '(11) 7777-3333',
    cnpj: '34.567.890/0001-12',
    category: 'Serviços',
    status: SUPPLIER_STATUS.APPROVED,
    registrationDate: '2024-01-10',
    lastContact: '2024-02-10'
  },
  {
    id: 4,
    name: 'Delta Logística Express',
    email: 'propostas@deltalog.com.br',
    phone: '(11) 6666-4444',
    cnpj: '45.678.901/0001-23',
    category: 'Logística',
    status: SUPPLIER_STATUS.INVITED,
    registrationDate: '2024-01-25',
    lastContact: '2024-01-30'
  }
]

// Critérios de avaliação padrão
export const defaultCriteria = [
  {
    id: 1,
    name: 'Preço',
    weight: 40,
    description: 'Avaliação do valor proposto'
  },
  {
    id: 2,
    name: 'Prazo de Entrega',
    weight: 25,
    description: 'Capacidade de cumprir prazos'
  },
  {
    id: 3,
    name: 'Qualidade Técnica',
    weight: 20,
    description: 'Especificações técnicas e qualidade'
  },
  {
    id: 4,
    name: 'Experiência do Fornecedor',
    weight: 15,
    description: 'Histórico e experiência no mercado'
  }
]

// Dados mockados de RFPs
export const mockRFPs = [
  {
    id: 1,
    title: 'Fornecimento de Celulose Branqueada',
    category: 'Matéria Prima',
    description: 'Solicitação de propostas para fornecimento de celulose branqueada de eucalipto, especificação técnica conforme anexo.',
    status: RFP_STATUS.RECEIVING,
    createdDate: '2024-01-15',
    publishedDate: '2024-01-20',
    closingDate: '2024-02-20',
    evaluationDate: '2024-02-25',
    approvalDate: null,
    criteria: defaultCriteria,
    invitedSuppliers: [1, 2, 3],
    timeline: [
      { date: '2024-01-15', event: 'RFP Criada', status: 'completed' },
      { date: '2024-01-20', event: 'RFP Publicada', status: 'completed' },
      { date: '2024-02-20', event: 'Prazo para Propostas', status: 'pending' },
      { date: '2024-02-25', event: 'Avaliação', status: 'pending' },
      { date: '2024-03-01', event: 'Homologação', status: 'pending' }
    ]
  },
  {
    id: 2,
    title: 'Equipamentos de Processamento Industrial',
    category: 'Equipamentos',
    description: 'Aquisição de equipamentos para linha de produção, incluindo instalação e treinamento.',
    status: RFP_STATUS.EVALUATION,
    createdDate: '2024-01-10',
    publishedDate: '2024-01-15',
    closingDate: '2024-02-15',
    evaluationDate: '2024-02-20',
    approvalDate: null,
    criteria: defaultCriteria,
    invitedSuppliers: [2, 4],
    timeline: [
      { date: '2024-01-10', event: 'RFP Criada', status: 'completed' },
      { date: '2024-01-15', event: 'RFP Publicada', status: 'completed' },
      { date: '2024-02-15', event: 'Prazo para Propostas', status: 'completed' },
      { date: '2024-02-20', event: 'Avaliação', status: 'current' },
      { date: '2024-02-25', event: 'Homologação', status: 'pending' }
    ]
  },
  {
    id: 3,
    title: 'Serviços de Manutenção Preventiva',
    category: 'Serviços',
    description: 'Contratação de serviços especializados em manutenção preventiva de equipamentos industriais.',
    status: RFP_STATUS.DRAFT,
    createdDate: '2024-02-01',
    publishedDate: null,
    closingDate: '2024-03-01',
    evaluationDate: '2024-03-05',
    approvalDate: null,
    criteria: [
      { id: 1, name: 'Preço', weight: 30, description: 'Avaliação do valor proposto' },
      { id: 2, name: 'Prazo de Entrega', weight: 20, description: 'Capacidade de cumprir prazos' },
      { id: 3, name: 'Qualidade Técnica', weight: 25, description: 'Especificações técnicas e qualidade' },
      { id: 4, name: 'Experiência do Fornecedor', weight: 25, description: 'Histórico e experiência no mercado' }
    ],
    invitedSuppliers: [3],
    timeline: [
      { date: '2024-02-01', event: 'RFP Criada', status: 'completed' },
      { date: '2024-02-10', event: 'RFP Publicada', status: 'pending' },
      { date: '2024-03-01', event: 'Prazo para Propostas', status: 'pending' },
      { date: '2024-03-05', event: 'Avaliação', status: 'pending' },
      { date: '2024-03-10', event: 'Homologação', status: 'pending' }
    ]
  }
]

// Dados mockados de propostas
export const mockProposals = [
  {
    id: 1,
    rfpId: 1,
    supplierId: 1,
    supplierName: 'Fornecedor Alpha Ltda',
    submissionDate: '2024-02-10',
    price: 150000,
    deliveryTime: 30,
    technicalScore: 8.5,
    comments: 'Proposta competitiva com boa qualidade técnica',
    documents: ['proposta_alpha.pdf', 'especificacoes_tecnicas.pdf'],
    evaluation: {
      price: 9.0,
      deliveryTime: 8.5,
      technicalQuality: 8.5,
      experience: 7.5,
      totalScore: 8.4,
      rank: 1
    }
  },
  {
    id: 2,
    rfpId: 1,
    supplierId: 2,
    supplierName: 'Beta Equipamentos S.A.',
    submissionDate: '2024-02-12',
    price: 165000,
    deliveryTime: 25,
    technicalScore: 9.0,
    comments: 'Excelente qualidade técnica, prazo reduzido',
    documents: ['proposta_beta.pdf', 'certificacoes.pdf'],
    evaluation: {
      price: 7.5,
      deliveryTime: 9.5,
      technicalQuality: 9.0,
      experience: 8.0,
      totalScore: 8.2,
      rank: 2
    }
  },
  {
    id: 3,
    rfpId: 2,
    supplierId: 2,
    supplierName: 'Beta Equipamentos S.A.',
    submissionDate: '2024-02-14',
    price: 280000,
    deliveryTime: 45,
    technicalScore: 9.2,
    comments: 'Solução completa incluindo instalação e treinamento',
    documents: ['proposta_equipamentos.pdf', 'cronograma_instalacao.pdf'],
    evaluation: {
      price: 8.0,
      deliveryTime: 8.0,
      technicalQuality: 9.2,
      experience: 9.0,
      totalScore: 8.5,
      rank: 1
    }
  }
]

// Função para obter RFP por ID
export const getRFPById = (id) => {
  return mockRFPs.find(rfp => rfp.id === parseInt(id))
}

// Função para obter fornecedor por ID
export const getSupplierById = (id) => {
  return mockSuppliers.find(supplier => supplier.id === parseInt(id))
}

// Função para obter propostas por RFP ID
export const getProposalsByRFPId = (rfpId) => {
  return mockProposals.filter(proposal => proposal.rfpId === parseInt(rfpId))
}

// Função para obter fornecedores convidados para uma RFP
export const getInvitedSuppliers = (rfpId) => {
  const rfp = getRFPById(rfpId)
  if (!rfp) return []
  return mockSuppliers.filter(supplier => rfp.invitedSuppliers.includes(supplier.id))
}

// Função para calcular estatísticas do dashboard
export const getDashboardStats = () => {
  return {
    totalRFPs: mockRFPs.length,
    activeRFPs: mockRFPs.filter(rfp => [RFP_STATUS.PUBLISHED, RFP_STATUS.RECEIVING, RFP_STATUS.EVALUATION].includes(rfp.status)).length,
    totalSuppliers: mockSuppliers.length,
    totalProposals: mockProposals.length,
    rfpsByStatus: {
      [RFP_STATUS.DRAFT]: mockRFPs.filter(rfp => rfp.status === RFP_STATUS.DRAFT).length,
      [RFP_STATUS.PUBLISHED]: mockRFPs.filter(rfp => rfp.status === RFP_STATUS.PUBLISHED).length,
      [RFP_STATUS.RECEIVING]: mockRFPs.filter(rfp => rfp.status === RFP_STATUS.RECEIVING).length,
      [RFP_STATUS.EVALUATION]: mockRFPs.filter(rfp => rfp.status === RFP_STATUS.EVALUATION).length,
      [RFP_STATUS.APPROVED]: mockRFPs.filter(rfp => rfp.status === RFP_STATUS.APPROVED).length
    }
  }
}

