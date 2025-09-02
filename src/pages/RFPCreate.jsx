import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RFP_CATEGORIES } from '@/data/mockData'

const RFPCreate = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    closingDate: '',
    evaluationDate: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aqui seria onde salvaria a RFP no backend
    console.log('Nova RFP:', formData)
    // Simular criação e redirecionar
    navigate('/rfps')
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Criar Nova RFP</h1>
        <p className="text-muted-foreground">
          Preencha as informações para criar uma nova solicitação de proposta
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Informações Básicas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Título *</label>
              <Input
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Digite o título da RFP"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Categoria *</label>
              <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {RFP_CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Descrição *</label>
              <Textarea
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Descreva os detalhes da RFP"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Prazo para Propostas *</label>
                <Input
                  type="date"
                  value={formData.closingDate}
                  onChange={(e) => handleChange('closingDate', e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Data de Avaliação *</label>
                <Input
                  type="date"
                  value={formData.evaluationDate}
                  onChange={(e) => handleChange('evaluationDate', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/rfps')}
              >
                Cancelar
              </Button>
              <Button type="submit">
                Criar RFP
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}

export default RFPCreate

