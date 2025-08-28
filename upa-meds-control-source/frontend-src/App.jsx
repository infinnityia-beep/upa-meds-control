import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import ModuleGrid from './components/ModuleGrid';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'estoque':
        return (
          <div className="min-h-screen futuristic-bg p-6">
            <h1 className="text-3xl font-bold mb-6 futuristic-text">
              Controle de Estoque
            </h1>
            <div className="futuristic-card rounded-lg shadow-2xl p-6">
              <p className="text-gray-300">Módulo de controle de estoque em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'dispensacao':
        return (
          <div className="min-h-screen futuristic-bg p-6">
            <h1 className="text-3xl font-bold mb-6 futuristic-text">
              Dispensação de Medicamentos
            </h1>
            <div className="futuristic-card rounded-lg shadow-2xl p-6">
              <p className="text-gray-300">Módulo de dispensação em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'transferencias':
        return (
          <div className="min-h-screen futuristic-bg p-6">
            <h1 className="text-3xl font-bold mb-6 futuristic-text">
              Transferências
            </h1>
            <div className="futuristic-card rounded-lg shadow-2xl p-6">
              <p className="text-gray-300">Módulo de transferências em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'setores':
        return (
          <div className="min-h-screen futuristic-bg p-6">
            <h1 className="text-3xl font-bold mb-6 futuristic-text">
              Gestão de Setores
            </h1>
            <div className="futuristic-card rounded-lg shadow-2xl p-6">
              <p className="text-gray-300">Módulo de setores em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'relatorios':
        return (
          <div className="min-h-screen futuristic-bg p-6">
            <h1 className="text-3xl font-bold mb-6 futuristic-text">
              Relatórios e Análises
            </h1>
            <div className="futuristic-card rounded-lg shadow-2xl p-6">
              <p className="text-gray-300">Módulo de relatórios em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'pedidos':
        return (
          <div className="min-h-screen futuristic-bg p-6">
            <h1 className="text-3xl font-bold mb-6 futuristic-text">
              Pedidos de Medicamentos
            </h1>
            <div className="futuristic-card rounded-lg shadow-2xl p-6">
              <p className="text-gray-300">Módulo de pedidos em desenvolvimento...</p>
            </div>
          </div>
        );
      case 'recebimento':
        return (
          <div className="min-h-screen futuristic-bg p-6">
            <h1 className="text-3xl font-bold mb-6 futuristic-text">
              Recebimento de Medicamentos
            </h1>
            <div className="futuristic-card rounded-lg shadow-2xl p-6">
              <p className="text-gray-300">Módulo de recebimento em desenvolvimento...</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen futuristic-bg">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
