import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
  Package, 
  Pill, 
  ArrowRightLeft, 
  Users, 
  BarChart3, 
  FileText, 
  Truck,
  Bell,
  Settings,
  Menu,
  X
} from 'lucide-react';

const Navigation = ({ activeSection, setActiveSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'estoque', label: 'Estoque', icon: Package, badge: null },
    { id: 'dispensacao', label: 'Dispensação', icon: Pill, badge: '143' },
    { id: 'transferencias', label: 'Transferências', icon: ArrowRightLeft, badge: null },
    { id: 'setores', label: 'Setores', icon: Users, badge: null },
    { id: 'relatorios', label: 'Relatórios', icon: BarChart3, badge: null },
    { id: 'pedidos', label: 'Pedidos', icon: FileText, badge: '5' },
    { id: 'recebimento', label: 'Recebimento', icon: Truck, badge: null }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={toggleMobileMenu}
          className="bg-white shadow-lg border-2 hover:bg-gray-50"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 futuristic-sidebar
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg pulse-glow">
                <Pill className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold futuristic-text">UPA Meds</h2>
                <p className="text-sm text-gray-400">Control System</p>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className={`
                    w-full justify-start h-12 text-left font-medium transition-all duration-300 fade-in-animation
                    ${isActive 
                      ? 'futuristic-button text-white shadow-lg' 
                      : 'text-gray-300 hover:bg-gradient-to-r hover:from-blue-900/30 hover:to-purple-900/30 hover:text-blue-300 border-transparent hover:shadow-lg hover:shadow-blue-500/20'
                    }
                  `}
                  style={{ animationDelay: `${0.1 + index * 0.05}s` }}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <Icon className={`h-5 w-5 mr-3 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge 
                      variant={isActive ? "secondary" : "default"}
                      className={`ml-2 pulse-glow ${isActive ? 'bg-white text-blue-600' : 'bg-blue-900/50 text-blue-300 border-blue-700/50'}`}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </Button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-700/50">
            <div className="flex items-center gap-2 mb-4">
              <Button variant="ghost" size="sm" className="flex-1 justify-start text-gray-300 hover:text-blue-300 hover:bg-blue-900/30 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 fade-in-animation" style={{ animationDelay: `${0.1 + navigationItems.length * 0.05}s` }}>
                <Bell className="h-4 w-4 mr-2" />
                Notificações
                <Badge variant="destructive" className="ml-auto pulse-glow">3</Badge>
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="flex-1 justify-start text-gray-300 hover:text-blue-300 hover:bg-blue-900/30 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 fade-in-animation" style={{ animationDelay: `${0.1 + (navigationItems.length + 1) * 0.05}s` }}>
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Spacer for Desktop */}
      <div className="hidden lg:block w-64 flex-shrink-0" />
    </>
  );
};

export default Navigation;

