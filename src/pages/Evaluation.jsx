import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockProposals, mockRFPs } from '@/data/mockData'
import { formatCurrency } from '@/utils/helpers'

const Evaluation = () => {
  // Agrupar propostas por RFP
  const proposalsByRFP = mockProposals.reduce((acc, proposal) => {
    const rfp = mockRFPs.find(r => r.id === proposal.rfpId)
    if (rfp && rfp.status === 'Avaliação') {
      if (!acc[proposal.rfpId]) {
        acc[proposal.rfpId] = {
          rfp,
          proposals: []
        }
      }
      acc[proposal.rfpId].proposals.push(proposal)
    }
    return acc
  }, {})

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Avaliação de Propostas</h1>
        <p className="text-muted-foreground">
          Avalie e compare as propostas recebidas
        </p>
      </div>

      {Object.values(proposalsByRFP).map(({ rfp, proposals }) => (
        <Card key={rfp.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{rfp.title}</CardTitle>
              <Badge className="bg-orange-100 text-orange-800">Em Avaliação</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {proposals
                .sort((a, b) => (b.evaluation?.totalScore || 0) - (a.evaluation?.totalScore || 0))
                .map((proposal, index) => (
                  <div key={proposal.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          index === 0 ? 'bg-green-100 text-green-800' : 
                          index === 1 ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {index + 1}º
                        </div>
                        <div>
                          <h4 className="font-semibold">{proposal.supplierName}</h4>
                          <p className="text-sm text-muted-foreground">
                            Score: {proposal.evaluation?.totalScore?.toFixed(1) || 'N/A'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{formatCurrency(proposal.price)}</p>
                        <p className="text-sm text-muted-foreground">{proposal.deliveryTime} dias</p>
                      </div>
                    </div>
                    
                    {proposal.evaluation && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Preço</p>
                          <p className="font-medium">{proposal.evaluation.price?.toFixed(1)}/10</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Prazo</p>
                          <p className="font-medium">{proposal.evaluation.deliveryTime?.toFixed(1)}/10</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Qualidade</p>
                          <p className="font-medium">{proposal.evaluation.technicalQuality?.toFixed(1)}/10</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Experiência</p>
                          <p className="font-medium">{proposal.evaluation.experience?.toFixed(1)}/10</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {Object.keys(proposalsByRFP).length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhuma RFP em processo de avaliação no momento.</p>
        </div>
      )}
    </div>
  )
}

export default Evaluation

