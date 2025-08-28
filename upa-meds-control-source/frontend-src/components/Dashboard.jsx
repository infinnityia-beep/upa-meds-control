import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  Package, 
  Pill, 
  Users, 
  AlertTriangle, 
  TrendingUp,
  Clock,
  Building2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_medications: 2847,
    dispensed_today: 143,
    low_stock_count: 23,
    active_sectors: 8
  });

  const [sectorsStatus, setSectorsStatus] = useState([
    { id: 1, name: 'Sala Amarela', current_patients: 15, capacity: 20, occupancy_rate: 75, status: 'Normal' },
    { id: 2, name: 'Sala Vermelha', current_patients: 8, capacity: 10, occupancy_rate: 80, status: 'Alta demanda' }
  ]);

  const [realTimeMetrics, setRealTimeMetrics] = useState({
    dispensations_per_hour: 12.5,
    avg_occupancy_rate: 85,
    avg_stock_available: 92
  });

  // Dados simulados para gráficos
  const dispensationData = [
    { hour: '00:00', dispensations: 2 },
    { hour: '04:00', dispensations: 1 },
    { hour: '08:00', dispensations: 15 },
    { hour: '12:00', dispensations: 25 },
    { hour: '16:00', dispensations: 18 },
    { hour: '20:00', dispensations: 12 }
  ];

  const stockData = [
    { category: 'Analgésicos', stock: 95 },
    { category: 'Antibióticos', stock: 78 },
    { category: 'Anti-inflamatórios', stock: 88 },
    { category: 'Cardiovasculares', stock: 92 },
    { category: 'Respiratórios', stock: 65 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Normal': return 'bg-green-500';
      case 'Alta demanda': return 'bg-yellow-500';
      case 'Crítico': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Normal': return 'default';
      case 'Alta demanda': return 'secondary';
      case 'Crítico': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen futuristic-bg p-6">
      {/* Header */}
      <div className="mb-8 fade-in-animation">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg pulse-glow">
            <Activity className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold futuristic-text float-animation">
              UPA Campo Grande 1
            </h1>
            <p className="text-lg text-gray-300">Sistema de Controle de Medicação</p>
          </div>
        </div>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="futuristic-card card-blue float-subtle-animation fade-in-animation" style={{ animationDelay: '0.1s' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Total Medicamentos</CardTitle>
            <Package className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.total_medications.toLocaleString()}</div>
            <div className="flex items-center text-sm opacity-90 mt-1">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              +12% vs. ontem
            </div>
          </CardContent>
        </Card>

        <Card className="futuristic-card card-purple float-subtle-animation fade-in-animation" style={{ animationDelay: '0.2s' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Dispensados Hoje</CardTitle>
            <Pill className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.dispensed_today}</div>
            <div className="flex items-center text-sm opacity-90 mt-1">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              +8% vs. ontem
            </div>
          </CardContent>
        </Card>

        <Card className="futuristic-card card-orange float-subtle-animation fade-in-animation" style={{ animationDelay: '0.3s' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Estoque Baixo</CardTitle>
            <AlertTriangle className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.low_stock_count}</div>
            <div className="flex items-center text-sm opacity-90 mt-1">
              <ArrowDownRight className="h-4 w-4 mr-1" />
              -5% vs. ontem
            </div>
          </CardContent>
        </Card>

        <Card className="futuristic-card card-green float-subtle-animation fade-in-animation" style={{ animationDelay: '0.4s' }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Setores Ativos</CardTitle>
            <Users className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.active_sectors}</div>
            <div className="flex items-center text-sm opacity-90 mt-1">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              0% vs. ontem
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 fade-in-animation" style={{ animationDelay: '0.5s' }}>
        {/* Status dos Setores */}
        <Card className="lg:col-span-1 futuristic-card hover:shadow-blue-500/10 transition-all duration-300 fade-in-animation" style={{ animationDelay: '0.5s' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-bold futuristic-text">
              <Building2 className="h-6 w-6 text-blue-400" />
              Status dos Setores
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {sectorsStatus.map((sector, index) => (
              <div key={sector.id} className="p-4 rounded-lg border border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-700/50 hover:from-blue-900/30 hover:to-purple-900/30 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-blue-500/20 fade-in-animation" style={{ animationDelay: `${0.6 + index * 0.1}s` }}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-100">{sector.name}</h3>
                  <Badge variant={getStatusVariant(sector.status)} className="font-medium pulse-glow">
                    {sector.status}
                  </Badge>
                </div>
                <div className="text-sm text-gray-300 mb-2">
                  {sector.current_patients} pacientes • {sector.capacity} leitos
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Ocupação</span>
                    <span className="font-medium text-gray-100">{sector.occupancy_rate}%</span>
                  </div>
                  <Progress value={sector.occupancy_rate} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Métricas em Tempo Real */}
        <Card className="lg:col-span-2 futuristic-card hover:shadow-purple-500/10 transition-all duration-300 fade-in-animation" style={{ animationDelay: '0.7s' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-bold futuristic-text">
              <TrendingUp className="h-6 w-6 text-purple-400" />
              Métricas em Tempo Real
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-lg bg-gradient-to-br from-blue-900/50 to-blue-800/50 border border-blue-700/30 backdrop-blur-sm hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 float-animation fade-in-animation" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center justify-center mb-2">
                  <Clock className="h-8 w-8 text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-blue-300">{realTimeMetrics.dispensations_per_hour} med/h</div>
                <div className="text-sm text-blue-400">Dispensação/hora</div>
                <Progress value={75} className="mt-2 h-2" />
              </div>
              
              <div className="text-center p-4 rounded-lg bg-gradient-to-br from-purple-900/50 to-purple-800/50 border border-purple-700/30 backdrop-blur-sm hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 float-animation fade-in-animation" style={{ animationDelay: '0.9s' }}>
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-8 w-8 text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-purple-300">{realTimeMetrics.avg_occupancy_rate}%</div>
                <div className="text-sm text-purple-400">Ocupação de leitos</div>
                <Progress value={realTimeMetrics.avg_occupancy_rate} className="mt-2 h-2" />
              </div>
              
              <div className="text-center p-4 rounded-lg bg-gradient-to-br from-green-900/50 to-green-800/50 border border-green-700/30 backdrop-blur-sm hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 float-animation fade-in-animation" style={{ animationDelay: '1.0s' }}>
                <div className="flex items-center justify-center mb-2">
                  <Package className="h-8 w-8 text-green-400" />
                </div>
                <div className="text-2xl font-bold text-green-300">{realTimeMetrics.avg_stock_available}%</div>
                <div className="text-sm text-green-400">Estoque disponível</div>
                <Progress value={realTimeMetrics.avg_stock_available} className="mt-2 h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dispensações por Hora */}
        <Card className="futuristic-card hover:shadow-blue-500/10 transition-all duration-300 fade-in-animation" style={{ animationDelay: '1.1s' }}>
          <CardHeader>
            <CardTitle className="text-xl font-bold futuristic-text">Dispensações por Hora</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dispensationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="hour" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(31, 41, 55, 0.9)', 
                    border: '1px solid rgba(55, 65, 81, 0.5)',
                    borderRadius: '8px',
                    color: '#F3F4F6',
                    boxShadow: '0 0 20px rgba(120, 119, 198, 0.3)'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="dispensations" 
                  stroke="url(#gradient1)" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
                />
                <defs>
                  <linearGradient id="gradient1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Estoque por Categoria */}
        <Card className="futuristic-card hover:shadow-purple-500/10 transition-all duration-300 fade-in-animation" style={{ animationDelay: '1.2s' }}>
          <CardHeader>
            <CardTitle className="text-xl font-bold futuristic-text">Estoque por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="category" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(31, 41, 55, 0.9)', 
                    border: '1px solid rgba(55, 65, 81, 0.5)',
                    borderRadius: '8px',
                    color: '#F3F4F6',
                    boxShadow: '0 0 20px rgba(120, 119, 198, 0.3)'
                  }} 
                />
                <Bar dataKey="stock" fill="url(#gradient2)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="gradient2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

