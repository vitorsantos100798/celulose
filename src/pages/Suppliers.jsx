import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import DataTable from '@/components/ui/DataTable'
import { mockSuppliers } from '@/data/mockData'
import { formatDate, formatCNPJ, formatPhone } from '@/utils/helpers'

const Suppliers = () => {
  const columns = [
    {
      key: 'name',
      title: 'Nome',
      sortable: true
    },
    {
      key: 'category',
      title: 'Categoria',
      sortable: true
    },
    {
      key: 'cnpj',
      title: 'CNPJ',
      render: (value) => formatCNPJ(value)
    },
    {
      key: 'phone',
      title: 'Telefone',
      render: (value) => formatPhone(value)
    },
    {
      key: 'status',
      title: 'Status',
      type: 'status',
      sortable: true
    },
    {
      key: 'registrationDate',
      title: 'Cadastro',
      render: (value) => formatDate(value),
      sortable: true
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Fornecedores</h1>
        <p className="text-muted-foreground">
          Gerencie os fornecedores cadastrados no sistema
        </p>
      </div>

      <DataTable
        data={mockSuppliers}
        columns={columns}
        searchFields={['name', 'category', 'cnpj']}
        emptyMessage="Nenhum fornecedor encontrado"
      />
    </div>
  )
}

export default Suppliers

