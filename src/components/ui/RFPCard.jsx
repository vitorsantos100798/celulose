import { Link } from 'react-router-dom'
import { Calendar, Clock, Users, FileText } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, getDaysRemaining, getStatusColor, getUrgencyColor } from '@/utils/helpers'

const RFPCard = ({ rfp, showActions = false }) => {
  const daysRemaining = getDaysRemaining(rfp.closingDate)
  
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-foreground mb-2">
              <Link 
                to={`/rfps/${rfp.id}`}
                className="hover:text-primary transition-colors duration-200"
              >
                {rfp.title}
              </Link>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-xs">
                {rfp.category}
              </Badge>
              <Badge className={`text-xs ${getStatusColor(rfp.status)}`}>
                {rfp.status}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {rfp.description}
        </p>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Criada em</p>
              <p className="font-medium">{formatDate(rfp.createdDate)}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Prazo</p>
              <p className={`font-medium ${getUrgencyColor(daysRemaining)}`}>
                {daysRemaining !== null ? (
                  daysRemaining >= 0 ? `${daysRemaining} dias` : 'Expirado'
                ) : formatDate(rfp.closingDate)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Fornecedores</p>
              <p className="font-medium">{rfp.invitedSuppliers?.length || 0} convidados</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Avaliação</p>
              <p className="font-medium">{formatDate(rfp.evaluationDate)}</p>
            </div>
          </div>
        </div>
        
        {showActions && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex space-x-2">
              <Link
                to={`/rfps/${rfp.id}`}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 px-3 py-2 rounded-md text-sm font-medium text-center transition-colors duration-200"
              >
                Ver Detalhes
              </Link>
              {rfp.status === 'Rascunho' && (
                <Link
                  to={`/rfps/${rfp.id}/edit`}
                  className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-3 py-2 rounded-md text-sm font-medium text-center transition-colors duration-200"
                >
                  Editar
                </Link>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default RFPCard

