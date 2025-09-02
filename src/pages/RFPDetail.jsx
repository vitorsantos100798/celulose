import { useParams } from 'react-router-dom'
import { Calendar, Users, FileText, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Timeline from '@/components/ui/Timeline'
import { getRFPById, getInvitedSuppliers, getProposalsByRFPId } from '@/data/mockData'
import { formatDate, getStatusColor, getDaysRemaining } from '@/utils/helpers'

const RFPDetail = () => {
  const { id } = useParams()
  const rfp = getRFPById(id)
  const invitedSuppliers = getInvitedSuppliers(id)
  const proposals = getProposalsByRFPId(id)

  if (!rfp) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">RFP não encontrada.</p>
      </div>
    )
  }

  const daysRemaining = getDaysRemaining(rfp.closingDate)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <Badge variant="secondary">{rfp.category}</Badge>
          <Badge className={getStatusColor(rfp.status)}>{rfp.status}</Badge>
        </div>
        <h1 className="text-2xl font-bold text-foreground">{rfp.title}</h1>
        <p className="text-muted-foreground mt-2">{rfp.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informações principais */}
        <div className="lg:col-span-2 space-y-6">
          {/* Detalhes da RFP */}
          <Card>
            <CardHeader>
              <CardTitle>Informações Gerais</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Data de Criação</p>
                    <p className="font-medium">{formatDate(rfp.createdDate)}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Prazo para Propostas</p>
                    <p className="font-medium">{formatDate(rfp.closingDate)}</p>
                    {daysRemaining !== null && (
                      <p className="text-xs text-muted-foreground">
                        {daysRemaining >= 0 ? `${daysRemaining} dias restantes` : 'Prazo expirado'}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Data de Avaliação</p>
                    <p className="font-medium">{formatDate(rfp.evaluationDate)}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Fornecedores Convidados</p>
                    <p className="font-medium">{invitedSuppliers.length}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Critérios de Avaliação */}
          <Card>
            <CardHeader>
              <CardTitle>Critérios de Avaliação</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {rfp.criteria.map((criterion) => (
                  <div key={criterion.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div>
                      <p className="font-medium">{criterion.name}</p>
                      <p className="text-sm text-muted-foreground">{criterion.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{criterion.weight}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Fornecedores Convidados */}
          <Card>
            <CardHeader>
              <CardTitle>Fornecedores Convidados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {invitedSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div>
                      <p className="font-medium">{supplier.name}</p>
                      <p className="text-sm text-muted-foreground">{supplier.email}</p>
                    </div>
                    <Badge className={getStatusColor(supplier.status)}>
                      {supplier.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Linha do Tempo</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline items={rfp.timeline} />
            </CardContent>
          </Card>

          {/* Propostas Recebidas */}
          <Card>
            <CardHeader>
              <CardTitle>Propostas Recebidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{proposals.length}</div>
                <p className="text-sm text-muted-foreground">propostas recebidas</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default RFPDetail

