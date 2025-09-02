import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import RFPCard from '@/components/ui/RFPCard'
import { mockRFPs, RFP_STATUS, RFP_CATEGORIES } from '@/data/mockData'
import { filterByText } from '@/utils/helpers'

const RFPList = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')

  // Filtrar RFPs
  let filteredRFPs = mockRFPs

  if (searchTerm) {
    filteredRFPs = filterByText(filteredRFPs, searchTerm, ['title', 'description', 'category'])
  }

  if (statusFilter !== 'all') {
    filteredRFPs = filteredRFPs.filter(rfp => rfp.status === statusFilter)
  }

  if (categoryFilter !== 'all') {
    filteredRFPs = filteredRFPs.filter(rfp => rfp.category === categoryFilter)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">RFPs</h1>
          <p className="text-muted-foreground">
            Gerencie todas as solicitações de propostas
          </p>
        </div>
        <Link to="/rfps/create">
          <Button className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Nova RFP</span>
          </Button>
        </Link>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Buscar RFPs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Status</SelectItem>
            {Object.values(RFP_STATUS).map((status) => (
              <SelectItem key={status} value={status}>
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Categorias</SelectItem>
            {RFP_CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Lista de RFPs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRFPs.map((rfp) => (
          <RFPCard key={rfp.id} rfp={rfp} showActions={true} />
        ))}
      </div>

      {filteredRFPs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhuma RFP encontrada com os filtros aplicados.</p>
        </div>
      )}
    </div>
  )
}

export default RFPList

