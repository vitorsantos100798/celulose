import { useState } from 'react'
import { ChevronUp, ChevronDown, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getStatusColor, sortBy, filterByText } from '@/utils/helpers'

const DataTable = ({ 
  data = [], 
  columns = [], 
  searchable = true, 
  sortable = true,
  searchFields = [],
  emptyMessage = "Nenhum dado encontrado",
  className = ""
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

  // Filtrar dados baseado na busca
  let filteredData = data
  if (searchable && searchTerm && searchFields.length > 0) {
    filteredData = filterByText(data, searchTerm, searchFields)
  }

  // Ordenar dados
  if (sortable && sortConfig.key) {
    filteredData = sortBy(filteredData, sortConfig.key, sortConfig.direction)
  }

  const handleSort = (key) => {
    if (!sortable) return
    
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  const renderCellContent = (item, column) => {
    const value = item[column.key]
    
    // Se a coluna tem um renderizador customizado, use-o
    if (column.render) {
      return column.render(value, item)
    }
    
    // Renderização especial para badges de status
    if (column.type === 'status') {
      return (
        <Badge className={`text-xs ${getStatusColor(value)}`}>
          {value}
        </Badge>
      )
    }
    
    // Renderização especial para links
    if (column.type === 'link' && column.href) {
      return (
        <a 
          href={typeof column.href === 'function' ? column.href(item) : column.href}
          className="text-primary hover:text-primary/80 font-medium"
        >
          {value}
        </a>
      )
    }
    
    return value || '-'
  }

  return (
    <div className={`bg-card rounded-lg border border-border ${className}`}>
      {/* Header com busca */}
      {searchable && searchFields.length > 0 && (
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      )}

      {/* Tabela */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider ${
                    sortable && column.sortable !== false ? 'cursor-pointer hover:bg-muted/70' : ''
                  }`}
                  onClick={() => column.sortable !== false && handleSort(column.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.title}</span>
                    {sortable && column.sortable !== false && (
                      <div className="flex flex-col">
                        <ChevronUp 
                          className={`w-3 h-3 ${
                            sortConfig.key === column.key && sortConfig.direction === 'asc'
                              ? 'text-primary' 
                              : 'text-muted-foreground/50'
                          }`} 
                        />
                        <ChevronDown 
                          className={`w-3 h-3 -mt-1 ${
                            sortConfig.key === column.key && sortConfig.direction === 'desc'
                              ? 'text-primary' 
                              : 'text-muted-foreground/50'
                          }`} 
                        />
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border">
            {filteredData.length > 0 ? (
              filteredData.map((item, index) => (
                <tr key={item.id || index} className="hover:bg-muted/30 transition-colors duration-150">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-sm text-foreground">
                      {renderCellContent(item, column)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-muted-foreground">
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer com informações */}
      {filteredData.length > 0 && (
        <div className="px-4 py-3 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Mostrando {filteredData.length} de {data.length} registros
            </span>
            {searchTerm && (
              <span>
                Filtrado por: "{searchTerm}"
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default DataTable

