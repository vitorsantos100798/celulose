import { Link } from 'react-router-dom'
import { FileText, Users, ClipboardList, TrendingUp, Plus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import RFPCard from '@/components/ui/RFPCard'
import { mockRFPs, getDashboardStats } from '@/data/mockData'

const Dashboard = () => {
  const stats = getDashboardStats()
  const recentRFPs = mockRFPs.slice(0, 3) // Mostrar apenas as 3 mais recentes

  const statCards = [
    {
      title: 'Total de RFPs',
      value: stats.totalRFPs,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'RFPs Ativas',
      value: stats.activeRFPs,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Fornecedores',
      value: stats.totalSuppliers,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '+5%',
      changeType: 'positive'
    },
    {
      title: 'Propostas',
      value: stats.totalProposals,
      icon: ClipboardList,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      change: '+15%',
      changeType: 'positive'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Visão geral do sistema de RFPs da LDCelulose
          </p>
        </div>
        <Link to="/rfps/create">
          <Button className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Nova RFP</span>
          </Button>
        </Link>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="hover:shadow-md transition-shadow duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Status das RFPs */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Status das RFPs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(stats.rfpsByStatus).map(([status, count]) => (
              <div key={status} className="text-center">
                <div className="text-2xl font-bold text-primary">{count}</div>
                <div className="text-sm text-muted-foreground">{status}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* RFPs Recentes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">RFPs Recentes</h2>
          <Link to="/rfps">
            <Button variant="outline" size="sm">
              Ver Todas
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentRFPs.map((rfp) => (
            <RFPCard key={rfp.id} rfp={rfp} showActions={true} />
          ))}
        </div>
      </div>

      {/* Ações Rápidas */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/rfps/create">
              <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center space-y-2">
                <FileText className="w-6 h-6" />
                <span>Criar Nova RFP</span>
              </Button>
            </Link>
            
            <Link to="/suppliers">
              <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center space-y-2">
                <Users className="w-6 h-6" />
                <span>Gerenciar Fornecedores</span>
              </Button>
            </Link>
            
            <Link to="/evaluation">
              <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center space-y-2">
                <ClipboardList className="w-6 h-6" />
                <span>Avaliar Propostas</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard

