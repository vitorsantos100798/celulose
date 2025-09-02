import { CheckCircle, Circle, Clock } from 'lucide-react'
import { formatDate } from '@/utils/helpers'

const Timeline = ({ items = [], className = "" }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'current':
        return <Clock className="w-5 h-5 text-primary animate-pulse" />
      case 'pending':
      default:
        return <Circle className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'border-green-600'
      case 'current':
        return 'border-primary'
      case 'pending':
      default:
        return 'border-muted-foreground'
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="relative flex items-start space-x-3">
          {/* Linha conectora */}
          {index < items.length - 1 && (
            <div 
              className={`absolute left-2.5 top-8 w-0.5 h-8 ${
                item.status === 'completed' ? 'bg-green-600' : 'bg-muted-foreground/30'
              }`}
            />
          )}
          
          {/* Ícone do status */}
          <div className="relative flex-shrink-0">
            {getStatusIcon(item.status)}
          </div>
          
          {/* Conteúdo */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className={`text-sm font-medium ${
                item.status === 'completed' 
                  ? 'text-green-700' 
                  : item.status === 'current'
                  ? 'text-primary'
                  : 'text-muted-foreground'
              }`}>
                {item.event}
              </h4>
              <time className={`text-xs ${
                item.status === 'completed' 
                  ? 'text-green-600' 
                  : item.status === 'current'
                  ? 'text-primary'
                  : 'text-muted-foreground'
              }`}>
                {formatDate(item.date)}
              </time>
            </div>
            
            {item.description && (
              <p className="mt-1 text-xs text-muted-foreground">
                {item.description}
              </p>
            )}
            
            {item.details && (
              <div className="mt-2 text-xs text-muted-foreground">
                {item.details}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Timeline

