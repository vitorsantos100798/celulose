// Formatação de datas
export const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR')
}

// Formatação de datas com hora
export const formatDateTime = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

// Formatação de valores monetários
export const formatCurrency = (value) => {
  if (!value && value !== 0) return '-'
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value)
}

// Formatação de números
export const formatNumber = (value, decimals = 0) => {
  if (!value && value !== 0) return '-'
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value)
}

// Formatação de CNPJ
export const formatCNPJ = (cnpj) => {
  if (!cnpj) return '-'
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5')
}

// Formatação de telefone
export const formatPhone = (phone) => {
  if (!phone) return '-'
  return phone.replace(/^(\d{2})(\d{4,5})(\d{4})/, '($1) $2-$3')
}

// Cálculo de dias restantes
export const getDaysRemaining = (dateString) => {
  if (!dateString) return null
  const targetDate = new Date(dateString)
  const today = new Date()
  const diffTime = targetDate - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

// Verificar se data já passou
export const isDatePast = (dateString) => {
  if (!dateString) return false
  const targetDate = new Date(dateString)
  const today = new Date()
  return targetDate < today
}

// Obter cor do status
export const getStatusColor = (status) => {
  const colors = {
    'Rascunho': 'bg-gray-100 text-gray-800',
    'Publicada': 'bg-blue-100 text-blue-800',
    'Recebendo': 'bg-yellow-100 text-yellow-800',
    'Avaliação': 'bg-orange-100 text-orange-800',
    'Homologada': 'bg-green-100 text-green-800',
    'Convidado': 'bg-blue-100 text-blue-800',
    'Respondeu': 'bg-yellow-100 text-yellow-800',
    'Homologado': 'bg-green-100 text-green-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

// Obter cor da prioridade/urgência baseada em dias restantes
export const getUrgencyColor = (daysRemaining) => {
  if (daysRemaining === null) return 'text-gray-500'
  if (daysRemaining < 0) return 'text-red-600'
  if (daysRemaining <= 3) return 'text-red-500'
  if (daysRemaining <= 7) return 'text-yellow-600'
  return 'text-green-600'
}

// Calcular score total baseado nos critérios e pesos
export const calculateTotalScore = (evaluation, criteria) => {
  if (!evaluation || !criteria) return 0
  
  let totalWeightedScore = 0
  let totalWeight = 0
  
  criteria.forEach(criterion => {
    const score = evaluation[criterion.name.toLowerCase().replace(/\s+/g, '')] || 0
    totalWeightedScore += score * (criterion.weight / 100)
    totalWeight += criterion.weight / 100
  })
  
  return totalWeight > 0 ? totalWeightedScore / totalWeight : 0
}

// Gerar ID único simples
export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9)
}

// Validar email
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validar CNPJ (validação básica de formato)
export const isValidCNPJ = (cnpj) => {
  const cnpjRegex = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/
  return cnpjRegex.test(cnpj)
}

// Truncar texto
export const truncateText = (text, maxLength = 100) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

// Ordenar array por campo
export const sortBy = (array, field, direction = 'asc') => {
  return [...array].sort((a, b) => {
    const aVal = a[field]
    const bVal = b[field]
    
    if (direction === 'asc') {
      return aVal > bVal ? 1 : -1
    } else {
      return aVal < bVal ? 1 : -1
    }
  })
}

// Filtrar array por texto
export const filterByText = (array, searchText, fields) => {
  if (!searchText) return array
  
  const lowerSearchText = searchText.toLowerCase()
  
  return array.filter(item => {
    return fields.some(field => {
      const value = item[field]
      return value && value.toString().toLowerCase().includes(lowerSearchText)
    })
  })
}

