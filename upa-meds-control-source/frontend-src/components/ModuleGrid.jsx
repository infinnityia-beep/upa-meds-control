import React from 'react';
import ModuleCard from './ModuleCard';
import { 
  LayoutDashboard, 
  Package, 
  Pill, 
  ArrowRightLeft, 
  Users, 
  BarChart3, 
  FileText, 
  Truck 
} from 'lucide-react';

const ModuleGrid = ({ setActiveSection }) => {
  const modules = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      description: 'Visão geral do sistema',
      icon: LayoutDashboard,
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      id: 'estoque',
      title: 'Estoque',
      description: 'Controle de medicamentos',
      icon: Package,
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      id: 'dispensacao',
      title: 'Dispensação',
      description: 'Medicamentos dispensados',
      icon: Pill,
      gradient: 'from-green-500 to-green-600',
      badge: '143'
    },
    {
      id: 'transferencias',
      title: 'Transferências',
      description: 'Entre setores e unidades',
      icon: ArrowRightLeft,
      gradient: 'from-orange-500 to-red-500'
    },
    {
      id: 'setores',
      title: 'Setores',
      description: 'Salas e departamentos',
      icon: Users,
      gradient: 'from-teal-500 to-cyan-600'
    },
    {
      id: 'relatorios',
      title: 'Relatórios',
      description: 'Métricas e análises',
      icon: BarChart3,
      gradient: 'from-indigo-500 to-purple-600'
    },
    {
      id: 'pedidos',
      title: 'Pedidos',
      description: 'Solicitações de medicamentos',
      icon: FileText,
      gradient: 'from-pink-500 to-rose-600',
      badge: '5'
    },
    {
      id: 'recebimento',
      title: 'Recebimento',
      description: 'Entrada de medicamentos',
      icon: Truck,
      gradient: 'from-amber-500 to-orange-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {modules.map((module) => (
        <ModuleCard
          key={module.id}
          title={module.title}
          description={module.description}
          icon={module.icon}
          gradient={module.gradient}
          badge={module.badge}
          onClick={() => setActiveSection(module.id)}
        />
      ))}
    </div>
  );
};

export default ModuleGrid;

