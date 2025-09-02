import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import DataTable from '@/components/ui/DataTable'
import { mockProposals } from '@/data/mockData'
import { formatDate, formatCurrency } from '@/utils/helpers'

const Proposals = () => {
  const columns = [
    {
      key: 'supplierName',
      title: 'Fornecedor',
      sortable: true
    },
    {
      key: 'rfpId',
      title: 'RFP ID',
      sortable: true
    },
    {
      key: 'price',
      title: 'Preço',
      render: (value) => formatCurrency(value),
      sortable: true
    },
    {
      key: 'deliveryTime',
      title: 'Prazo (dias)',
      sortable: true
    },
    {
      key: 'technicalScore',
      title: 'Score Técnico',
      render: (value) => value?.toFixed(1) || '-',
      sortable: true
    },
    {
      key: 'submissionDate',
      title: 'Data de Submissão',
      render: (value) => formatDate(value),
      sortable: true
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Propostas</h1>
        <p className="text-muted-foreground">
          Visualize todas as propostas recebidas
        </p>
      </div>

      <DataTable
        data={mockProposals}
        columns={columns}
        searchFields={['supplierName']}
        emptyMessage="Nenhuma proposta encontrada"
      />
    </div>
  )
}

export default Proposals

